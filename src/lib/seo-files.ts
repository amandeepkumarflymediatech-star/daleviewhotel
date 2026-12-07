import type { RowDataPacket } from 'mysql2/promise';
import {
  DEFAULT_SEO_FILES_CONFIG,
  type SeoFilesConfig,
} from '@/data/seo-files';
import { listPublishedBlogs } from './blogs';
import { listPublishedCustomPages } from './custom-pages';
import { ensureDatabaseReady, isDatabaseConfigured } from './db';
import { getAllEffectivePageSeo } from './seo-db';
import { getSiteBranding } from './site-config';

export { DEFAULT_SEO_FILES_CONFIG, type SeoFilesConfig };

const KEY_SEO_FILES = 'seo_crawl_files';

interface SettingRow extends RowDataPacket {
  setting_value: string;
  updated_at: Date | string | null;
}

export function normalizeBaseUrl(raw?: string | null): string {
  const candidate = (raw || process.env.NEXT_PUBLIC_SITE_URL || 'https://daleviewhotel.com').trim();
  return candidate.replace(/\/+$/, '');
}

export async function getSeoFilesConfig(): Promise<SeoFilesConfig> {
  if (!isDatabaseConfigured()) {
    return {
      ...DEFAULT_SEO_FILES_CONFIG,
      siteUrl: normalizeBaseUrl(),
    };
  }

  try {
    const pool = await ensureDatabaseReady();
    const [rows] = await pool.query<SettingRow[]>(
      `SELECT setting_value, updated_at FROM site_settings WHERE setting_key = ? LIMIT 1`,
      [KEY_SEO_FILES]
    );
    if (!rows[0]?.setting_value) {
      return {
        ...DEFAULT_SEO_FILES_CONFIG,
        siteUrl: normalizeBaseUrl(),
      };
    }
    const parsed = JSON.parse(rows[0].setting_value) as Partial<SeoFilesConfig>;
    return {
      ...DEFAULT_SEO_FILES_CONFIG,
      ...parsed,
      siteUrl: normalizeBaseUrl(parsed.siteUrl),
      updatedAt:
        rows[0].updated_at instanceof Date
          ? rows[0].updated_at.toISOString()
          : rows[0].updated_at
          ? String(rows[0].updated_at)
          : null,
    };
  } catch {
    return {
      ...DEFAULT_SEO_FILES_CONFIG,
      siteUrl: normalizeBaseUrl(),
    };
  }
}

export async function saveSeoFilesConfig(
  input: Partial<SeoFilesConfig>
): Promise<SeoFilesConfig> {
  const pool = await ensureDatabaseReady();
  const current = await getSeoFilesConfig();

  const merged: SeoFilesConfig = {
    siteUrl: normalizeBaseUrl(input.siteUrl ?? current.siteUrl),
    customRobotsTxt: input.customRobotsTxt ?? current.customRobotsTxt,
    llmsMode: input.llmsMode === 'custom' ? 'custom' : 'auto',
    customLlmsTxt: input.customLlmsTxt ?? current.customLlmsTxt,
    llmsExtraNotes: input.llmsExtraNotes ?? current.llmsExtraNotes,
    extraSitemapUrls: input.extraSitemapUrls ?? current.extraSitemapUrls,
    updatedAt: null,
  };

  await pool.execute(
    `INSERT INTO site_settings (setting_key, setting_value)
     VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    [KEY_SEO_FILES, JSON.stringify(merged)]
  );

  return getSeoFilesConfig();
}

export async function buildDynamicRobotsTxt(): Promise<string> {
  const cfg = await getSeoFilesConfig();
  if (cfg.customRobotsTxt.trim()) {
    return cfg.customRobotsTxt.trim() + '\n';
  }

  const base = normalizeBaseUrl(cfg.siteUrl);
  return [
    'User-agent: *',
    'Allow: /',
    '',
    'Disallow: /admin/',
    'Disallow: /api/',
    'Disallow: /scratch/',
    'Disallow: /includes/',
    '',
    `Sitemap: ${base}/sitemap.xml`,
    `# LLMs Context: ${base}/llms.txt`,
    '',
  ].join('\n');
}

export async function buildDynamicLlmsTxt(): Promise<string> {
  const [cfg, branding, seoPages, customPages, blogs] = await Promise.all([
    getSeoFilesConfig(),
    getSiteBranding(),
    getAllEffectivePageSeo(),
    listPublishedCustomPages(),
    listPublishedBlogs(),
  ]);

  if (cfg.llmsMode === 'custom' && cfg.customLlmsTxt.trim()) {
    return cfg.customLlmsTxt.trim() + '\n';
  }

  const base = normalizeBaseUrl(cfg.siteUrl);

  const lines: string[] = [
    `# ${branding.brandName} — ${branding.brandSub}`,
    '',
    `> ${branding.footerBio}`,
    '',
    '## Property Overview',
    `- **Hotel Name:** Hotel Dale View by Carlton Suites`,
    `- **Location:** ${branding.address}`,
    `- **Phone / Reservations:** ${branding.phoneDisplay}`,
    `- **WhatsApp:** https://wa.me/${branding.whatsappNumber}`,
    `- **Email:** ${branding.email}`,
    `- **Website:** ${base}/`,
    `- **Sitemap:** ${base}/sitemap.xml`,
    '',
    '## Core Pages',
  ];

  for (const page of seoPages) {
    if (page.robots.toLowerCase().includes('noindex')) continue;
    const url = page.canonicalUrl || `${base}${page.routeKey === '/' ? '/' : page.routeKey}`;
    lines.push(`- [${page.title}](${url}): ${page.description}`);
  }

  if (customPages.length > 0) {
    lines.push('', '## Featured Packages & Dynamic Pages');
    for (const cp of customPages) {
      const url = cp.canonicalUrl || `${base}/${cp.slug}`;
      const desc = cp.seoDescription || cp.subtitle || cp.title;
      lines.push(`- [${cp.title}](${url}): ${desc}`);
    }
  }

  if (blogs.length > 0) {
    lines.push('', '## Travel Guides & Blog Articles');
    for (const post of blogs) {
      const url = post.canonicalUrl || `${base}/blog/${post.slug}`;
      const desc = post.seoDescription || post.excerpt || post.title;
      lines.push(`- [${post.title}](${url}): ${desc}`);
    }
  }

  if (cfg.llmsExtraNotes.trim()) {
    lines.push('', '## Additional Context', cfg.llmsExtraNotes.trim());
  }

  lines.push('');
  return lines.join('\n');
}
