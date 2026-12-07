import React from 'react';
import { getPageContentOverride } from '@/lib/page-content';

export async function DynamicPageAddons({ routeKey }: { routeKey: string }) {
  const override = await getPageContentOverride(routeKey);
  if (!override || !override.isActive) return null;

  const hasAnnouncement = Boolean(override.announcementText.trim());
  const hasSection = Boolean(override.customSectionHtml.trim());
  if (!hasAnnouncement && !hasSection) return null;

  return (
    <>
      {hasAnnouncement && (
        <div className="bg-gradient-to-r from-gold-600 via-gold-500 to-gold-600 text-stone-950 text-xs sm:text-sm font-semibold text-center py-2.5 px-4">
          {override.announcementText}
        </div>
      )}
      {hasSection && (
        <section className="py-14 bg-[#faf8f5] border-t border-stone-200/80">
          <div className="max-w-6xl mx-auto px-6 space-y-4">
            {override.customSectionTitle && (
              <h2 className="font-serif text-3xl text-stone-900">
                {override.customSectionTitle}
              </h2>
            )}
            <div
              className="prose prose-stone max-w-none text-sm sm:text-base leading-relaxed"
              dangerouslySetInnerHTML={{ __html: override.customSectionHtml }}
            />
          </div>
        </section>
      )}
    </>
  );
}
