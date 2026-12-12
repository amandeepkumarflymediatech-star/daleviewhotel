import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { HomePageView } from '@/components/pages/HomePageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/');
  return (
    <>
      <HomePageView faqs={faqs} />
      <DynamicPageAddons routeKey="/" />
    </>
  );
}
