import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import defaultFaqsData from '@/data/default-faqs.json';
import { FAQ_PAGE_OPTIONS } from '@/data/faq-pages';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export { FAQ_PAGE_OPTIONS };

export interface FaqItem {
  id: number;
  pageKey: string;
  question: string;
  answer: string;
  sortOrder: number;
  isActive: boolean;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface FaqInput {
  pageKey: string;
  question: string;
  answer: string;
  sortOrder?: number;
  isActive?: boolean;
}

interface FaqRow extends RowDataPacket {
  id: number;
  page_key: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: number;
  created_at: Date | string | null;
  updated_at: Date | string | null;
}

export function normalizeFaqPageKey(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') return '/';
  return '/' + trimmed.replace(/^\/+|\/+$/g, '');
}

function mapRow(row: FaqRow): FaqItem {
  return {
    id: Number(row.id),
    pageKey: row.page_key,
    question: row.question,
    answer: row.answer,
    sortOrder: Number(row.sort_order ?? 0),
    isActive: Boolean(row.is_active),
    createdAt:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : row.created_at
        ? String(row.created_at)
        : null,
    updatedAt:
      row.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : row.updated_at
        ? String(row.updated_at)
        : null,
  };
}

function getDefaultFaqsForPage(pageKey: string): FaqItem[] {
  const norm = normalizeFaqPageKey(pageKey);
  return (defaultFaqsData as Array<{
    pageKey: string;
    question: string;
    answer: string;
    sortOrder: number;
    isActive: boolean;
  }>)
    .filter((f) => normalizeFaqPageKey(f.pageKey) === norm && f.isActive !== false)
    .sort((a, b) => a.sortOrder - b.sortOrder)
    .map((f, idx) => ({
      id: idx + 1,
      pageKey: norm,
      question: f.question,
      answer: f.answer,
      sortOrder: f.sortOrder,
      isActive: true,
      createdAt: null,
      updatedAt: null,
    }));
}

let seedPromise: Promise<void> | null = null;

export async function ensureFaqsSeeded(): Promise<void> {
  if (!isDatabaseConfigured()) return;
  if (!seedPromise) {
    seedPromise = (async () => {
      const pool = await ensureDatabaseReady();
      const [countRows] = await pool.query<Array<{ total: number } & RowDataPacket>>(
        `SELECT COUNT(*) AS total FROM faqs`
      );
      const total = Number(countRows[0]?.total ?? 0);
      if (total > 0) return;

      const items = defaultFaqsData as Array<{
        pageKey: string;
        question: string;
        answer: string;
        sortOrder: number;
        isActive: boolean;
      }>;
      for (const item of items) {
        await pool.execute(
          `INSERT INTO faqs (page_key, question, answer, sort_order, is_active)
           VALUES (?, ?, ?, ?, ?)`,
          [
            normalizeFaqPageKey(item.pageKey),
            item.question,
            item.answer,
            Number(item.sortOrder ?? 0),
            item.isActive === false ? 0 : 1,
          ]
        );
      }
    })().catch((err) => {
      seedPromise = null;
      throw err;
    });
  }
  await seedPromise;
}

export async function listAllFaqs(): Promise<FaqItem[]> {
  await ensureFaqsSeeded();
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.query<FaqRow[]>(
    `SELECT * FROM faqs ORDER BY page_key ASC, sort_order ASC, id ASC`
  );
  return rows.map(mapRow);
}

export async function listFaqsForPage(pageKey: string): Promise<FaqItem[]> {
  const norm = normalizeFaqPageKey(pageKey);
  if (!isDatabaseConfigured()) {
    return getDefaultFaqsForPage(norm);
  }
  try {
    await ensureFaqsSeeded();
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.execute<FaqRow[]>(
      `SELECT * FROM faqs WHERE page_key = ? AND is_active = 1 ORDER BY sort_order ASC, id ASC`,
      [norm]
    );
    return rows.map(mapRow);
  } catch {
    return getDefaultFaqsForPage(norm);
  }
}

export async function createFaqInDb(input: FaqInput): Promise<FaqItem> {
  await ensureFaqsSeeded();
  const pool = await ensureDatabaseReady();
  const pageKey = normalizeFaqPageKey(input.pageKey);
  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO faqs (page_key, question, answer, sort_order, is_active)
     VALUES (?, ?, ?, ?, ?)`,
    [
      pageKey,
      input.question.trim(),
      input.answer.trim(),
      Number.isFinite(input.sortOrder) ? Number(input.sortOrder) : 0,
      input.isActive === false ? 0 : 1,
    ]
  );
  const [rows] = await pool.execute<FaqRow[]>(
    `SELECT * FROM faqs WHERE id = ? LIMIT 1`,
    [result.insertId]
  );
  if (!rows[0]) throw new Error('Failed to load newly created FAQ');
  return mapRow(rows[0]);
}

export async function updateFaqInDb(
  id: number,
  input: Partial<FaqInput>
): Promise<FaqItem | null> {
  await ensureFaqsSeeded();
  const pool = await ensureDatabaseReady();
  const [existingRows] = await pool.execute<FaqRow[]>(
    `SELECT * FROM faqs WHERE id = ? LIMIT 1`,
    [id]
  );
  const existing = existingRows[0];
  if (!existing) return null;

  const pageKey =
    input.pageKey !== undefined ? normalizeFaqPageKey(input.pageKey) : existing.page_key;
  const question = input.question !== undefined ? input.question.trim() : existing.question;
  const answer = input.answer !== undefined ? input.answer.trim() : existing.answer;
  const sortOrder =
    input.sortOrder !== undefined && Number.isFinite(Number(input.sortOrder))
      ? Number(input.sortOrder)
      : Number(existing.sort_order);
  const isActive =
    input.isActive !== undefined ? (input.isActive ? 1 : 0) : Number(existing.is_active);

  await pool.execute(
    `UPDATE faqs SET page_key = ?, question = ?, answer = ?, sort_order = ?, is_active = ? WHERE id = ?`,
    [pageKey, question, answer, sortOrder, isActive, id]
  );

  const [updatedRows] = await pool.execute<FaqRow[]>(
    `SELECT * FROM faqs WHERE id = ? LIMIT 1`,
    [id]
  );
  return updatedRows[0] ? mapRow(updatedRows[0]) : null;
}

export async function deleteFaqFromDb(id: number): Promise<FaqItem | null> {
  await ensureFaqsSeeded();
  const pool = await ensureDatabaseReady();
  const [existingRows] = await pool.execute<FaqRow[]>(
    `SELECT * FROM faqs WHERE id = ? LIMIT 1`,
    [id]
  );
  const existing = existingRows[0];
  if (!existing) return null;

  await pool.execute<ResultSetHeader>(`DELETE FROM faqs WHERE id = ?`, [id]);
  return mapRow(existing);
}

export function buildFaqJsonLd(faqs: FaqItem[]): Record<string, unknown> | null {
  if (!faqs.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}
