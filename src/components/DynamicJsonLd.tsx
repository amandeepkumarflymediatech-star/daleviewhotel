import React from 'react';
import { getEffectivePageSeo } from '@/lib/seo-db';
import { JsonLd } from './JsonLd';

export async function DynamicJsonLd({ routeKey }: { routeKey: string }) {
  const seo = await getEffectivePageSeo(routeKey);
  if (!seo.jsonLd?.length) return null;
  return <JsonLd data={seo.jsonLd} />;
}
