import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { AboutPageView } from '@/components/pages/AboutPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/about');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/about');
  return (
    <>
      <AboutPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/about" />
    </>
  );
}
