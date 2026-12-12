import React from 'react';
import type { FaqItem } from '@/lib/faqs';

export interface DynamicFaqSectionProps {
  faqs: FaqItem[];
  eyebrow?: string;
  heading?: string;
  subtitle?: string;
  sectionClassName?: string;
  cardClassName?: string;
  chevronWrapClassName?: string;
  variant?: 'accordion' | 'cards';
  openFirst?: boolean;
}

export function DynamicFaqSection({
  faqs,
  eyebrow = 'Frequently Asked Questions',
  heading = 'FAQs',
  subtitle,
  sectionClassName = 'py-24 bg-white relative border-t border-stone-200/80 overflow-hidden',
  cardClassName = 'group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50',
  chevronWrapClassName = 'w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4',
  variant = 'accordion',
  openFirst = false,
}: DynamicFaqSectionProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <section className={sectionClassName}>
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-14" data-aos="fade-up">
          <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
            {eyebrow}
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
            {heading}
          </h2>
          <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4" />
          {subtitle && (
            <p className="text-stone-600 text-xs sm:text-sm font-sans">{subtitle}</p>
          )}
        </div>

        {variant === 'cards' ? (
          <div className="space-y-4">
            {faqs.map((faq) => (
              <div
                key={faq.id}
                className="border border-stone-200/90 rounded-2xl p-6 bg-white shadow-sm"
              >
                <h3 className="font-serif text-lg text-stone-900 mb-2 font-normal">
                  {faq.question}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-4" data-aos="fade-up">
            {faqs.map((faq, idx) => (
              <details
                key={faq.id}
                className={cardClassName}
                open={openFirst && idx === 0}
              >
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                  <span>{faq.question}</span>
                  <span className={chevronWrapClassName}>
                    <i className="fa-solid fa-chevron-down" />
                  </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
