import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listPublishedBlogs } from '@/lib/blogs';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { DynamicBlogListView } from '@/components/pages/DynamicBlogListView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/blog');
}

export default async function BlogPage() {
  const posts = await listPublishedBlogs();
  return (
    <>
      <DynamicJsonLd routeKey="/blog" />
      <DynamicBlogListView posts={posts} />
      <DynamicPageAddons routeKey="/blog" />
    </>
  );
}
