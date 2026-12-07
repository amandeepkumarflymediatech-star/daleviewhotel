import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { DestinationWeddingPageView } from '@/components/pages/DestinationWeddingPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/destination-wedding-manali');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/destination-wedding-manali" />
      <DestinationWeddingPageView />
      <DynamicPageAddons routeKey="/destination-wedding-manali" />
    </>
  );
}
