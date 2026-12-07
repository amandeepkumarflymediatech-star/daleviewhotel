'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';

export function DiningPageView() {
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
        <img src="/assets/images/banner_dining.jpg" alt="Dining at Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Culinary Experiences </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            A great dining experience in Manali
        </h1>
        <p className="max-w-3xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            A better dining experience depends on more than the food. Hygienic preparation, fresh ingredients, attentive service and a welcoming atmosphere at Dale View Hotel contribute to a memorable and the best night gala dinner in Manali, as well as a hill-view restaurant dining experience.
        </p>
    </div>
</div>


<section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
    <div className="max-w-5xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Fresh Mountain Dining </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
            Artistry on a Platter
        </h2>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-5"></div>
        <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans max-w-4xl mx-auto">
            In a destination surrounded by nature's beauty, the mountains can make the dining more appealing. When choosing the best Jain food hotel in Manali, consider location, budget and dining requirements. Dining in Manali feels like more than enjoying a meal. The fresh mountain air, surrounding hills and peaceful atmosphere create a pleasant environment for a night gala dinner in Manali for visitors.
        </p>
    </div>
</section>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-20">

        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 rounded-3xl border border-stone-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover-lift" data-aos="fade-up">
            <div className="lg:col-span-6 zoom-img-container rounded-3xl border-4 border-stone-100 overflow-hidden shadow-lg aspect-[4/3] relative">
                <img src="/assets/images/real/hotel_client_15.jpg" alt="Hill-View Restaurant Dale View" className="w-full h-full object-cover" />
            </div>
            <div className="lg:col-span-6 space-y-6">
                <div>
                    <span className="text-gold-500 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                        Scenic Mountain Dining </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal mt-2 leading-tight">
                        Dine in clouds at an in-house hill-view restaurant
                    </h3>
                    <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                        In-house hill view restaurants in Manali give guests the opportunity to enjoy meals with the surrounding nature of the mountains.
                    </p>
                </div>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Travel agents can combine meals and the best accommodations into a cost-effective and convenient plan. With the dedicated team of our chefs, we deliver Indian taste, from Himalayan dishes and north indian curries to vegetarian and Jain food requests.
                </p>

                <div className="border-t border-stone-100 pt-6">
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-stone-900 font-sans mb-4">Dining Support Includes:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-700 font-sans">
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Breakfast and meal-plan packages</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Group dining arrangements (Up to 96 Pax)</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Meals for corporate and leisure groups</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Flexible menus for pre-booked groups</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> 24-hour food and room service</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Special meal arrangements on request</span>
                    </div>
                </div>

                <div className="pt-2 flex items-center gap-4">
                    <button onClick={() => { openBookingModal('Dining / Meal Plan') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase px-7 py-3 rounded-full transition-all shadow-md">
                        Inquire About Meal Plans
                    </button>
                </div>
            </div>
        </div>

        
        <div id="gala-dinner" className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center bg-white p-8 sm:p-12 rounded-3xl border border-stone-200/80 shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover-lift" data-aos="fade-up">
            <div className="lg:col-span-6 space-y-6 order-2 lg:order-1">
                <div>
                    <span className="text-gold-600 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                        Experiential Evenings </span>
                    <h3 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal mt-2 leading-tight">
                        Savor the moment: Dale View Hotel
                    </h3>
                    <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                        Flavours steeped in heritage, setting the stories and meals that remain cherished memories. At Dale View Hotel, every night gala dinner experience is a journey through time and place.
                    </p>
                </div>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Techniques honour tradition, ingredients tell their own tales, and each dish becomes an attraction. You can choose our hotel as the best gala dinner hotel and recommended for tour groups, corporate offsites and festive holiday packages.
                </p>

                <div className="bg-[#fbfaf8] p-4.5 rounded-2xl border border-stone-200/90">
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-[#8f6838] font-sans mb-1">Ideal For:</h4>
                    <p className="text-xs sm:text-sm text-stone-700 font-sans">Corporate offsites, tour groups, birthdays, anniversaries, family reunions, and festive holiday packages.</p>
                </div>

                <div className="border-t border-stone-100 pt-6">
                    <h4 className="text-xs sm:text-sm uppercase tracking-wider font-bold text-stone-900 font-sans mb-4">The Experience Can Include:</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-700 font-sans">
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Dedicated group dining setup</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Special gala dinner menu</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Custom celebration décor on request</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Cake arrangements for special moments</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Music & entertainment setups</span>
                        <span className="flex items-center gap-2"><i className="fa-solid fa-star text-gold-500 text-xs"></i> Custom packages based on group size</span>
                    </div>
                </div>

                <div className="p-3.5 bg-amber-50 border border-amber-200 rounded-xl text-amber-950 text-xs sm:text-sm font-sans">
                    <i className="fa-solid fa-circle-info mr-1 text-gold-600"></i> Gala dinner arrangements are subject to advance booking, weather conditions, and agreed package inclusions.
                </div>

                <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button onClick={() => { openBookingModal('Gala Dinner Setup') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-semibold text-xs tracking-wider uppercase px-7 py-3 rounded-full transition-all shadow-md">
                        Book a Gala Dinner
                    </button>
                    <button onClick={() => { openVideoModal('/assets/videos/hotel_video_3.mp4') }} className="bg-stone-900 hover:bg-gold-500 text-white font-sans font-semibold text-xs tracking-wider uppercase px-6 py-3 rounded-full transition-all shadow-sm flex items-center gap-2">
                        <i className="fa-solid fa-play text-gold-400 text-xs"></i>
                        <span>Watch Gala Video</span>
                    </button>
                </div>
            </div>

            <div className="lg:col-span-6 zoom-img-container rounded-3xl border-4 border-stone-100 overflow-hidden shadow-lg aspect-[4/3] order-1 lg:order-2 relative group">
                <img src="/assets/images/night_gala_luxury.jpg" alt="Night Gala Dinner Setup Dale View" className="w-full h-full object-cover" />
                <button onClick={() => { openVideoModal('/assets/videos/hotel_video_3.mp4') }} className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/20 transition-colors">
                    <div className="w-16 h-16 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-lg ml-1"></i>
                    </div>
                </button>
            </div>
        </div>

    </div>
</section>


<section className="py-24 bg-white relative border-t border-stone-200/80 overflow-hidden">
    <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Frequently Asked Questions </span>
            <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                FAQ’S
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
                Common questions about dining, walk-in guests, operational hours, cuisines, and gala dinners at Dale View Manali.
            </p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            
            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is a reservation required, or can you accommodate walk-in guests?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    We can accommodate walk-in guests, but reservations are recommended.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What are your current operational hours?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Our current operational hours are 24 hours a day, 7 days a week.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What makes the in-house hill view dining experience unique?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Our hotel combines the journey with views of the surrounding hills. If you are joining us for a gala dinner, then the open-air terrace ensures nature is always a part of your dining experience.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What type of cuisine is served by you during the gala dinner?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    During the gala dinner, we offer Indian, continental and special Himachali dishes.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Do you have both vegetarian and non-vegetarian options on the menu?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, we also have both vegetarian and non-vegetarian options on our menu.
                </div>
            </details>

        </div>

    </div>
</section>


<section className="py-16 bg-[#181d22] text-white relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Table & Gala Reservations </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal uppercase mt-2">
            Dining & Gala Reservations
        </h3>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
        <p className="text-stone-300 text-xs sm:text-sm font-sans leading-relaxed max-w-2xl mx-auto mb-8">
            For reservations, you can contact us using the number given on the official website, or you can send an email to the email address mentioned on our site.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="tel:+916284106536" className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-lg transition-all flex items-center gap-2">
                <i className="fa-solid fa-phone"></i>
                <span>Call +91 62841 06536</span>
            </a>
            <a href="mailto:daleviewhotel@gmail.com" className="bg-stone-800 hover:bg-stone-700 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-lg transition-all flex items-center gap-2 border border-stone-700">
                <i className="fa-regular fa-envelope"></i>
                <span>daleviewhotel@gmail.com</span>
            </a>
            <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20reserve%20a%20table%20or%20gala%20dinner" target="_blank" className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-7 rounded-full shadow-lg transition-all flex items-center gap-2">
                <i className="fa-brands fa-whatsapp text-sm"></i>
                <span>WhatsApp Us</span>
            </a>
        </div>
    </div>
</section>


    </>
  );
}
