import React from 'react';
import Link from 'next/link';
import type { BlogPost } from '@/lib/blogs';

export function DynamicBlogListView({ posts }: { posts: BlogPost[] }) {
  return (
    <>
      <section className="relative pt-36 pb-20 lg:pt-44 lg:pb-24 bg-[#0d1014] text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="/assets/images/gallery_apple_orchard.jpg"
            alt="Hotel Dale View Blog & Guides"
            className="w-full h-full object-cover opacity-35"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0d1014] via-[#0d1014]/60 to-black/70" />
        </div>
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-semibold">
            Manali Travel Insights
          </span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-white mt-2">
            Resort Blog &amp; Travel Guides
          </h1>
          <p className="text-stone-300 text-sm sm:text-base mt-3 max-w-2xl mx-auto font-light leading-relaxed">
            Hand-picked seasonal guides, itineraries, and insider tips for your Himalayan getaway on Kanyal Road.
          </p>
        </div>
      </section>

      <section className="py-20 bg-[#faf8f5]">
        <div className="max-w-7xl mx-auto px-6">
          {posts.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-3xl border border-stone-200 max-w-xl mx-auto p-8 shadow-sm">
              <i className="fa-solid fa-newspaper text-4xl text-gold-400 mb-4" />
              <h3 className="font-serif text-2xl text-stone-900 mb-2">
                Articles Coming Soon
              </h3>
              <p className="text-stone-600 text-sm">
                Our editorial desk is crafting fresh mountain guides for you.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post) => {
                const dateLabel = post.publishedAt
                  ? new Date(post.publishedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })
                  : '';
                return (
                  <article
                    key={post.id}
                    className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-sm hover-lift flex flex-col justify-between"
                  >
                    <div>
                      <Link href={`/blog/${post.slug}`} className="block zoom-img-container aspect-[16/10] bg-stone-100">
                        <img
                          src={post.coverImage || '/assets/images/gallery_apple_orchard.jpg'}
                          alt={post.title}
                          className="w-full h-full object-cover"
                        />
                      </Link>
                      <div className="p-6 space-y-3">
                        <div className="flex items-center justify-between text-[11px] uppercase tracking-wider font-sans">
                          <span className="text-gold-600 font-bold">{post.category}</span>
                          {dateLabel && <span className="text-stone-400">{dateLabel}</span>}
                        </div>
                        <h2 className="font-serif text-2xl text-stone-900 leading-snug">
                          <Link
                            href={`/blog/${post.slug}`}
                            className="hover:text-gold-600 transition-colors"
                          >
                            {post.title}
                          </Link>
                        </h2>
                        {post.excerpt && (
                          <p className="text-stone-600 text-xs sm:text-sm leading-relaxed line-clamp-3">
                            {post.excerpt}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-2 flex items-center justify-between border-t border-stone-100 text-xs">
                      <span className="text-stone-500">{post.author}</span>
                      <Link
                        href={`/blog/${post.slug}`}
                        className="text-gold-700 hover:text-gold-500 font-bold uppercase tracking-wider inline-flex items-center gap-1.5"
                      >
                        <span>Read More</span>
                        <i className="fa-solid fa-arrow-right text-[10px]" />
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
