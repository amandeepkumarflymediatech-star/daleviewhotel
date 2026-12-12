import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { DiningPageView } from '@/components/pages/DiningPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/dining');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/dining');
  return (
    <>
      <DiningPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/dining" />
    </>
  );
}
