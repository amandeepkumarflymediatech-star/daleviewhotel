import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { RoomsPageView } from '@/components/pages/RoomsPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/rooms');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/rooms" />
      <RoomsPageView />
      <DynamicPageAddons routeKey="/rooms" />
    </>
  );
}
