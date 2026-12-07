'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';

export function BlogPageView() {
  const {
    openBookingModal,
    openVideoModal,
    openLightbox,
    triggerQuickBooking,
    scrollRoomsCarousel,
    toggleInlineVideo,
    toggleReelAudio,
    handleReservationSubmit,
  } = useSite();

  return (
    <>

<div className="relative py-24 lg:py-32 bg-[#111518] overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-55">
        <img src="/assets/images/gallery_apple_orchard.jpg" alt="Hotel Dale View Blog & Guides" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Stories & Himalayan Insights </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            Resort Blog & Travel Guides
        </h1>
        <p className="max-w-2xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Insights on Himalayan seasons, apple orchard life, local dining traditions, and planning dream weddings in Manali.
        </p>
    </div>
</div>


<section className="py-24 bg-[#faf8f5]">
    <div className="max-w-7xl mx-auto px-6">
        
                <div className="text-center py-16">
            <i className="fa-regular fa-newspaper text-gold-500 text-4xl mb-3"></i>
            <h3 className="font-serif text-2xl text-stone-900">Articles Coming Soon</h3>
            <p className="text-stone-500 text-xs mt-1">Our editorial desk is crafting fresh mountain guides for you.</p>
        </div>
        
    </div>
</section>
    </>
  );
}
