import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getPublishedBlogBySlug } from '@/lib/blogs';
import { JsonLd } from '@/components/JsonLd';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) {
    return {
      title: 'Article Not Found | Hotel Dale View',
      robots: { index: false, follow: false },
    };
  }

  const title = post.seoTitle || post.title;
  const description = post.seoDescription || post.excerpt || post.title;
  const canonical =
    post.canonicalUrl || `https://daleviewhotel.com/blog/${post.slug}`;
  const image = post.ogImage || post.coverImage;

  return {
    title,
    description,
    keywords: post.seoKeywords || undefined,
    alternates: { canonical },
    openGraph: {
      siteName: 'Hotel Dale View by Carlton Suites',
      title: post.ogTitle || title,
      description: post.ogDescription || description,
      url: canonical,
      type: 'article',
      locale: 'en_IN',
      images: image ? [{ url: image }] : undefined,
    },
    twitter: {
      card: 'summary_large_image',
      title: post.ogTitle || title,
      description: post.ogDescription || description,
      images: image ? [image] : undefined,
    },
  };
}

function renderFormattedContent(raw: string) {
  const trimmed = raw.trim();
  // If user pasted HTML block tags, render directly
  if (/<(p|h[1-6]|ul|ol|div|blockquote|section)\b/i.test(trimmed)) {
    return (
      <div
        className="space-y-4 text-stone-700 text-base leading-relaxed [&_h2]:font-serif [&_h2]:text-2xl [&_h2]:text-stone-900 [&_h2]:pt-4 [&_h3]:font-serif [&_h3]:text-xl [&_h3]:text-stone-900 [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_a]:text-gold-600 [&_a]:underline"
        dangerouslySetInnerHTML={{ __html: trimmed }}
      />
    );
  }

  // Otherwise render simple Markdown / plain paragraphs safely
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
        if (block.startsWith('# ')) {
          return (
            <h2 key={idx} className="font-serif text-3xl text-stone-900 pt-3">
              {block.slice(2)}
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

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedBlogBySlug(slug);
  if (!post) notFound();

  const dateLabel = post.publishedAt
    ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : '';

  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    image: post.ogImage || post.coverImage,
    author: {
      '@type': 'Organization',
      name: post.author,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Hotel Dale View by Carlton Suites',
    },
    datePublished: post.publishedAt || post.createdAt,
    dateModified: post.updatedAt,
    mainEntityOfPage:
      post.canonicalUrl || `https://daleviewhotel.com/blog/${post.slug}`,
  };

  return (
    <>
      <JsonLd data={blogJsonLd} />

      <section className="relative pt-36 pb-16 lg:pt-44 lg:pb-20 bg-[#0d1014] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={post.coverImage || '/assets/images/gallery_apple_orchard.jpg'}
            alt={post.title}
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1014] via-[#0d1014]/70 to-black/75" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center space-y-4">
          <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-gold-400 font-bold">
            <span>{post.category}</span>
            {dateLabel && (
              <>
                <span>•</span>
                <span className="text-stone-300 font-normal">{dateLabel}</span>
              </>
            )}
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white leading-tight">
            {post.title}
          </h1>
          <p className="text-xs sm:text-sm text-stone-300">By {post.author}</p>
        </div>
      </section>

      <article className="py-16 bg-[#faf8f5]">
        <div className="max-w-4xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-12 shadow-sm space-y-8">
            {post.coverImage && (
              <div className="rounded-2xl overflow-hidden aspect-[16/9] bg-stone-100">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            {renderFormattedContent(post.content)}

            {post.tags && (
              <div className="pt-6 border-t border-stone-100 flex flex-wrap gap-2">
                {post.tags
                  .split(',')
                  .map((t) => t.trim())
                  .filter(Boolean)
                  .map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-gold-50 border border-gold-200 text-gold-800 text-xs font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
              </div>
            )}

            <div className="pt-6 border-t border-stone-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <Link
                href="/blog"
                className="text-xs uppercase tracking-wider font-bold text-stone-600 hover:text-gold-600 inline-flex items-center gap-2"
              >
                <i className="fa-solid fa-arrow-left text-[10px]" />
                <span>Back to All Guides</span>
              </Link>

              <Link
                href="/contact"
                className="px-6 py-3 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white text-xs font-bold uppercase tracking-wider shadow-md"
              >
                Plan Your Manali Stay
              </Link>
            </div>
          </div>
        </div>
      </article>
    </>
  );
}
