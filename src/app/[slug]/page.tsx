import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedCustomPageBySlug } from '@/lib/custom-pages';
import { getEffectivePageSeo } from '@/lib/seo-db';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = await getPublishedCustomPageBySlug(slug);
  if (!page) {
    return {
      title: 'Page Not Found | Hotel Dale View',
      robots: { index: false, follow: false },
    };
  }

  const seoOverride = await getEffectivePageSeo(`/${page.slug}`);
  const title = (seoOverride.hasOverride && seoOverride.title) || page.seoTitle || page.title;
  const description =
    (seoOverride.hasOverride && seoOverride.description) ||
    page.seoDescription ||
    page.subtitle ||
    page.title;
  const canonical =
    (seoOverride.hasOverride && seoOverride.canonicalUrl) ||
    page.canonicalUrl ||
    `https://daleviewhotel.com/${page.slug}`;
  const image =
    (seoOverride.hasOverride && seoOverride.ogImage) ||
    page.ogImage ||
    page.heroImage;
  const keywords =
    (seoOverride.hasOverride && seoOverride.keywords) || page.seoKeywords || undefined;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    openGraph: {
      siteName: 'Hotel Dale View by Carlton Suites',
      title: (seoOverride.hasOverride && seoOverride.ogTitle) || title,
      description: (seoOverride.hasOverride && seoOverride.ogDescription) || description,
      url: canonical,
      type: 'website',
      locale: 'en_IN',
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: (seoOverride.hasOverride && seoOverride.twitterTitle) || title,
      description:
        (seoOverride.hasOverride && seoOverride.twitterDescription) || description,
      images:
        (seoOverride.hasOverride && seoOverride.twitterImage) || image
          ? [(seoOverride.hasOverride && seoOverride.twitterImage) || image]
          : undefined,
    },
  };
}

function renderContent(raw: string) {
  const trimmed = raw.trim();
  if (/<(p|h[1-6]|ul|ol|div|blockquote|section)\b/i.test(trimmed)) {
    return (
      <div
        className="space-y-4 text-stone-700 text-base leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-stone-900 [&_h2]:pt-4 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-stone-900 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-gold-600 [&_a]:underline"
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }

  const blocks = trimmed.split(/\r?\n\r?\n+/);
  return (
    <div className="space-y-5 text-stone-700 text-base leading-relaxed">
      {blocks.map((block, idx) => {
        const lines = block.split(/\r?\n/);
        if (lines.every((l) => l.trim().startsWith('- ') || l.trim().startsWith('* '))) {
          return (
            <ul key={idx} className="list-disc pl-6 space-y-1.5">
              {lines.map((l, i) => (
                <li key={i}>{l.trim().slice(2)}</li>
              ))}
            </ul>
          );
        }
        if (block.startsWith('### ')) {
          return (
            <h3 key={idx} className="font-serif text-xl sm:text-2xl text-stone-900 pt-2">
              {block.slice(4)}
            </h3>
          );
        }
        if (block.startsWith('## ')) {
          return (
            <h2 key={idx} className="font-serif text-2xl sm:text-3xl text-stone-900 pt-3">
              {block.slice(3)}
            </h2>
          );
        }
        return (
          <p key={idx} className="whitespace-pre-line">
            {block}
          </p>
        );
      })}
    </div>
  );
}

export default async function CustomDynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = await getPublishedCustomPageBySlug(slug);
  if (!page) notFound();

  let jsonLdData: Record<string, unknown> | Array<Record<string, unknown>> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.seoTitle || page.title,
    description: page.seoDescription || page.subtitle,
    url: page.canonicalUrl || `https://daleviewhotel.com/${page.slug}`,
  };
  if (page.jsonLd.trim()) {
    try {
      jsonLdData = JSON.parse(page.jsonLd) as Record<string, unknown>;
    } catch {
      // Fallback to generated WebPage schema
    }
  }

  return (
    <>
      <JsonLd data={jsonLdData} />

      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0d1014] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={page.heroImage || '/assets/images/real/hotel_client_2.jpg'}
            alt={page.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1014] via-[#0d1014]/65 to-black/75" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-3">
          {page.heroBadge && (
            <span className="inline-block text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-semibold">
              {page.heroBadge}
            </span>
          )}
          <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-normal text-white leading-tight">
            {page.title}
          </h1>
          {page.subtitle && (
            <p className="text-stone-300 text-sm sm:text-base max-w-2xl mx-auto font-light leading-relaxed">
              {page.subtitle}
            </p>
          )}
        </div>
      </section>

      <section className="py-16 bg-[#faf8f5]">
        <div className="max-w-5xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-12 shadow-sm space-y-8">
            {renderContent(page.content)}

            <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/"
                className="text-xs uppercase tracking-wider font-bold text-stone-600 hover:text-gold-600 inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-arrow-left text-[10px]" />
                <span>Back to Home</span>
              </Link>
              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Enquire / Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
