import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { SpecialDayBookingPageView } from '@/components/pages/SpecialDayBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/special-day-booking');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/special-day-booking');
  return (
    <>
      <SpecialDayBookingPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/special-day-booking" />
    </>
  );
}
