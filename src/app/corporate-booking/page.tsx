import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { CorporateBookingPageView } from '@/components/pages/CorporateBookingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/corporate-booking');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/corporate-booking" />
      <CorporateBookingPageView />
      <DynamicPageAddons routeKey="/corporate-booking" />
    </>
  );
}
