'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useSite } from './SiteContext';

export function Header() {
  const pathname = usePathname();
  const {
    branding,
    customNavPages,
    openBookingModal,
    openSlideDrawer,
    mobileMenuOpen,
    toggleMobileMenu,
    closeMobileMenu,
  } = useSite();

  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'rooms' | 'dining' | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement)?.closest('.nav-dropdown-group')) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, []);

  useEffect(() => {
    closeMobileMenu();
    setOpenDropdown(null);
  }, [pathname, closeMobileMenu]);

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/';
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const navLinkClass = (href: string) =>
    isActive(href)
      ? 'px-3.5 py-1.5 rounded-full transition-all duration-200 text-gold-400 font-semibold bg-white/10 ring-1 ring-gold-400/30'
      : 'px-3.5 py-1.5 rounded-full transition-all duration-200 text-white hover:text-gold-400 hover:bg-white/5';

  const mobileLinkClass = (href: string) =>
    isActive(href)
      ? 'flex items-center justify-between py-2.5 px-3 rounded-xl bg-gold-500/15 text-gold-400 font-bold border border-gold-500/30'
      : 'flex items-center justify-between py-2.5 px-3 rounded-xl text-stone-200 hover:bg-white/5';

  return (
    <header
      id="main-header"
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled ? 'bg-[#111518]/98 shadow-2xl' : 'bg-[#0e1113]/95 shadow-2xl'
      } backdrop-blur-md border-b border-white/10 py-2.5 sm:py-3`}
    >
      <div className="max-w-[1720px] mx-auto px-3 sm:px-8 lg:px-10 flex items-center justify-between lg:grid lg:grid-cols-[1fr_auto_1fr]">
        {/* COL 1 (LEFT): Pill Navigation */}
        <div className="hidden lg:flex items-center justify-start min-w-0">
          <nav className="bg-[#1c232b] border border-white/20 rounded-full px-2 py-1.5 shadow-lg shadow-black/40 ring-1 ring-white/10">
            <ul className="flex items-center space-x-1 text-[13px] font-medium tracking-wide">
              <li>
                <Link href="/" className={navLinkClass('/')}>
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className={navLinkClass('/about')}>
                  About
                </Link>
              </li>

              {/* Rooms Dropdown */}
              <li
                className={`relative group nav-dropdown-group ${
                  openDropdown === 'rooms' ? 'is-open' : ''
                }`}
              >
                <Link
                  href="/rooms"
                  onClick={(e) => {
                    if ('ontouchstart' in window && openDropdown !== 'rooms') {
                      e.preventDefault();
                      setOpenDropdown('rooms');
                    }
                  }}
                  className={`nav-dropdown-trigger px-3.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                    isActive('/rooms')
                      ? 'text-gold-400 font-semibold bg-white/10 ring-1 ring-gold-400/30'
                      : 'text-white hover:text-gold-400 hover:bg-white/5'
                  }`}
                >
                  <span>Rooms</span>
                  <i className="fa-solid fa-chevron-down text-[10px] text-gold-400/90 group-hover:rotate-180 group-[.is-open]:rotate-180 transition-transform duration-200" />
                </Link>
                <div className="absolute top-full left-0 pt-2 w-60 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:translate-y-0 group-[.is-open]:pointer-events-auto transition-all duration-200 z-50">
                  <div className="bg-[#1a2129] border border-white/20 rounded-xl p-1.5 shadow-2xl">
                    <Link
                      href="/rooms#superior-room"
                      className="block px-3.5 py-2 text-xs font-medium text-stone-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      Superior Mountain Room
                    </Link>
                    <Link
                      href="/rooms#apple-orchard-room"
                      className="block px-3.5 py-2 text-xs font-medium text-stone-200 hover:text-gold-400 hover:bg-white/10 rounded-lg transition-colors"
                    >
                      Apple Orchard View Premium
                    </Link>
                    <Link
                      href="/rooms#deluxe-room"
                      className="block px-3.5 py-2 text-xs font-medium text-stone-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      Deluxe Luxury Room
                    </Link>
                  </div>
                </div>
              </li>

              {/* Dining Dropdown */}
              <li
                className={`relative group nav-dropdown-group ${
                  openDropdown === 'dining' ? 'is-open' : ''
                }`}
              >
                <Link
                  href="/dining"
                  onClick={(e) => {
                    if ('ontouchstart' in window && openDropdown !== 'dining') {
                      e.preventDefault();
                      setOpenDropdown('dining');
                    }
                  }}
                  className={`nav-dropdown-trigger px-3.5 py-1.5 rounded-full transition-all duration-200 flex items-center gap-1.5 ${
                    isActive('/dining')
                      ? 'text-gold-400 font-semibold bg-white/10 ring-1 ring-gold-400/30'
                      : 'text-white hover:text-gold-400 hover:bg-white/5'
                  }`}
                >
                  <span>Dining</span>
                  <i className="fa-solid fa-chevron-down text-[10px] text-gold-400/90 group-hover:rotate-180 group-[.is-open]:rotate-180 transition-transform duration-200" />
                </Link>
                <div className="absolute top-full left-0 pt-2 w-52 opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto group-[.is-open]:opacity-100 group-[.is-open]:translate-y-0 group-[.is-open]:pointer-events-auto transition-all duration-200 z-50">
                  <div className="bg-[#1a2129] border border-white/20 rounded-xl p-1.5 shadow-2xl">
                    <Link
                      href="/dining"
                      className="block px-3.5 py-2 text-xs font-medium text-stone-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      Hill-View Restaurant
                    </Link>
                    <Link
                      href="/dining#gala-dinner"
                      className="block px-3.5 py-2 text-xs font-medium text-stone-200 hover:text-white hover:bg-white/10 rounded-lg transition-colors"
                    >
                      Night Gala Dinner
                    </Link>
                  </div>
                </div>
              </li>

              <li>
                <Link href="/gallery" className={navLinkClass('/gallery')}>
                  Gallery
                </Link>
              </li>
              <li>
                <Link href="/contact" className={navLinkClass('/contact')}>
                  Contact
                </Link>
              </li>
            </ul>
          </nav>
        </div>

        {/* COL 2 (CENTER): Logo */}
        <div className="flex items-center justify-start lg:justify-center text-left lg:text-center px-0 lg:px-4 shrink min-w-0">
          <Link href="/" className="inline-block group py-1">
            <div className="font-serif tracking-[0.2em] sm:tracking-[0.28em] text-lg sm:text-2xl font-normal text-white uppercase group-hover:text-gold-400 transition-colors whitespace-nowrap leading-none">
              {branding.brandName}
            </div>
            <div className="flex items-center justify-start lg:justify-center space-x-1 sm:space-x-1.5 text-[7.5px] sm:text-[9px] tracking-[0.25em] sm:tracking-[0.32em] uppercase text-gold-400 font-sans font-semibold mt-1 whitespace-nowrap">
              <span className="text-gold-500">•</span>
              <span className="text-stone-300">{branding.brandSub}</span>
              <span className="text-gold-500">•</span>
            </div>
          </Link>
        </div>

        {/* COL 3 (RIGHT): Phone, Book Now, Drawer & Mobile Toggle */}
        <div className="flex items-center justify-end space-x-2 sm:space-x-3 shrink-0">
          <a
            href={`tel:${branding.phoneRaw}`}
            className="hidden sm:flex items-center space-x-2 bg-[#1c232b] hover:bg-[#252e39] border border-white/20 rounded-full px-4 py-2 text-xs font-medium text-white hover:text-gold-400 transition-all shadow-md ring-1 ring-white/10"
          >
            <i className="fa-solid fa-phone text-gold-400 text-xs" />
            <span className="tracking-wide whitespace-nowrap">{branding.phoneDisplay}</span>
          </a>

          <button
            type="button"
            onClick={() => openBookingModal('Direct')}
            className="group inline-flex items-center justify-center space-x-1.5 sm:space-x-2 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-semibold text-[11px] sm:text-xs tracking-wider uppercase px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 transition-all duration-300 transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>Book now</span>
            <i className="fa-solid fa-arrow-up-right-from-square text-[9px] sm:text-[10px] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            id="slide-drawer-toggle"
            onClick={openSlideDrawer}
            className="hidden lg:flex items-center justify-center w-11 h-11 rounded-full bg-[#1c232b] hover:bg-gold-500/20 border border-white/20 hover:border-gold-400/60 text-stone-200 hover:text-gold-400 transition-all duration-300 shadow-lg ring-1 ring-white/10 shrink-0 focus:outline-none group cursor-pointer"
            aria-label="Open Navigation Drawer"
            title="Menu & Special Pages"
          >
            <div className="flex flex-col items-center justify-center gap-1.5 w-5">
              <span className="block w-5 h-0.5 bg-current rounded-full transition-all duration-300 group-hover:w-3.5" />
              <span className="block w-3.5 h-0.5 bg-current rounded-full transition-all duration-300 group-hover:w-5" />
              <span className="block w-5 h-0.5 bg-current rounded-full transition-all duration-300 group-hover:w-4" />
            </div>
          </button>

          <button
            type="button"
            id="mobile-menu-btn"
            onClick={toggleMobileMenu}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl bg-stone-800/90 hover:bg-stone-700 text-stone-200 hover:text-white border border-white/15 focus:outline-none shrink-0 cursor-pointer"
            aria-label="Toggle Mobile Menu"
          >
            <i
              id="mobile-menu-icon"
              className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-sm`}
            />
          </button>
        </div>
      </div>

      {/* MOBILE NAVIGATION */}
      <div
        id="mobile-menu"
        className={`${
          mobileMenuOpen ? 'block' : 'hidden'
        } lg:hidden bg-[#0d1013] border-b border-white/15 px-5 py-5 max-h-[80vh] overflow-y-auto shadow-2xl`}
      >
        <ul className="space-y-1.5 text-sm font-medium">
          <li>
            <Link href="/" className={mobileLinkClass('/')}>
              <span>Home</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
          <li>
            <Link href="/about" className={mobileLinkClass('/about')}>
              <span>About Dale View</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
          <li>
            <Link href="/rooms" className={mobileLinkClass('/rooms')}>
              <span>Rooms &amp; Suites (32 Rooms)</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
          <li>
            <Link href="/dining" className={mobileLinkClass('/dining')}>
              <span>Hill-View Dining &amp; Gala (24/7)</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
          <li>
            <Link href="/gallery" className={mobileLinkClass('/gallery')}>
              <span>Resort Photo Gallery</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>

          <li className="pt-2 pb-1">
            <span className="block px-3 text-[10px] uppercase tracking-widest text-gold-400 font-bold">
              Special Stays &amp; Events
            </span>
          </li>
          <li className="pl-2 space-y-1 border-l-2 border-gold-500/30 ml-3">
            <Link
              href="/destination-wedding-manali"
              className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg text-xs text-stone-300 hover:text-gold-400 hover:bg-white/5 transition-colors"
            >
              <i className="fa-solid fa-champagne-glasses text-gold-400 text-xs w-4" />
              <span>Destination Wedding in Manali</span>
            </Link>
            <Link
              href="/corporate-booking"
              className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg text-xs text-stone-300 hover:text-gold-400 hover:bg-white/5 transition-colors"
            >
              <i className="fa-solid fa-briefcase text-gold-400 text-xs w-4" />
              <span>Corporate Retreats &amp; Offsites</span>
            </Link>
            <Link
              href="/college-booking"
              className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg text-xs text-stone-300 hover:text-gold-400 hover:bg-white/5 transition-colors"
            >
              <i className="fa-solid fa-graduation-cap text-gold-400 text-xs w-4" />
              <span>College Group Booking</span>
            </Link>
            <Link
              href="/special-day-booking"
              className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg text-xs text-stone-300 hover:text-gold-400 hover:bg-white/5 transition-colors"
            >
              <i className="fa-solid fa-cake-candles text-gold-400 text-xs w-4" />
              <span>Special Day Celebrations</span>
            </Link>
            <Link
              href="/b2b-groups"
              className="flex items-center gap-2.5 py-1.5 px-3 rounded-lg text-xs text-stone-300 hover:text-gold-400 hover:bg-white/5 transition-colors"
            >
              <i className="fa-solid fa-handshake text-gold-400 text-xs w-4" />
              <span>B2B &amp; Travel Agents Desk</span>
            </Link>
          </li>

          <li className="pt-2">
            <Link href="/blog" className={mobileLinkClass('/blog')}>
              <span>Travel Stories &amp; Blog</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
          {customNavPages.map((cp) => (
            <li key={cp.slug}>
              <Link href={`/${cp.slug}`} className={mobileLinkClass(`/${cp.slug}`)}>
                <span>{cp.navLabel}</span>
                <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
              </Link>
            </li>
          ))}
          <li>
            <Link href="/contact" className={mobileLinkClass('/contact')}>
              <span>Location &amp; Contact Desk</span>
              <i className="fa-solid fa-chevron-right text-[10px] opacity-40" />
            </Link>
          </li>
        </ul>

        <div className="mt-4 pt-4 border-t border-white/10 space-y-2.5">
          <div className="grid grid-cols-2 gap-2">
            <a
              href={`tel:${branding.phoneRaw}`}
              className="py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 text-white text-xs font-semibold flex items-center justify-center gap-2 border border-white/10"
            >
              <i className="fa-solid fa-phone text-gold-400 text-xs" />
              <span>Call Hotel</span>
            </a>
            <a
              href={`https://wa.me/${branding.whatsappNumber}?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20enquire%20about%20booking`}
              target="_blank"
              rel="noopener noreferrer"
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-md"
            >
              <i className="fa-brands fa-whatsapp text-sm" />
              <span>WhatsApp</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => {
              closeMobileMenu();
              openBookingModal('Mobile Menu');
            }}
            className="w-full py-3 rounded-xl bg-gradient-to-r from-gold-500 to-gold-600 text-stone-950 text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-2 shadow-md cursor-pointer"
          >
            <i className="fa-regular fa-calendar-check text-xs" />
            <span>Check Rates &amp; Book</span>
          </button>
        </div>
      </div>
    </header>
  );
}
