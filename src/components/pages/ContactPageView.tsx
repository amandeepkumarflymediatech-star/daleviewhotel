'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function ContactPageView() {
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
        <img src="/assets/images/banner_contact.jpg" alt="Contact Dale View" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Hilltop Location & Reservations </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal">
            Contact & Directions
        </h1>
        <p className="max-w-2xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed">
            We are here to assist with room bookings, group series queries, B2B contracting, and customized mountain itineraries.
        </p>
    </div>
</div>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            
            <div className="lg:col-span-5 space-y-6" data-aos="fade-right">
                <div>
                    <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold">Get in Touch</span>
                    <h2 className="font-serif text-3xl text-stone-900 font-normal mt-2">
                        Reservations Desk
                    </h2>
                    <p className="text-stone-500 text-xs sm:text-sm mt-2">
                        For bookings, group enquiries, and corporate partnerships, contact our team directly.
                    </p>
                </div>

                
                <div className="space-y-4">
                    
                    <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 shrink-0">
                            <i className="fa-solid fa-location-dot"></i>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-800 font-sans">Property Address</h4>
                            <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                                07 Mile, Dale View Hotel By Carlton Suites,<br />
                                Kanyal Road P.O, Chhiyal Rd, Simsa Village,<br />
                                Manali, Nasogi, Himachal Pradesh – 175131
                            </p>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 shrink-0">
                            <i className="fa-solid fa-phone"></i>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-800 font-sans">Phone & Reservations</h4>
                            <div className="mt-1">
                                <a href="tel:+916284106536" className="text-sm font-bold text-stone-900 hover:text-gold-500 block transition-colors">+91 62841 06536</a>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 shrink-0">
                            <i className="fa-regular fa-envelope"></i>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-800 font-sans">Official Email</h4>
                            <a href="mailto:daleviewhotel@gmail.com" className="text-xs text-stone-600 hover:text-gold-500 block mt-1 transition-colors">daleviewhotel@gmail.com</a>
                        </div>
                    </div>

                    <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-start space-x-4">
                        <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 shrink-0">
                            <i className="fa-solid fa-clock"></i>
                        </div>
                        <div>
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-800 font-sans">Front Desk & Dining</h4>
                            <p className="text-xs text-stone-600 mt-1">Available 24 Hours / 7 Days a week</p>
                        </div>
                    </div>

                    
                    <div className="bg-white p-5 rounded-2xl border border-stone-200/80 shadow-sm flex items-center justify-between">
                        <div className="flex items-center space-x-3.5">
                            <div className="w-10 h-10 rounded-full bg-gold-50 flex items-center justify-center text-gold-500 shrink-0">
                                <i className="fa-solid fa-share-nodes"></i>
                            </div>
                            <div>
                                <h4 className="text-xs uppercase tracking-wider font-bold text-stone-800 font-sans">Social Channels</h4>
                                <p className="text-xs text-stone-500 mt-0.5">Follow Dale View on Social Media</p>
                            </div>
                        </div>
                        <div className="flex items-center space-x-2">
                            <a href="https://www.instagram.com/daleviewhotel" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-stone-100 hover:bg-gradient-to-tr hover:from-amber-500 hover:via-pink-500 hover:to-purple-600 hover:text-white text-stone-700 flex items-center justify-center transition-all shadow-sm" title="Follow us on Instagram">
                                <i className="fa-brands fa-instagram text-sm"></i>
                            </a>
                            <a href="https://www.facebook.com/profile.php?id=61596289169932" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-stone-100 hover:bg-[#1877F2] hover:text-white text-stone-700 flex items-center justify-center transition-all shadow-sm" title="Follow us on Facebook">
                                <i className="fa-brands fa-facebook-f text-sm"></i>
                            </a>
                            <a href="https://www.youtube.com/channel/UClibVbiXwsbS1fbMBzbx-VA" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-full bg-stone-100 hover:bg-[#FF0000] hover:text-white text-stone-700 flex items-center justify-center transition-all shadow-sm" title="Subscribe on YouTube">
                                <i className="fa-brands fa-youtube text-sm"></i>
                            </a>
                        </div>
                    </div>

                </div>

                <div className="pt-2">
                    <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20I%20have%20an%20enquiry%20regarding%20booking" target="_blank" className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-semibold text-xs tracking-wider uppercase py-3.5 px-6 rounded-xl shadow-md transition-all flex items-center justify-center gap-2">
                        <i className="fa-brands fa-whatsapp text-base"></i>
                        <span>Direct WhatsApp Chat</span>
                    </a>
                </div>
            </div>

            
            <div className="lg:col-span-7 bg-white border border-stone-200/90 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.06)]" data-aos="fade-left">
                <div className="mb-6">
                    <span className="text-gold-500 font-sans text-[10px] uppercase tracking-[0.2em] font-bold">Online Inquiry</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Send a Direct Message</h3>
                    <p className="text-stone-500 text-xs mt-1">Fill out the details below and we will contact you immediately.</p>
                </div>

                <form action="/api/enquiry" method="POST" onSubmit={handleReservationSubmit} className="space-y-4">
                    <input type="hidden" name="source" defaultValue="Contact Us Page Form" />

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Your Full Name *</label>
                            <input type="text" name="name" required placeholder="e.g. Ankit Verma" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Email Address</label>
                        <input type="email" name="email" placeholder="ankit@example.com" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check In</label>
                            <input type="date" name="checkin" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-sm text-stone-900 font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check Out</label>
                            <input type="date" name="checkout" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-sm text-stone-900 font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Room Preference</label>
                            <select name="room_type" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2.5 text-sm text-stone-900 font-sans font-medium">
                                <option value="Superior Mountain Room">Superior Mountain Room</option>
                                <option value="Apple Orchard View Premium">Apple Orchard View</option>
                                <option value="Deluxe Luxury Room">Deluxe Luxury Room</option>
                                <option value="Group Tour / Corporate">Group / Corporate</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Your Message or Query *</label>
                        <textarea name="message" rows={4} required placeholder="Tell us about your requirements, dates, number of guests, meal plans, or special setup requests..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-gold-500/25 transition-all">
                        Send Message to Reservations
                    </button>
                    <div id="modal-status" className="text-center text-xs mt-2 hidden"></div>
                </form>
            </div>

        </div>

        
        <div className="mt-16 rounded-3xl overflow-hidden border border-stone-200 shadow-xl h-[420px] relative" data-aos="fade-up">
            <iframe 
                src="https://maps.google.com/maps?q=Dale+View+Hotel+Manali+Kanyal+Road&t=&z=14&ie=UTF8&iwloc=&output=embed" 
                width="100%" 
                height="100%" 
                style={{ "border": "0" }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade">
            </iframe>
            <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-md border border-stone-200 px-4 py-2 rounded-xl text-xs text-stone-800 shadow-md">
                <i className="fa-solid fa-location-pin text-gold-500 mr-1.5"></i> Kanyal Road, Simsa Village, Manali
            </div>
        </div>

    </div>
</section>
    </>
  );
}
