'use client';

import React, { useEffect, useState } from 'react';
import { useSite } from './SiteContext';

export function FloatingActions() {
  const { branding, openBookingModal } = useSite();
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 300);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      {/* Floating Golden Back-To-Top Button (Desktop only) */}
      <button
        type="button"
        id="back-to-top"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        className={`hidden lg:flex fixed bottom-6 right-6 z-40 bg-[#c29d59] hover:bg-[#aa8453] text-white w-11 h-11 rounded-full items-center justify-center shadow-xl hover:scale-105 transition-all duration-300 cursor-pointer ${
          showBackToTop ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
      >
        <i className="fa-solid fa-arrow-up text-sm" />
      </button>

      {/* Floating WhatsApp Button (Desktop only) */}
      <a
        href={`https://wa.me/${branding.whatsappNumber}?text=Hi%20Hotel%20Dale%20View,%20I%20am%20interested%20in%20room%20availability%20and%20tariff`}
        target="_blank"
        rel="noopener noreferrer"
        className="hidden lg:flex fixed bottom-20 right-6 z-40 bg-emerald-600 hover:bg-emerald-500 text-white w-11 h-11 rounded-full items-center justify-center shadow-xl hover:scale-105 transition-all duration-300 group"
        title="Chat on WhatsApp"
      >
        <i className="fa-brands fa-whatsapp text-lg" />
        <span className="absolute right-14 bg-[#111518] text-white text-xs px-3 py-1.5 rounded-lg border border-white/10 whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-xl">
          Chat with Reservations
        </span>
      </a>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0d1013]/95 backdrop-blur-md border-t border-white/15 p-2 px-2.5 sm:px-4 flex items-center justify-between gap-1.5 sm:gap-2.5 w-full max-w-full overflow-hidden shadow-[0_-10px_30px_rgba(0,0,0,0.6)]">
        <a
          href={`tel:${branding.phoneRaw}`}
          className="flex-1 bg-[#1a2026] hover:bg-[#222a32] border border-white/15 text-stone-100 py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors font-sans"
        >
          <i className="fa-solid fa-phone text-gold-400 text-xs" />
          <span>Call</span>
        </a>

        <a
          href={`https://wa.me/${branding.whatsappNumber}?text=Hi%20Hotel%20Dale%20View,%20I%20am%20interested%20in%20room%20availability%20and%20tariff`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white py-2.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5 transition-all shadow-md font-sans"
        >
          <i className="fa-brands fa-whatsapp text-sm" />
          <span>WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={() => openBookingModal('Mobile Bottom')}
          className="flex-[1.2] bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-stone-950 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-lg font-sans cursor-pointer whitespace-nowrap"
        >
          <i className="fa-regular fa-calendar-check text-xs" />
          <span>Ask Price</span>
        </button>
      </div>
    </>
  );
}
