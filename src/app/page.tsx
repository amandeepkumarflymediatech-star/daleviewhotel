import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { HomePageView } from '@/components/pages/HomePageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/" />
      <HomePageView />
      <DynamicPageAddons routeKey="/" />
    </>
  );
}
