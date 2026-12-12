import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { RoomsPageView } from '@/components/pages/RoomsPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/rooms');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/rooms');
  return (
    <>
      <RoomsPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/rooms" />
    </>
  );
}
