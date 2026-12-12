import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { listFaqsForPage } from '@/lib/faqs';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { CollegeBookingPageView } from '@/components/pages/CollegeBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/college-booking');
}

export default async function Page() {
  const faqs = await listFaqsForPage('/college-booking');
  return (
    <>
      <CollegeBookingPageView faqs={faqs} />
      <DynamicPageAddons routeKey="/college-booking" />
    </>
  );
}
