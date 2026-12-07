import type { RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export interface PageContentOverride {
  routeKey: string;
  announcementText: string;
  customSectionTitle: string;
  customSectionHtml: string;
  isActive: boolean;
  updatedAt: string | null;
}

interface PageContentRow extends RowDataPacket {
  route_key: string;
  announcement_text: string | null;
  custom_section_title: string | null;
  custom_section_html: string | null;
  is_active: number;
  updated_at: Date | string | null;
}

export async function getPageContentOverride(
  routeKey: string
): Promise<PageContentOverride | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.execute<PageContentRow[]>(
      `SELECT * FROM page_content WHERE route_key = ? LIMIT 1`,
      [routeKey]
    );
    const r = rows[0];
    if (!r) return null;
    return {
      routeKey: r.route_key,
      announcementText: r.announcement_text || '',
      customSectionTitle: r.custom_section_title || '',
      customSectionHtml: r.custom_section_html || '',
      isActive: Boolean(r.is_active),
      updatedAt: r.updated_at instanceof Date ? r.updated_at.toISOString() : String(r.updated_at),
    };
  } catch {
    return null;
  }
}

export async function listAllPageContentOverrides(): Promise<PageContentOverride[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<PageContentRow[]>(`SELECT * FROM page_content`);
    return rows.map((r) => ({
      routeKey: r.route_key,
      announcementText: r.announcement_text || '',
      customSectionTitle: r.custom_section_title || '',
      customSectionHtml: r.custom_section_html || '',
      isActive: Boolean(r.is_active),
      updatedAt: r.updated_at instanceof Date ? r.updated_at.toISOString() : String(r.updated_at),
    }));
  } catch {
    return [];
  }
}

export async function upsertPageContentOverride(input: {
  routeKey: string;
  announcementText?: string;
  customSectionTitle?: string;
  customSectionHtml?: string;
  isActive?: boolean;
}): Promise<PageContentOverride | null> {
  const pool = await ensureDatabaseReady();
  const routeKey = input.routeKey.trim();

  await pool.execute(
    `INSERT INTO page_content (
      route_key, announcement_text, custom_section_title, custom_section_html, is_active
    ) VALUES (?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      announcement_text = VALUES(announcement_text),
      custom_section_title = VALUES(custom_section_title),
      custom_section_html = VALUES(custom_section_html),
      is_active = VALUES(is_active)`,
    [
      routeKey,
      input.announcementText?.trim() || null,
      input.customSectionTitle?.trim() || null,
      input.customSectionHtml?.trim() || null,
      input.isActive === false ? 0 : 1,
    ]
  );

  return getPageContentOverride(routeKey);
}
