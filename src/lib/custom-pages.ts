import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { slugify } from './blogs';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export type CustomPageStatus = 'draft' | 'published';

const RESERVED_SLUGS = new Set([
  'about',
  'admin',
  'api',
  'b2b-groups',
  'blog',
  'college-booking',
  'contact',
  'corporate-booking',
  'destination-wedding-manali',
  'dining',
  'gallery',
  'rooms',
  'special-day-booking',
  'sitemap.xml',
  'robots.txt',
  'llms.txt',
  'llms.text',
]);

export interface CustomPageRecord {
  id: number;
  title: string;
  slug: string;
  subtitle: string;
  heroBadge: string;
  heroImage: string;
  content: string;
  status: CustomPageStatus;
  showInNav: boolean;
  navLabel: string;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogImage: string;
  canonicalUrl: string;
  jsonLd: string;
  createdAt: string;
  updatedAt: string;
}

export interface CustomPageInput {
  title: string;
  slug?: string;
  subtitle?: string;
  heroBadge?: string;
  heroImage?: string;
  content: string;
  status?: CustomPageStatus;
  showInNav?: boolean;
  navLabel?: string;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogImage?: string;
  canonicalUrl?: string;
  jsonLd?: string;
}

interface CustomPageRow extends RowDataPacket {
  id: number;
  title: string;
  slug: string;
  subtitle: string | null;
  hero_badge: string | null;
  hero_image: string | null;
  content: string;
  status: CustomPageStatus;
  show_in_nav: number;
  nav_label: string | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  og_image: string | null;
  canonical_url: string | null;
  json_ld: string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

function mapRow(r: CustomPageRow): CustomPageRecord {
  return {
    id: Number(r.id),
    title: r.title,
    slug: r.slug,
    subtitle: r.subtitle || '',
    heroBadge: r.hero_badge || '',
    heroImage: r.hero_image || '/assets/images/real/hotel_client_2.jpg',
    content: r.content,
    status: r.status,
    showInNav: Boolean(r.show_in_nav),
    navLabel: r.nav_label || r.title,
    seoTitle: r.seo_title || '',
    seoDescription: r.seo_description || '',
    seoKeywords: r.seo_keywords || '',
    ogImage: r.og_image || '',
    canonicalUrl: r.canonical_url || '',
    jsonLd: r.json_ld || '',
    createdAt: r.created_at instanceof Date ? r.created_at.toISOString() : String(r.created_at),
    updatedAt: r.updated_at instanceof Date ? r.updated_at.toISOString() : String(r.updated_at),
  };
}

export function normalizeCustomSlug(raw: string): string {
  return slugify(raw.replace(/^\/+|\/+$/g, ''));
}

export function isReservedSlug(slug: string): boolean {
  return RESERVED_SLUGS.has(slug.toLowerCase());
}

export async function listAllCustomPages(): Promise<CustomPageRecord[]> {
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.query<CustomPageRow[]>(
    `SELECT * FROM custom_pages ORDER BY created_at DESC, id DESC`
  );
  return rows.map(mapRow);
}

export async function listPublishedCustomPages(): Promise<CustomPageRecord[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<CustomPageRow[]>(
      `SELECT * FROM custom_pages WHERE status = 'published' ORDER BY id ASC`
    );
    return rows.map(mapRow);
  } catch {
    return [];
  }
}

export async function getPublishedCustomPageBySlug(
  slug: string
): Promise<CustomPageRecord | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.execute<CustomPageRow[]>(
      `SELECT * FROM custom_pages WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    return rows[0] ? mapRow(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function getCustomPageById(id: number): Promise<CustomPageRecord | null> {
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.execute<CustomPageRow[]>(
    `SELECT * FROM custom_pages WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] ? mapRow(rows[0]) : null;
}

export async function createCustomPage(input: CustomPageInput): Promise<CustomPageRecord> {
  const pool = await ensureDatabaseReady();
  const slug = normalizeCustomSlug(input.slug || input.title);
  if (!slug) throw new Error('A valid page slug is required.');
  if (isReservedSlug(slug)) {
    throw new Error(`The slug "/${slug}" is reserved by a built-in route.`);
  }
  if (input.jsonLd?.trim()) {
    JSON.parse(input.jsonLd);
  }

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO custom_pages (
      title, slug, subtitle, hero_badge, hero_image, content, status,
      show_in_nav, nav_label, seo_title, seo_description, seo_keywords,
      og_image, canonical_url, json_ld
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.title.trim(),
      slug,
      input.subtitle?.trim() || null,
      input.heroBadge?.trim() || null,
      input.heroImage?.trim() || null,
      input.content,
      input.status === 'published' ? 'published' : 'draft',
      input.showInNav ? 1 : 0,
      input.navLabel?.trim() || null,
      input.seoTitle?.trim() || null,
      input.seoDescription?.trim() || null,
      input.seoKeywords?.trim() || null,
      input.ogImage?.trim() || null,
      input.canonicalUrl?.trim() || null,
      input.jsonLd?.trim() || null,
    ]
  );

  const created = await getCustomPageById(result.insertId);
  if (!created) throw new Error('Failed to load created page');
  return created;
}

export async function updateCustomPage(
  id: number,
  input: Partial<CustomPageInput>
): Promise<CustomPageRecord | null> {
  const existing = await getCustomPageById(id);
  if (!existing) return null;

  const pool = await ensureDatabaseReady();
  const slug =
    input.slug !== undefined
      ? normalizeCustomSlug(input.slug || input.title || existing.title)
      : existing.slug;
  if (!slug) throw new Error('A valid page slug is required.');
  if (isReservedSlug(slug)) {
    throw new Error(`The slug "/${slug}" is reserved by a built-in route.`);
  }
  if (input.jsonLd?.trim()) {
    JSON.parse(input.jsonLd);
  }

  await pool.execute(
    `UPDATE custom_pages SET
      title = ?, slug = ?, subtitle = ?, hero_badge = ?, hero_image = ?,
      content = ?, status = ?, show_in_nav = ?, nav_label = ?,
      seo_title = ?, seo_description = ?, seo_keywords = ?,
      og_image = ?, canonical_url = ?, json_ld = ?
     WHERE id = ?`,
    [
      (input.title ?? existing.title).trim(),
      slug,
      (input.subtitle ?? existing.subtitle).trim() || null,
      (input.heroBadge ?? existing.heroBadge).trim() || null,
      (input.heroImage ?? existing.heroImage).trim() || null,
      input.content ?? existing.content,
      input.status === 'published' || input.status === 'draft'
        ? input.status
        : existing.status,
      (input.showInNav ?? existing.showInNav) ? 1 : 0,
      (input.navLabel ?? existing.navLabel).trim() || null,
      (input.seoTitle ?? existing.seoTitle).trim() || null,
      (input.seoDescription ?? existing.seoDescription).trim() || null,
      (input.seoKeywords ?? existing.seoKeywords).trim() || null,
      (input.ogImage ?? existing.ogImage).trim() || null,
      (input.canonicalUrl ?? existing.canonicalUrl).trim() || null,
      (input.jsonLd ?? existing.jsonLd).trim() || null,
      id,
    ]
  );

  return getCustomPageById(id);
}

export async function deleteCustomPage(id: number): Promise<boolean> {
  const pool = await ensureDatabaseReady();
  const [result] = await pool.execute<ResultSetHeader>(
    `DELETE FROM custom_pages WHERE id = ?`,
    [id]
  );
  return result.affectedRows > 0;
}
