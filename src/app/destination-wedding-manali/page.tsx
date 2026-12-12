import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { DestinationWeddingPageView } from '@/components/pages/DestinationWeddingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/destination-wedding-manali');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/destination-wedding-manali');
  return (
    <>
      <DestinationWeddingPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/destination-wedding-manali" />
    </>
  );
}
