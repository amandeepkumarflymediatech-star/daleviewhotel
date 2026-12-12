import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { CorporateBookingPageView } from '@/components/pages/CorporateBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/corporate-booking');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/corporate-booking');
  return (
    <>
      <CorporateBookingPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/corporate-booking" />
    </>
  );
}
