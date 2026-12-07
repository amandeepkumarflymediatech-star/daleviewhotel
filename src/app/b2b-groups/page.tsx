import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { B2bGroupsPageView } from '@/components/pages/B2bGroupsPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/b2b-groups');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/b2b-groups" />
      <B2bGroupsPageView />
      <DynamicPageAddons routeKey="/b2b-groups" />
    </>
  );
}
