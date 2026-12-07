'use client';

import React from 'react';
import Link from 'next/link';
import { useSite } from './SiteContext';

export function Footer() {
  const { branding, customNavPages, openBookingModal } = useSite();

  return (
    <footer className="relative bg-[#0d1014] text-white pt-16 pb-12 overflow-hidden border-t border-gold-500/20">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[500px] max-w-full h-48 bg-gold-500/10 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Heritage */}
          <div className="space-y-4">
            <Link href="/" className="inline-block group">
              <div className="font-serif tracking-[0.22em] text-2xl font-normal text-white uppercase group-hover:text-gold-400 transition-colors">
                {branding.brandName}
              </div>
              <div className="flex items-center space-x-2 text-[10px] tracking-[0.3em] uppercase text-gold-400 font-sans font-semibold mt-1">
                <span className="text-gold-500">•</span>
                <span className="text-stone-300">{branding.brandSub}</span>
                <span className="text-gold-500">•</span>
              </div>
            </Link>

            <p className="text-stone-400 text-xs sm:text-sm font-sans leading-relaxed">
              {branding.footerBio}
            </p>

            <div className="flex items-center space-x-3 pt-2">
              <a
                href={branding.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-pink-500 hover:text-pink-400 text-stone-300 flex items-center justify-center transition-all bg-[#14181d] group"
                title="Follow us on Instagram"
              >
                <i className="fa-brands fa-instagram text-xs transition-transform group-hover:scale-110" />
              </a>
              <a
                href={branding.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-blue-500 hover:text-blue-400 text-stone-300 flex items-center justify-center transition-all bg-[#14181d] group"
                title="Follow us on Facebook"
              >
                <i className="fa-brands fa-facebook-f text-xs transition-transform group-hover:scale-110" />
              </a>
              <a
                href={branding.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Subscribe on YouTube"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-red-500 hover:text-red-400 text-stone-300 flex items-center justify-center transition-all bg-[#14181d] group"
                title="Subscribe on YouTube"
              >
                <i className="fa-brands fa-youtube text-xs transition-transform group-hover:scale-110" />
              </a>
              <a
                href={`https://wa.me/${branding.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-emerald-500 hover:text-emerald-400 text-stone-300 flex items-center justify-center transition-all bg-[#14181d] group"
                title="Chat on WhatsApp"
              >
                <i className="fa-brands fa-whatsapp text-xs transition-transform group-hover:scale-110" />
              </a>
              <a
                href={`mailto:${branding.email}`}
                aria-label="Email"
                className="w-9 h-9 rounded-full border border-white/15 hover:border-gold-500 hover:text-gold-400 text-stone-300 flex items-center justify-center transition-all bg-[#14181d] group"
                title="Email Reservations"
              >
                <i className="fa-regular fa-envelope text-xs transition-transform group-hover:scale-110" />
              </a>
            </div>
          </div>

          {/* Col 2: Explore */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white uppercase tracking-wider pb-1 border-b border-white/10">
              Explore
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-300 font-sans">
              <li>
                <Link href="/rooms" className="hover:text-gold-400 transition-colors">
                  Our Rooms &amp; Suites
                </Link>
              </li>
              <li>
                <Link href="/dining" className="hover:text-gold-400 transition-colors">
                  Hill-View Dining (24/7)
                </Link>
              </li>
              <li>
                <Link href="/destination-wedding-manali" className="hover:text-gold-400 transition-colors">
                  Destination Wedding in Manali
                </Link>
              </li>
              <li>
                <Link href="/gallery" className="hover:text-gold-400 transition-colors">
                  Property Gallery
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-gold-400 transition-colors">
                  Travel Stories &amp; Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-gold-400 transition-colors">
                  About Carlton Suites
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-gold-400 transition-colors">
                  Location &amp; Contact
                </Link>
              </li>
              {customNavPages.map((cp) => (
                <li key={cp.slug}>
                  <Link href={`/${cp.slug}`} className="hover:text-gold-400 transition-colors">
                    {cp.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: B2B & Groups */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white uppercase tracking-wider pb-1 border-b border-white/10">
              B2B &amp; Groups
            </h4>
            <ul className="space-y-2.5 text-xs sm:text-sm text-stone-300 font-sans">
              <li>
                <Link href="/b2b-groups" className="hover:text-gold-400 transition-colors">
                  Travel Agents &amp; DMC Desk
                </Link>
              </li>
              <li>
                <Link href="/corporate-booking" className="hover:text-gold-400 transition-colors">
                  Corporate Retreats (Up to 96 Pax)
                </Link>
              </li>
              <li>
                <Link href="/college-booking" className="hover:text-gold-400 transition-colors">
                  College &amp; Student Trips
                </Link>
              </li>
              <li>
                <Link href="/special-day-booking" className="hover:text-gold-400 transition-colors">
                  Special Day Celebrations
                </Link>
              </li>
              <li>
                <Link href="/b2b-groups" className="hover:text-gold-400 transition-colors">
                  Group Bus Parking &amp; Driver Stays
                </Link>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => openBookingModal('B2B Inquiry')}
                  className="text-gold-400 hover:text-gold-300 font-semibold transition-colors flex items-center gap-1.5 mt-1 cursor-pointer"
                >
                  <span>Request Trade Rates</span>
                  <i className="fa-solid fa-arrow-right text-[10px]" />
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Reservations */}
          <div className="space-y-4">
            <h4 className="font-serif text-base text-white uppercase tracking-wider pb-1 border-b border-white/10">
              Reservations
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-stone-300 font-sans">
              <div className="flex items-center gap-2.5">
                <i className="fa-solid fa-phone text-gold-400 text-xs shrink-0" />
                <a href={`tel:${branding.phoneRaw}`} className="hover:text-gold-400 text-white font-medium block">
                  {branding.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5">
                <i className="fa-regular fa-envelope text-gold-400 text-xs shrink-0" />
                <a
                  href={`mailto:${branding.email}`}
                  className="hover:text-gold-400 text-stone-300 hover:text-white transition-colors"
                >
                  {branding.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <i className="fa-solid fa-location-dot text-gold-400 text-xs mt-0.5 shrink-0" />
                <span className="text-xs leading-relaxed text-stone-300">
                  {branding.address}
                </span>
              </div>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => openBookingModal('General')}
                  className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-stone-950 font-sans font-bold text-xs uppercase tracking-wider py-2.5 px-4 rounded-full transition-all text-center flex items-center justify-center gap-2 shadow-md cursor-pointer"
                >
                  <i className="fa-regular fa-calendar-check text-xs" />
                  <span>Ask Price &amp; Book</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM BAR */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-stone-500 gap-3.5 font-sans">
          <div>
            <p>{branding.copyrightText}</p>
          </div>
          <div className="flex items-center space-x-1.5 text-stone-400 text-xs">
            <span>Designed &amp; Developed by</span>
            <a
              href="https://flymediatech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gold-400 hover:text-gold-300 font-medium transition-colors inline-flex items-center gap-1 group"
            >
              <span>Flymedia Technology</span>
              <i className="fa-solid fa-arrow-up-right-from-square text-[9px] opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all" />
            </a>
          </div>
          <div className="flex items-center space-x-4 text-stone-400">
            <span>Simsa Village, Manali</span>
            <span>•</span>
            <Link href="/contact" className="hover:text-gold-400 transition-colors">
              Contact Desk
            </Link>
            <span>•</span>
            <Link href="/b2b-groups" className="hover:text-gold-400 transition-colors">
              B2B Trade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
