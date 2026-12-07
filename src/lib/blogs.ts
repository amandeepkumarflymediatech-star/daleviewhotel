import type { ResultSetHeader, RowDataPacket } from 'mysql2/promise';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';

export type BlogStatus = 'draft' | 'published';

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  author: string;
  category: string;
  tags: string;
  status: BlogStatus;
  publishedAt: string | null;
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  canonicalUrl: string;
  createdAt: string;
  updatedAt: string;
}

export interface BlogInput {
  title: string;
  slug?: string;
  excerpt?: string;
  content: string;
  coverImage?: string;
  author?: string;
  category?: string;
  tags?: string;
  status?: BlogStatus;
  publishedAt?: string | null;
  seoTitle?: string;
  seoDescription?: string;
  seoKeywords?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  canonicalUrl?: string;
}

interface BlogRow extends RowDataPacket {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  cover_image: string | null;
  author: string;
  category: string;
  tags: string | null;
  status: BlogStatus;
  published_at: Date | string | null;
  seo_title: string | null;
  seo_description: string | null;
  seo_keywords: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  created_at: Date | string;
  updated_at: Date | string;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

function toIsoOrNull(v: Date | string | null): string | null {
  if (!v) return null;
  if (v instanceof Date) return v.toISOString();
  return String(v);
}

function mapBlogRow(row: BlogRow): BlogPost {
  return {
    id: Number(row.id),
    title: row.title,
    slug: row.slug,
    excerpt: row.excerpt || '',
    content: row.content,
    coverImage: row.cover_image || '/assets/images/gallery_apple_orchard.jpg',
    author: row.author || 'Hotel Dale View Desk',
    category: row.category || 'Manali Travel Guide',
    tags: row.tags || '',
    status: row.status,
    publishedAt: toIsoOrNull(row.published_at),
    seoTitle: row.seo_title || '',
    seoDescription: row.seo_description || '',
    seoKeywords: row.seo_keywords || '',
    ogTitle: row.og_title || '',
    ogDescription: row.og_description || '',
    ogImage: row.og_image || '',
    canonicalUrl: row.canonical_url || '',
    createdAt: toIsoOrNull(row.created_at) || '',
    updatedAt: toIsoOrNull(row.updated_at) || '',
  };
}

function toMysqlDatetime(raw?: string | null): string | null {
  if (!raw) return null;
  const d = new Date(raw);
  if (Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 19).replace('T', ' ');
}

export async function listAllBlogs(): Promise<BlogPost[]> {
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.query<BlogRow[]>(
    `SELECT * FROM blogs ORDER BY created_at DESC, id DESC`
  );
  return rows.map(mapBlogRow);
}

export async function listPublishedBlogs(): Promise<BlogPost[]> {
  if (!isDatabaseConfigured()) return [];
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<BlogRow[]>(
      `SELECT * FROM blogs
       WHERE status = 'published'
       ORDER BY COALESCE(published_at, created_at) DESC, id DESC`
    );
    return rows.map(mapBlogRow);
  } catch {
    return [];
  }
}

export async function getPublishedBlogBySlug(slug: string): Promise<BlogPost | null> {
  if (!isDatabaseConfigured()) return null;
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.execute<BlogRow[]>(
      `SELECT * FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1`,
      [slug]
    );
    return rows[0] ? mapBlogRow(rows[0]) : null;
  } catch {
    return null;
  }
}

export async function getBlogById(id: number): Promise<BlogPost | null> {
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.execute<BlogRow[]>(
    `SELECT * FROM blogs WHERE id = ? LIMIT 1`,
    [id]
  );
  return rows[0] ? mapBlogRow(rows[0]) : null;
}

export async function createBlog(input: BlogInput): Promise<BlogPost> {
  const pool = await ensureDatabaseReady();
  const status: BlogStatus = input.status === 'published' ? 'published' : 'draft';
  const slug = slugify(input.slug || input.title) || `post-${Date.now()}`;
  const publishedAt =
    status === 'published'
      ? toMysqlDatetime(input.publishedAt) ||
        new Date().toISOString().slice(0, 19).replace('T', ' ')
      : toMysqlDatetime(input.publishedAt);

  const [result] = await pool.execute<ResultSetHeader>(
    `INSERT INTO blogs (
      title, slug, excerpt, content, cover_image, author, category, tags,
      status, published_at, seo_title, seo_description, seo_keywords,
      og_title, og_description, og_image, canonical_url
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      input.title.trim(),
      slug,
      input.excerpt?.trim() || null,
      input.content,
      input.coverImage?.trim() || null,
      input.author?.trim() || 'Hotel Dale View Desk',
      input.category?.trim() || 'Manali Travel Guide',
      input.tags?.trim() || null,
      status,
      publishedAt,
      input.seoTitle?.trim() || null,
      input.seoDescription?.trim() || null,
      input.seoKeywords?.trim() || null,
      input.ogTitle?.trim() || null,
      input.ogDescription?.trim() || null,
      input.ogImage?.trim() || null,
      input.canonicalUrl?.trim() || null,
    ]
  );

  const created = await getBlogById(result.insertId);
  if (!created) throw new Error('Failed to load newly created blog post');
  return created;
}

export async function updateBlog(id: number, input: Partial<BlogInput>): Promise<BlogPost | null> {
  const existing = await getBlogById(id);
  if (!existing) return null;

  const pool = await ensureDatabaseReady();
  const nextStatus: BlogStatus =
    input.status === 'published' || input.status === 'draft'
      ? input.status
      : existing.status;

  const nextSlug =
    input.slug !== undefined
      ? slugify(input.slug || input.title || existing.title) || existing.slug
      : existing.slug;

  let nextPublishedAt = toMysqlDatetime(existing.publishedAt);
  if (input.publishedAt !== undefined) {
    nextPublishedAt = toMysqlDatetime(input.publishedAt);
  } else if (nextStatus === 'published' && !nextPublishedAt) {
    nextPublishedAt = new Date().toISOString().slice(0, 19).replace('T', ' ');
  }

  await pool.execute(
    `UPDATE blogs SET
      title = ?, slug = ?, excerpt = ?, content = ?, cover_image = ?,
      author = ?, category = ?, tags = ?, status = ?, published_at = ?,
      seo_title = ?, seo_description = ?, seo_keywords = ?,
      og_title = ?, og_description = ?, og_image = ?, canonical_url = ?
     WHERE id = ?`,
    [
      (input.title ?? existing.title).trim(),
      nextSlug,
      (input.excerpt ?? existing.excerpt).trim() || null,
      input.content ?? existing.content,
      (input.coverImage ?? existing.coverImage).trim() || null,
      (input.author ?? existing.author).trim() || 'Hotel Dale View Desk',
      (input.category ?? existing.category).trim() || 'Manali Travel Guide',
      (input.tags ?? existing.tags).trim() || null,
      nextStatus,
      nextPublishedAt,
      (input.seoTitle ?? existing.seoTitle).trim() || null,
      (input.seoDescription ?? existing.seoDescription).trim() || null,
      (input.seoKeywords ?? existing.seoKeywords).trim() || null,
      (input.ogTitle ?? existing.ogTitle).trim() || null,
      (input.ogDescription ?? existing.ogDescription).trim() || null,
      (input.ogImage ?? existing.ogImage).trim() || null,
      (input.canonicalUrl ?? existing.canonicalUrl).trim() || null,
      id,
    ]
  );

  return getBlogById(id);
}

export async function deleteBlog(id: number): Promise<boolean> {
  const pool = await ensureDatabaseReady();
  const [result] = await pool.execute<ResultSetHeader>(
    `DELETE FROM blogs WHERE id = ?`,
    [id]
  );
  return result.affectedRows > 0;
}
