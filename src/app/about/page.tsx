import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { AboutPageView } from '@/components/pages/AboutPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/about');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/about" />
      <AboutPageView />
      <DynamicPageAddons routeKey="/about" />
    </>
  );
}
