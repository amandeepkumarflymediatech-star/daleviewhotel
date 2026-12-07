import type { Metadata } from 'next';
import { getDynamicMetadata } from '@/lib/seo-db';
import { DynamicJsonLd } from '@/components/DynamicJsonLd';
import { DynamicPageAddons } from '@/components/DynamicPageAddons';
import { GalleryPageView } from '@/components/pages/GalleryPageView';

export const dynamic = 'force-dynamic';

export async function generateMetadata(): Promise<Metadata> {
  return getDynamicMetadata('/gallery');
}

export default function Page() {
  return (
    <>
      <DynamicJsonLd routeKey="/gallery" />
      <GalleryPageView />
      <DynamicPageAddons routeKey="/gallery" />
    </>
  );
}
