import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { CollegeBookingPageView } from '@/components/pages/CollegeBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/college-booking');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/college-booking" />
      <CollegeBookingPageView />
      <DynamicPageAddons routeKey="/college-booking" />
    </>
  );
}
