import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { ContactPageView } from '@/components/pages/ContactPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/contact');
}

export default function Page() {
  return (
    <>
      <ContactPageView />
      <DynamicPageAddons routeKey="/contact" />
    </>
  );
}
