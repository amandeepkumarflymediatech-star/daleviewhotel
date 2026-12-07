'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function B2bGroupsPageView() {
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
        <img src="/assets/images/banner_b2b.jpg" alt="Partner with Carlton Suites" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            B2B & Travel Trade Desk </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal">
            Partner with Carlton Suites
        </h1>
        <p className="max-w-2xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed">
            Let us create the right Manali package for your clients. High-margin B2B rates, transparent inventory, and end-to-end group hospitality.
        </p>
    </div>
</div>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-20">
        
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
                <div>
                    <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                        Seamless Collaborations </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal mt-2">
                        Who We Partner With
                    </h2>
                    <p className="text-stone-600 text-sm mt-3 leading-relaxed">
                        Whether you need a reliable 3-star property for seasonal series groups or a scenic venue for a 50-person corporate leadership retreat, Dale View is built for your business.
                    </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-plane-departure text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Travel Agents</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-bus text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Tour Operators</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-map-location text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">DMCs</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-briefcase text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Corporate Desks</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-calendar-check text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Event Planners</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-rings-wedding text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Wedding Hosts</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-graduation-cap text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Institutions</h4>
                    </div>
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-users text-gold-500 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-800 font-sans">Group Planners</h4>
                    </div>
                </div>

                <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-2xl">
                    <h4 className="text-gold-700 font-sans text-xs uppercase tracking-wider font-bold">Customised for You</h4>
                    <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                        Special B2B rates, group packages, meal plans, and night gala dinner arrangements can be customized according to travel dates, room requirements, and group size.
                    </p>
                </div>
            </div>

            
            <div className="lg:col-span-5 bg-white border border-stone-200/90 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)]" data-aos="fade-left">
                <div className="text-center mb-6">
                    <span className="text-gold-500 font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Instant Quote</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Request B2B Tariff</h3>
                    <p className="text-stone-500 text-xs mt-1">Direct connect with our contracting team</p>
                </div>

                <form action="/api/enquiry" method="POST" onSubmit={handleReservationSubmit} className="space-y-4">
                    <input type="hidden" name="source" defaultValue="B2B Partner Portal" />
                    <input type="hidden" name="room_type" defaultValue="B2B / Group Series Booking" />

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Agency / Company Name *</label>
                        <input type="text" name="name" required placeholder="e.g. Skyline Holidays Pvt Ltd" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Contact Person *</label>
                            <input type="text" name="contact_person" required placeholder="Name" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Work Email</label>
                        <input type="email" name="email" placeholder="agent@agency.com" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Travel Dates / Season</label>
                            <input type="date" name="checkin" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Estimated Pax / Rooms</label>
                            <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium">
                                <option value="Small Group (5-10 Rooms)">Small Group (5-10 Rooms)</option>
                                <option value="Mid Group (10-20 Rooms)">Mid Group (10-20 Rooms)</option>
                                <option value="Full Hotel Buyout (32 Rooms / 96 Pax)">Full Hotel Buyout (32 Rooms / 96 Pax)</option>
                                <option value="Full Season Series FIT Contract">Seasonal Series FIT Contract</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Requirements / Meal Plan</label>
                        <textarea name="message" rows={2} placeholder="CP / MAP plan, gala dinner, bus parking, driver meals..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-gold-500/25 transition-all">
                        Request Confidential B2B Rates
                    </button>
                    <div id="modal-status" className="text-center text-xs mt-2 hidden"></div>
                </form>
            </div>
        </div>

        
        <div className="bg-white border border-stone-200/90 p-8 sm:p-12 rounded-3xl shadow-lg" data-aos="fade-up">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div>
                    <span className="text-gold-500 font-sans text-[10px] uppercase tracking-widest font-bold">Direct Contracting</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">B2B & Group Contracting Desk</h3>
                    <p className="text-stone-500 text-xs mt-2">Available 24/7 for instant confirmation, customized packages, and group holding.</p>
                </div>
                <div className="flex items-center space-x-4 bg-[#fbfaf8] p-5 rounded-2xl border border-stone-200">
                    <div className="w-12 h-12 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 text-lg">
                        <i className="fa-solid fa-phone"></i>
                    </div>
                    <div>
                        <div className="text-xs uppercase tracking-wider text-stone-500 font-sans font-bold">Reservations & Contracting</div>
                        <a href="tel:+916284106536" className="text-sm font-bold text-stone-900 hover:text-gold-500 transition-colors block">+91 62841 06536</a>
                        <span className="text-[11px] text-stone-400">daleviewhotel@gmail.com</span>
                    </div>
                </div>
            </div>
        </div>

    </div>
</section>
    </>
  );
}
