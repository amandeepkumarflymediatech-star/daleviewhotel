import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { SpecialDayBookingPageView } from '@/components/pages/SpecialDayBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/special-day-booking');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/special-day-booking" />
      <SpecialDayBookingPageView />
      <DynamicPageAddons routeKey="/special-day-booking" />
    </>
  );
}
