import type { Metadata } from 'next';
import type { RowDataPacket } from 'mysql2/promise';
import { PAGE_SEO, type PageSeoConfig } from '@/data/seo';
import { getPublishedBlogBySlug } from './blogs';
import { getPublishedCustomPageBySlug } from './custom-pages';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';
import { buildFaqJsonLd, FAQ_PAGE_OPTIONS, listFaqsForPage } from './faqs';

export interface PageSeoInput {
  routeKey: string;
  title?: string;
  description?: string;
  keywords?: string;
  canonicalUrl?: string;
  robots?: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  twitterTitle?: string;
  twitterDescription?: string;
  twitterImage?: string;
  jsonLd?: string;
}

export interface MergedPageSeo {
  routeKey: string;
  isBuiltIn: boolean;
  hasOverride: boolean;
  title: string;
  description: string;
  keywords: string;
  canonicalUrl: string;
  robots: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  jsonLd: Array<Record<string, unknown>>;
  updatedAt: string | null;
}

interface PageSeoRow extends RowDataPacket {
  route_key: string;
  title: string | null;
  description: string | null;
  keywords: string | null;
  canonical_url: string | null;
  robots: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  twitter_title: string | null;
  twitter_description: string | null;
  twitter_image: string | null;
  json_ld: string | null;
  updated_at: Date | string | null;
}

export function normalizeRouteKey(raw: string): string {
  const trimmed = raw.trim();
  if (!trimmed || trimmed === '/') return '/';
  const cleaned = '/' + trimmed.replace(/^\/+|\/+$/g, '');
  return cleaned;
}

function mergeWithDefaults(routeKey: string, row?: PageSeoRow): MergedPageSeo {
  const isBuiltIn = routeKey in PAGE_SEO;
  const base: PageSeoConfig | undefined = PAGE_SEO[routeKey];

  let parsedJsonLd: Array<Record<string, unknown>> = base?.jsonLd || [];
  if (row?.json_ld?.trim()) {
    try {
      const parsed = JSON.parse(row.json_ld);
      parsedJsonLd = Array.isArray(parsed) ? parsed : [parsed];
    } catch {
      parsedJsonLd = base?.jsonLd || [];
    }
  }

  const defaultCanonical =
    base?.canonical ||
    `https://daleviewhotel.com${routeKey === '/' ? '/' : routeKey}`;

  return {
    routeKey,
    isBuiltIn,
    hasOverride: Boolean(row),
    title: row?.title ?? base?.title ?? '',
    description: row?.description ?? base?.description ?? '',
    keywords: row?.keywords ?? base?.keywords ?? '',
    canonicalUrl: row?.canonical_url || defaultCanonical,
    robots: row?.robots || base?.robots || 'index, follow',
    ogTitle: row?.og_title ?? base?.openGraph.title ?? row?.title ?? '',
    ogDescription:
      row?.og_description ?? base?.openGraph.description ?? row?.description ?? '',
    ogImage: row?.og_image ?? base?.openGraph.image ?? '/assets/images/real/hotel_client_2.jpg',
    twitterTitle: row?.twitter_title ?? base?.twitter.title ?? row?.title ?? '',
    twitterDescription:
      row?.twitter_description ?? base?.twitter.description ?? row?.description ?? '',
    twitterImage:
      row?.twitter_image ?? base?.twitter.image ?? '/assets/images/real/hotel_client_2.jpg',
    jsonLd: parsedJsonLd,
    updatedAt:
      row?.updated_at instanceof Date
        ? row.updated_at.toISOString()
        : row?.updated_at
        ? String(row.updated_at)
        : null,
  };
}

export async function getEffectivePageSeo(routeKey: string): Promise<MergedPageSeo> {
  const norm = normalizeRouteKey(routeKey);
  if (!isDatabaseConfigured()) {
    return mergeWithDefaults(norm);
  }
  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.execute<PageSeoRow[]>(
      `SELECT * FROM page_seo WHERE route_key = ? LIMIT 1`,
      [norm]
    );
    return mergeWithDefaults(norm, rows[0]);
  } catch {
    return mergeWithDefaults(norm);
  }
}

export async function getAllEffectivePageSeo(): Promise<MergedPageSeo[]> {
  const allKeys = Object.keys(PAGE_SEO);
  const byKey = new Map<string, PageSeoRow>();

  if (isDatabaseConfigured()) {
    try {
      const pool = await ensureDatabaseReady();
      const [rows] = await pool.query<PageSeoRow[]>(`SELECT * FROM page_seo ORDER BY route_key ASC`);
      for (const row of rows) {
        byKey.set(row.route_key, row);
        if (!allKeys.includes(row.route_key)) {
          allKeys.push(row.route_key);
        }
      }
    } catch {
      // Fall back to static defaults when DB is unreachable
    }
  }

  return allKeys.map((k) => mergeWithDefaults(k, byKey.get(k)));
}

export async function pageSeoExists(routeKey: string): Promise<boolean> {
  const norm = normalizeRouteKey(routeKey);
  if (norm in PAGE_SEO) return true;
  if (!isDatabaseConfigured()) return false;
  const pool = await ensureDatabaseReady();
  const [rows] = await pool.execute<PageSeoRow[]>(
    `SELECT route_key FROM page_seo WHERE route_key = ? LIMIT 1`,
    [norm]
  );
  return rows.length > 0;
}

export async function upsertPageSeo(input: PageSeoInput): Promise<MergedPageSeo> {
  const pool = await ensureDatabaseReady();
  const routeKey = normalizeRouteKey(input.routeKey);

  if (input.jsonLd?.trim()) {
    JSON.parse(input.jsonLd);
  }

  await pool.execute(
    `INSERT INTO page_seo (
      route_key, title, description, keywords, canonical_url, robots,
      og_title, og_description, og_image,
      twitter_title, twitter_description, twitter_image, json_ld
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ON DUPLICATE KEY UPDATE
      title = VALUES(title),
      description = VALUES(description),
      keywords = VALUES(keywords),
      canonical_url = VALUES(canonical_url),
      robots = VALUES(robots),
      og_title = VALUES(og_title),
      og_description = VALUES(og_description),
      og_image = VALUES(og_image),
      twitter_title = VALUES(twitter_title),
      twitter_description = VALUES(twitter_description),
      twitter_image = VALUES(twitter_image),
      json_ld = VALUES(json_ld)`,
    [
      routeKey,
      input.title?.trim() || null,
      input.description?.trim() || null,
      input.keywords?.trim() || null,
      input.canonicalUrl?.trim() || null,
      input.robots?.trim() || null,
      input.ogTitle?.trim() || null,
      input.ogDescription?.trim() || null,
      input.ogImage?.trim() || null,
      input.twitterTitle?.trim() || null,
      input.twitterDescription?.trim() || null,
      input.twitterImage?.trim() || null,
      input.jsonLd?.trim() || null,
    ]
  );

  return getEffectivePageSeo(routeKey);
}

export async function deletePageSeoOverride(routeKey: string): Promise<boolean> {
  const pool = await ensureDatabaseReady();
  const norm = normalizeRouteKey(routeKey);
  const [res] = await pool.execute<{ affectedRows: number } & RowDataPacket[]>(
    `DELETE FROM page_seo WHERE route_key = ?`,
    [norm]
  );
  return (res as unknown as { affectedRows: number }).affectedRows > 0;
}

export async function getDynamicMetadata(routeKey: string): Promise<Metadata> {
  const seo = await getEffectivePageSeo(routeKey);
  const robotsLower = seo.robots.toLowerCase();

  return {
    title: seo.title,
    description: seo.description,
    keywords: seo.keywords || undefined,
    robots: {
      index: !robotsLower.includes('noindex'),
      follow: !robotsLower.includes('nofollow'),
    },
    alternates: {
      canonical: seo.canonicalUrl,
    },
    openGraph: {
      siteName: 'Hotel Dale View by Carlton Suites',
      title: seo.ogTitle,
      description: seo.ogDescription,
      url: seo.canonicalUrl,
      type: 'website',
      locale: 'en_IN',
      images: seo.ogImage ? [{ url: seo.ogImage }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.twitterTitle,
      description: seo.twitterDescription,
      images: seo.twitterImage ? [seo.twitterImage] : undefined,
    },
  };
}

const FAQ_ROUTE_SET = new Set(FAQ_PAGE_OPTIONS.map((o) => o.value));

export async function getHeadJsonLdForPath(
  pathname: string
): Promise<Array<Record<string, unknown>>> {
  const norm = normalizeRouteKey(pathname);
  if (norm === '/admin' || norm.startsWith('/admin/') || norm.startsWith('/api/')) {
    return [];
  }

  // Blog article detail page (/blog/<slug>)
  if (norm.startsWith('/blog/') && norm.length > '/blog/'.length) {
    const slug = norm.slice('/blog/'.length);
    const [post, seo] = await Promise.all([
      getPublishedBlogBySlug(slug),
      getEffectivePageSeo(norm),
    ]);
    if (seo.hasOverride && seo.jsonLd.length > 0) {
      return seo.jsonLd;
    }
    if (!post) return [];
    return [
      {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.seoTitle || post.title,
        description: post.seoDescription || post.excerpt,
        image: post.ogImage || post.coverImage,
        author: {
          '@type': 'Organization',
          name: post.author,
        },
        publisher: {
          '@type': 'Organization',
          name: 'Hotel Dale View by Carlton Suites',
        },
        datePublished: post.publishedAt || post.createdAt,
        dateModified: post.updatedAt,
        mainEntityOfPage:
          post.canonicalUrl || `https://daleviewhotel.com/blog/${post.slug}`,
      },
    ];
  }

  const seo = await getEffectivePageSeo(norm);
  let schemas = [...(seo.jsonLd || [])];

  // If custom CMS page exists (/my-page) and has no page_seo JSON-LD override, use its schema
  if (!seo.isBuiltIn && schemas.length === 0) {
    const customPage = await getPublishedCustomPageBySlug(norm.slice(1));
    if (customPage) {
      if (customPage.jsonLd.trim()) {
        try {
          const parsed = JSON.parse(customPage.jsonLd) as
            | Record<string, unknown>
            | Array<Record<string, unknown>>;
          schemas = Array.isArray(parsed) ? parsed : [parsed];
        } catch {
          // Ignore invalid JSON
        }
      }
      if (schemas.length === 0) {
        schemas = [
          {
            '@context': 'https://schema.org',
            '@type': 'WebPage',
            name: customPage.seoTitle || customPage.title,
            description: customPage.seoDescription || customPage.subtitle,
            url: customPage.canonicalUrl || `https://daleviewhotel.com/${customPage.slug}`,
          },
        ];
      }
    }
  }

  // Keep FAQPage schema synced with dynamic MySQL FAQs on FAQ-enabled routes
  if (FAQ_ROUTE_SET.has(norm)) {
    const faqs = await listFaqsForPage(norm);
    const faqSchema = buildFaqJsonLd(faqs);
    if (faqSchema) {
      const idx = schemas.findIndex((s) => s['@type'] === 'FAQPage');
      if (idx >= 0) {
        schemas[idx] = faqSchema;
      } else {
        schemas.push(faqSchema);
      }
    } else {
      schemas = schemas.filter((s) => s['@type'] !== 'FAQPage');
    }
  }

  return schemas;
}
