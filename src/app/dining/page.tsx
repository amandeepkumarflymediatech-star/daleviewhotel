import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { DiningPageView } from '@/components/pages/DiningPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/dining');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/dining" />
      <DiningPageView />
      <DynamicPageAddons routeKey="/dining" />
    </>
  );
}
