'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from './SiteContext';

export function SlideDrawer() {
  const { branding, customNavPages, slideDrawerOpen, closeSlideDrawer, openBookingModal } = useSite();

  return (
    <>
      <div
        id="slide-drawer-backdrop"
        onClick={closeSlideDrawer}
        className={`hidden lg:block fixed inset-0 bg-black/80 backdrop-blur-md z-[9998] transition-opacity duration-300 ease-in-out ${
          slideDrawerOpen
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
      />

      <aside
        id="slide-drawer"
        className={`hidden lg:flex fixed top-0 right-0 h-full w-[460px] max-w-full bg-[#0d1013] border-l border-white/15 z-[9999] shadow-2xl flex-col justify-between transform transition-transform duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] overflow-y-auto ${
          slideDrawerOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        {/* 1. Drawer Header */}
        <div className="p-6 border-b border-white/10 flex items-center justify-between sticky top-0 bg-[#0d1013]/95 backdrop-blur-md z-10">
          <div>
            <div className="font-serif tracking-[0.2em] text-xl font-normal text-white uppercase leading-none">
              {branding.brandName}
            </div>
            <div className="flex items-center space-x-1.5 text-[8px] tracking-[0.28em] uppercase text-gold-400 font-sans font-semibold mt-1">
              <span className="text-gold-500">•</span>
              <span className="text-stone-300">{branding.brandSub}</span>
              <span className="text-gold-500">•</span>
            </div>
          </div>

          <button
            type="button"
            onClick={closeSlideDrawer}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-gold-500/20 text-stone-400 hover:text-gold-400 border border-white/10 hover:border-gold-500/40 flex items-center justify-center transition-all duration-200 cursor-pointer"
            aria-label="Close Menu"
          >
            <i className="fa-solid fa-xmark text-lg" />
          </button>
        </div>

        {/* 2. Drawer Scrollable Body */}
        <div className="p-6 space-y-7 flex-1">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-[0.25em] text-gold-400 font-sans font-bold flex items-center gap-1.5">
                Special Group &amp; Event Stays
              </span>
              <span className="text-[9px] uppercase tracking-wider text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                Featured
              </span>
            </div>

            <div className="grid grid-cols-1 gap-2.5">
              <Link
                href="/destination-wedding-manali"
                onClick={closeSlideDrawer}
                className="group flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-white/[0.04] to-transparent hover:from-gold-500/15 hover:to-gold-500/5 border border-white/10 hover:border-gold-500/40 transition-all duration-300 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-500/20 to-gold-500/10 border border-gold-500/30 flex items-center justify-center text-gold-400 text-base shrink-0 group-hover:scale-105 transition-transform">
                  <i className="fa-solid fa-champagne-glasses" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-300 transition-colors truncate">
                      Destination Wedding in Manali
                    </h4>
                    <span className="text-[9px] text-gold-400 font-bold tracking-wider uppercase shrink-0">
                      Popular
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 truncate mt-0.5">
                    Orchard mandap, gala dinner &amp; 32 suites
                  </p>
                </div>
                <i className="fa-solid fa-chevron-right text-[10px] text-stone-500 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
              </Link>

              <Link
                href="/corporate-booking"
                onClick={closeSlideDrawer}
                className="group flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-white/[0.04] to-transparent hover:from-gold-500/15 hover:to-gold-500/5 border border-white/10 hover:border-gold-500/40 transition-all duration-300 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-500/10 border border-blue-400/30 flex items-center justify-center text-blue-300 text-base shrink-0 group-hover:scale-105 transition-transform">
                  <i className="fa-solid fa-briefcase" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-300 transition-colors truncate">
                      Corporate Retreats &amp; Offsites
                    </h4>
                    <span className="text-[9px] text-blue-300 font-bold tracking-wider uppercase shrink-0">
                      B2B / MICE
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 truncate mt-0.5">
                    High-speed Wi-Fi, up to 96 pax, projector
                  </p>
                </div>
                <i className="fa-solid fa-chevron-right text-[10px] text-stone-500 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
              </Link>

              <Link
                href="/college-booking"
                onClick={closeSlideDrawer}
                className="group flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-white/[0.04] to-transparent hover:from-gold-500/15 hover:to-gold-500/5 border border-white/10 hover:border-gold-500/40 transition-all duration-300 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-purple-500/20 to-pink-500/10 border border-purple-400/30 flex items-center justify-center text-purple-300 text-base shrink-0 group-hover:scale-105 transition-transform">
                  <i className="fa-solid fa-graduation-cap" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-300 transition-colors truncate">
                      College Group Booking
                    </h4>
                    <span className="text-[9px] text-purple-300 font-bold tracking-wider uppercase shrink-0">
                      Special Rates
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 truncate mt-0.5">
                    Student tours, bus parking &amp; safe campus
                  </p>
                </div>
                <i className="fa-solid fa-chevron-right text-[10px] text-stone-500 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
              </Link>

              <Link
                href="/special-day-booking"
                onClick={closeSlideDrawer}
                className="group flex items-center gap-3.5 p-3 rounded-2xl bg-gradient-to-r from-white/[0.04] to-transparent hover:from-gold-500/15 hover:to-gold-500/5 border border-white/10 hover:border-gold-500/40 transition-all duration-300 shadow-sm"
              >
                <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-rose-500/20 to-red-500/10 border border-rose-400/30 flex items-center justify-center text-rose-300 text-base shrink-0 group-hover:scale-105 transition-transform">
                  <i className="fa-solid fa-cake-candles" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-1">
                    <h4 className="text-xs sm:text-sm font-semibold text-white group-hover:text-gold-300 transition-colors truncate">
                      Special Day Celebrations
                    </h4>
                    <span className="text-[9px] text-rose-300 font-bold tracking-wider uppercase shrink-0">
                      Events
                    </span>
                  </div>
                  <p className="text-[11px] text-stone-400 truncate mt-0.5">
                    Birthdays, anniversaries &amp; private bonfire
                  </p>
                </div>
                <i className="fa-solid fa-chevron-right text-[10px] text-stone-500 group-hover:text-gold-400 group-hover:translate-x-0.5 transition-all" />
              </Link>
            </div>
          </div>

          <div className="space-y-3 pt-3 border-t border-white/10">
            <span className="text-[10px] uppercase tracking-[0.25em] text-stone-400 font-sans font-bold block">
              Explore The Resort
            </span>
            <ul className="space-y-1 text-xs font-sans">
              <li>
                <Link
                  href="/rooms"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-bed text-gold-400 text-xs w-4" />
                    <span>Rooms &amp; Suites (32 Balcony Rooms)</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/dining"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-utensils text-gold-400 text-xs w-4" />
                    <span>Hill-View Dining &amp; Night Gala (24/7)</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/b2b-groups"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-handshake text-gold-400 text-xs w-4" />
                    <span>B2B &amp; Travel Trade Desk</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/gallery"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-images text-gold-400 text-xs w-4" />
                    <span>Property Photo Gallery</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-newspaper text-gold-400 text-xs w-4" />
                    <span>Travel Stories &amp; Blog</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-hotel text-gold-400 text-xs w-4" />
                    <span>About Carlton Suites</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  onClick={closeSlideDrawer}
                  className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                >
                  <span className="flex items-center gap-2.5">
                    <i className="fa-solid fa-location-dot text-gold-400 text-xs w-4" />
                    <span>Location &amp; Contact Desk</span>
                  </span>
                  <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                </Link>
              </li>
              {customNavPages.map((cp) => (
                <li key={cp.slug}>
                  <Link
                    href={`/${cp.slug}`}
                    onClick={closeSlideDrawer}
                    className="flex items-center justify-between py-2 px-3 rounded-xl hover:bg-white/5 text-stone-300 hover:text-gold-400 transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <i className="fa-solid fa-file-lines text-gold-400 text-xs w-4" />
                      <span>{cp.navLabel}</span>
                    </span>
                    <i className="fa-solid fa-arrow-right text-[10px] opacity-40" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* 3. Drawer Bottom Concierge Footer */}
        <div className="p-6 border-t border-white/10 bg-[#0a0c0e] space-y-3 sticky bottom-0 z-10">
          <div className="flex items-center justify-between text-xs">
            <span className="text-stone-400 font-sans">Reservations Hotline:</span>
            <a
              href={`tel:${branding.phoneRaw}`}
              className="text-gold-400 font-bold hover:text-gold-300 flex items-center gap-1.5"
            >
              <i className="fa-solid fa-phone text-[10px]" />
              <span>{branding.phoneDisplay}</span>
            </a>
          </div>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <a
              href={`https://wa.me/${branding.whatsappNumber}?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20enquire%20about%20booking`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-md"
            >
              <i className="fa-brands fa-whatsapp text-sm" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => {
                closeSlideDrawer();
                openBookingModal('Menu Direct');
              }}
              className="py-2.5 px-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-stone-950 font-sans text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
            >
              <i className="fa-regular fa-calendar-check text-xs" />
              <span>Check Rates</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
