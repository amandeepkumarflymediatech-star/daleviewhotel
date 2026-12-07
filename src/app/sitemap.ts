import type { MetadataRoute } from 'next';
import { listPublishedBlogs } from '@/lib/blogs';
import { listPublishedCustomPages } from '@/lib/custom-pages';
import { getAllEffectivePageSeo } from '@/lib/seo-db';
import { getSeoFilesConfig, normalizeBaseUrl } from '@/lib/seo-files';

export const dynamic = 'force-dynamic';

const ROUTE_DEFAULTS: Record<
  string,
  {
    changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
    priority: number;
  }
> = {
  '/': { changeFrequency: 'weekly', priority: 1.0 },
  '/about': { changeFrequency: 'monthly', priority: 0.9 },
  '/rooms': { changeFrequency: 'weekly', priority: 0.9 },
  '/dining': { changeFrequency: 'monthly', priority: 0.8 },
  '/destination-wedding-manali': { changeFrequency: 'monthly', priority: 0.8 },
  '/corporate-booking': { changeFrequency: 'monthly', priority: 0.8 },
  '/college-booking': { changeFrequency: 'monthly', priority: 0.8 },
  '/special-day-booking': { changeFrequency: 'monthly', priority: 0.7 },
  '/b2b-groups': { changeFrequency: 'monthly', priority: 0.8 },
  '/gallery': { changeFrequency: 'monthly', priority: 0.7 },
  '/contact': { changeFrequency: 'monthly', priority: 0.8 },
  '/blog': { changeFrequency: 'weekly', priority: 0.6 },
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [cfg, seoPages, posts, customPages] = await Promise.all([
    getSeoFilesConfig(),
    getAllEffectivePageSeo(),
    listPublishedBlogs(),
    listPublishedCustomPages(),
  ]);

  const base = normalizeBaseUrl(cfg.siteUrl);

  const staticEntries: MetadataRoute.Sitemap = seoPages
    .filter((page) => !page.robots.toLowerCase().includes('noindex'))
    .map((page) => {
      const meta = ROUTE_DEFAULTS[page.routeKey] ?? {
        changeFrequency: 'monthly' as const,
        priority: 0.7,
      };
      const pathPart = page.routeKey === '/' ? '/' : page.routeKey;
      return {
        url: page.canonicalUrl || `${base}${pathPart}`,
        lastModified: page.updatedAt ? new Date(page.updatedAt) : new Date('2026-11-27'),
        changeFrequency: meta.changeFrequency,
        priority: meta.priority,
      };
    });

  const customPageEntries: MetadataRoute.Sitemap = customPages.map((cp) => ({
    url: cp.canonicalUrl || `${base}/${cp.slug}`,
    lastModified: new Date(cp.updatedAt || cp.createdAt || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  const blogEntries: MetadataRoute.Sitemap = posts.map((post) => ({
    url: post.canonicalUrl || `${base}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt || Date.now()),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const extraEntries: MetadataRoute.Sitemap = cfg.extraSitemapUrls
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((entry) => {
      const url = /^https?:\/\//i.test(entry)
        ? entry
        : `${base}/${entry.replace(/^\/+/, '')}`;
      return {
        url,
        lastModified: new Date(),
        changeFrequency: 'monthly',
        priority: 0.6,
      };
    });

  return [...staticEntries, ...customPageEntries, ...blogEntries, ...extraEntries];
}
