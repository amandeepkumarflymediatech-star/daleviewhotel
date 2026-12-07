'use client';

import React, {  } from 'react';
import Link from 'next/link';
import { getDefaultDates, useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function RoomsPageView() {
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
  const { today, tomorrow } = getDefaultDates();

  return (
    <>

<div className="relative py-24 lg:py-32 bg-[#111518] overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-55">
        <img src="/assets/images/banner_rooms.jpg" alt="Rooms at Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            32 Keys Across 3 Categories </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            Escape to the mountains: hand-picked rooms in Manali
        </h1>
        <p className="max-w-3xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Manali is the adored hill station for various reasons, enfolded in the Kullu Valley, it offers whispering pine forests, dramatic snow-capped peaks and the rush of the Beas River below your window. If you are planning a solo trip, a couple's trip, or a family holiday trip, finding the right hotel room booking in Manali can completely change the overall experience.
        </p>
    </div>
</div>



<div className="relative z-30 max-w-6xl mx-auto px-4 -mt-10 sm:-mt-16" data-aos="fade-up" data-aos-duration="800">
    <div className="bg-white rounded-2xl sm:rounded-full p-4 sm:p-3.5 sm:px-8 shadow-[0_20px_50px_rgba(0,0,0,0.12)] border border-stone-200 overflow-hidden">
        <form id="quick-check-form" onSubmit={(e) => { e.preventDefault(); triggerQuickBooking(e.currentTarget); }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-4 items-center">
            
            
            <div className="flex flex-col px-3 py-1 sm:border-r border-stone-200">
                <span className="text-xs uppercase tracking-wider text-[#8f6838] font-sans font-bold mb-1 flex items-center gap-1.5">
                    <i className="fa-regular fa-calendar-days text-xs"></i> Check In
                </span>
                <input type="date" id="bar-checkin" required className="bg-transparent text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer font-sans" defaultValue={today} min={today} />
            </div>

            
            <div className="flex flex-col px-3 py-1 sm:border-r border-stone-200">
                <span className="text-xs uppercase tracking-wider text-[#8f6838] font-sans font-bold mb-1 flex items-center gap-1.5">
                    <i className="fa-regular fa-calendar-check text-xs"></i> Check Out
                </span>
                <input type="date" id="bar-checkout" required className="bg-transparent text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer font-sans" defaultValue={tomorrow} min={tomorrow} />
            </div>

            
            <div className="flex flex-col px-3 py-1 sm:border-r border-stone-200">
                <span className="text-xs uppercase tracking-wider text-[#8f6838] font-sans font-bold mb-1 flex items-center gap-1.5">
                    <i className="fa-solid fa-bed text-xs"></i> Room Type
                </span>
                <select id="bar-room" className="bg-transparent text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer font-sans">
                    <option value="Superior Mountain Room">Superior Mountain Room (18 Rooms)</option>
                    <option value="Apple Orchard View Premium">Apple Orchard View (12 Rooms)</option>
                    <option value="Deluxe Luxury Room">Deluxe Luxury Room (2 Keys)</option>
                    <option value="Full Group / Series Booking">Group / Corporate (Up to 96 Pax)</option>
                </select>
            </div>

            
            <div className="flex flex-col px-3 py-1 lg:border-r border-stone-200">
                <span className="text-xs uppercase tracking-wider text-[#8f6838] font-sans font-bold mb-1 flex items-center gap-1.5">
                    <i className="fa-solid fa-user-group text-xs"></i> Guests
                </span>
                <select id="bar-guests" className="bg-transparent text-sm font-semibold text-stone-900 focus:outline-none cursor-pointer font-sans" defaultValue="2 Adults">
                    <option value="1 Adult">1 Adult</option>
                    <option value="2 Adults">2 Adults (1 Room)</option>
                    <option value="3 Adults">3 Adults (Triple Sharing)</option>
                    <option value="Family (2 Adults + Kids)">Family (2 Adults + Kids)</option>
                    <option value="Group / Corporate (10+ Pax)">Group (10+ Pax)</option>
                </select>
            </div>

            
            <div className="w-full sm:col-span-2 lg:col-span-1">
                <button type="submit" className="w-full py-3.5 px-4 rounded-xl sm:rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider shadow-lg shadow-gold-500/25 hover:shadow-gold-500/40 transition-all duration-300 flex items-center justify-center gap-2 transform active:scale-95">
                    <span>Ask Price & Book</span>
                    <i className="fa-solid fa-arrow-right text-[11px]"></i>
                </button>
            </div>

        </form>
    </div>
</div>


<section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
    <div className="max-w-5xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Mountain Vistas & Balconies </span>
        <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
            Your gateway to unforgettable memories
        </h2>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-5"></div>
        <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans max-w-4xl mx-auto">
            The first morning, when you step onto the room balcony and see the Himalayan mountains covered in golden light, is not just a moment for photographs; it is the unforgettable experience that brings you back to Manali year after year. But to get that experience, the choice of Manali room booking matters a lot. Not every hotel delivers all the facilities and promises, but we are the one offering all the promised rooms within your budget, with a beautiful view of the Himalayan hills. Booking a room in our hotel gives direct access to the adventure zone. You can also ask for a specific room type, including a superior mountain room, an apple orchard view room and a deluxe luxury room in Manali, according to your budget.
        </p>
    </div>
</section>


<section className="py-20 sm:py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-16">

        
        <div className="text-center max-w-3xl mx-auto mb-10" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Designed For Comfort </span>
            <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal mt-2 leading-tight">
                Spaces designed for your comfort
            </h3>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-xs sm:text-sm font-sans leading-relaxed mb-4">
                As a traveller, you are free to ask questions about the types of rooms available. Knowing the room category is important to book the best room in Manali so that you can enjoy the beautiful experience within your budget.
            </p>
            <h4 className="font-serif text-xl sm:text-2xl uppercase text-[#8f6838] font-normal">
                Compare the spaces
            </h4>
            <p className="text-stone-600 text-xs sm:text-sm font-sans mt-2">
                You can compare the spaces that we offer according to your requirements and budget.
            </p>
        </div>

        
        <div id="superior-room" className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover-lift grid grid-cols-1 lg:grid-cols-12 gap-0" data-aos="fade-up">
            <div className="lg:col-span-7 zoom-img-container aspect-[16/10] lg:aspect-auto h-full min-h-[340px] relative">
                <img src="/assets/images/real/hotel_client_10.jpg" alt="Superior Rooms in Manali Dale View" className="w-full h-full object-cover" />
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-md rounded-full px-4 py-1.5 text-xs font-sans font-bold text-stone-900 shadow-sm">
                    Primary Category • 18 Rooms
                </div>
                <button onClick={() => { openVideoModal('/assets/videos/hotel_video_2.mp4') }} className="absolute bottom-6 right-6 bg-black/75 hover:bg-gold-500 text-white rounded-full px-4 py-2 text-xs font-semibold flex items-center gap-2 backdrop-blur-md transition-colors shadow-lg">
                    <i className="fa-solid fa-play text-xs text-gold-400"></i>
                    <span>Watch Room Video Tour</span>
                </button>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between text-xs text-gold-600 font-sans font-bold uppercase tracking-wider mb-2">
                        <span>Group & FIT Choice</span>
                        <span className="text-stone-500 flex items-center gap-1.5 font-semibold"><i className="fa-solid fa-expand text-xs"></i> 330 Sq. Ft.</span>
                    </div>
                    <h3 className="font-serif text-3xl text-stone-900 font-normal">Superior Rooms in Manali</h3>
                    <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                        The first category we offer is superior rooms in Manali, basically designed for students, travel agents, and corporate group bookings. The features offered in this category include 1 king-size bed, electric kettle, small TV, steam iron, small refrigerator, free Wi-Fi, and suitable for up to 3 adults. This category is recommended for corporate offsite teams, tour groups and extended stays.
                    </p>

                    <div className="mt-6 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans">Recommended For:</h4>
                        <p className="text-xs sm:text-sm text-stone-600 font-sans">Corporate offsite teams, tour groups and extended stays.</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-stone-100">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans mb-3">Features Offered In This Category:</h4>
                        <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone-700 font-sans">
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bed text-gold-500 text-xs"></i> 1 king-size bed</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-mug-hot text-gold-500 text-xs"></i> Electric kettle</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-tv text-gold-500 text-xs"></i> Small TV</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-shirt text-gold-500 text-xs"></i> Steam iron</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-snowflake text-gold-500 text-xs"></i> Small refrigerator</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-wifi text-gold-500 text-xs"></i> Free Wi-Fi</span>
                            <span className="flex items-center gap-2 col-span-2"><i className="fa-solid fa-users text-gold-500 text-xs"></i> Suitable for up to 3 adults</span>
                        </div>
                    </div>
                </div>

                
                <div className="mt-6 pt-5 border-t border-stone-100">
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[11px] uppercase tracking-wider text-stone-500 font-sans font-bold">Tariff by Meal Plan</span>
                        <span className="text-[10px] text-stone-400 font-sans">Taxes Extra • Per Night (2 Pax)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center font-sans mb-3.5">
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">EP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹5,000</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room Only</span>
                        </div>
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">CP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹5,500</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room + Breakfast</span>
                        </div>
                        <div className="bg-gold-500/10 border border-gold-400/50 rounded-xl p-2.5 shadow-sm">
                            <span className="block text-[10px] uppercase tracking-wider text-gold-700 font-bold">MAP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-950 mt-0.5">₹6,100</span>
                            <span className="block text-[9px] text-gold-700 font-medium mt-0.5">Breakfast + Dinner</span>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <div className="text-[11px] text-stone-600 font-sans leading-tight">
                            <div><span className="font-semibold text-stone-800">3N/4D Package:</span> ₹18,300 (MAP Plan)</div>
                            <div className="text-[10px] text-stone-500 mt-0.5">Extra Child (6-12 Yrs): ₹800 (EP) • ₹1,200 (CP) • ₹1,800 (MAP)</div>
                        </div>
                        <button onClick={() => { openBookingModal('Superior Mountain Room') }} className="shrink-0 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full transition-all shadow-md">
                            Book Superior
                        </button>
                    </div>
                </div>
            </div>
        </div>

        
        <div id="apple-orchard-room" className="bg-white border-2 border-gold-400/60 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.08)] hover-lift grid grid-cols-1 lg:grid-cols-12 gap-0 relative" data-aos="fade-up">
            <div className="lg:col-span-7 zoom-img-container aspect-[16/10] lg:aspect-auto h-full min-h-[340px] relative">
                <img src="/assets/images/real/hotel_client_11.jpg" alt="Apple Orchard View Rooms in Manali" className="w-full h-full object-cover" />
                <div className="absolute top-6 left-6 bg-gradient-to-r from-gold-500 to-gold-600 text-white font-bold rounded-full px-4 py-1.5 text-xs font-sans uppercase tracking-wider shadow-md">
                    Signature View • 12 Rooms
                </div>
                <button onClick={() => { openVideoModal('/assets/videos/hotel_video_2.mp4') }} className="absolute bottom-6 right-6 bg-black/75 hover:bg-gold-500 text-white rounded-full px-4 py-2 text-xs font-semibold flex items-center gap-2 backdrop-blur-md transition-colors shadow-lg">
                    <i className="fa-solid fa-play text-xs text-gold-400"></i>
                    <span>Watch View Video</span>
                </button>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between text-xs text-gold-600 font-sans font-bold uppercase tracking-wider mb-2">
                        <span>Apple Orchard & Mountain Panoramas</span>
                        <span className="text-stone-500 flex items-center gap-1.5 font-semibold"><i className="fa-solid fa-expand text-xs"></i> 330 Sq. Ft.</span>
                    </div>
                    <h3 className="font-serif text-3xl text-stone-900 font-normal">Apple Orchard View Rooms in Manali</h3>
                    <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                        The next category that we offer is apple orchard view rooms in Manali with spacious interiors, private views overlooking Manali’s apple orchards and a scenic mountain window frame. The features delivered in this room category include a king-size bed, apple orchard view, free high-speed Wi-Fi, a coffee or tea station, a small TV, a luxury private bath, a mountain and cliff view and 24-hour dining. This room category is recommended for honeymooners, couples, senior corporate delegates and nature lovers.
                    </p>

                    <div className="mt-6 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans">Recommended For:</h4>
                        <p className="text-xs sm:text-sm text-stone-600 font-sans">Honeymooners, couples, senior corporate delegates and nature lovers.</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-stone-100">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans mb-3">Features Delivered In This Category:</h4>
                        <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone-700 font-sans">
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bed text-gold-500 text-xs"></i> A king-size bed</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-tree text-gold-500 text-xs"></i> Apple orchard view</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-wifi text-gold-500 text-xs"></i> Free high-speed Wi-Fi</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-mug-hot text-gold-500 text-xs"></i> Coffee or tea station</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-tv text-gold-500 text-xs"></i> A small TV</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bath text-gold-500 text-xs"></i> Luxury private bath</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-mountain-sun text-gold-500 text-xs"></i> Mountain & cliff view</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bell-concierge text-gold-500 text-xs"></i> 24-hour dining</span>
                        </div>
                    </div>
                </div>

                
                <div className="mt-6 pt-5 border-t border-stone-100">
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[11px] uppercase tracking-wider text-stone-500 font-sans font-bold">Tariff by Meal Plan</span>
                        <span className="text-[10px] text-stone-400 font-sans">Taxes Extra • Per Night (2 Pax)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center font-sans mb-3.5">
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">EP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹3,500</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room Only</span>
                        </div>
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">CP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹4,000</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room + Breakfast</span>
                        </div>
                        <div className="bg-gold-500/10 border border-gold-400/50 rounded-xl p-2.5 shadow-sm">
                            <span className="block text-[10px] uppercase tracking-wider text-gold-700 font-bold">MAP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-950 mt-0.5">₹4,600</span>
                            <span className="block text-[9px] text-gold-700 font-medium mt-0.5">Breakfast + Dinner</span>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <div className="text-[11px] text-stone-600 font-sans leading-tight">
                            <div><span className="font-semibold text-stone-800">3N/4D Package:</span> ₹13,800 (MAP Plan)</div>
                            <div className="text-[10px] text-stone-500 mt-0.5">Extra Child (6-12 Yrs): ₹800 (EP) • ₹1,200 (CP) • ₹1,800 (MAP)</div>
                        </div>
                        <button onClick={() => { openBookingModal('Apple Orchard View Premium') }} className="shrink-0 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full shadow-md transition-all">
                            Book Premium
                        </button>
                    </div>
                </div>
            </div>
        </div>

        
        <div id="deluxe-room" className="bg-white border border-stone-200/80 rounded-3xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.06)] hover-lift grid grid-cols-1 lg:grid-cols-12 gap-0" data-aos="fade-up">
            <div className="lg:col-span-7 zoom-img-container aspect-[16/10] lg:aspect-auto h-full min-h-[340px] relative">
                <img src="/assets/images/real/hotel_client_13.jpg" alt="Deluxe Luxury Rooms in Manali" className="w-full h-full object-cover" />
                <div className="absolute top-6 left-6 bg-amber-50 text-amber-800 border border-amber-300 rounded-full px-4 py-1.5 text-xs font-sans font-bold shadow-sm">
                    Exclusive • Only 2 Rooms Available
                </div>
                <button onClick={() => { openVideoModal('/assets/videos/hotel_video_2.mp4') }} className="absolute bottom-6 right-6 bg-black/75 hover:bg-gold-500 text-white rounded-full px-4 py-2 text-xs font-semibold flex items-center gap-2 backdrop-blur-md transition-colors shadow-lg">
                    <i className="fa-solid fa-play text-xs text-gold-400"></i>
                    <span>Watch Suite Video</span>
                </button>
            </div>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-between">
                <div>
                    <div className="flex items-center justify-between text-xs text-gold-600 font-sans font-bold uppercase tracking-wider mb-2">
                        <span>VIP & Honeymoon Suites</span>
                        <span className="text-stone-500 flex items-center gap-1.5 font-semibold"><i className="fa-solid fa-expand text-xs"></i> 330 Sq. Ft.</span>
                    </div>
                    <h3 className="font-serif text-3xl text-stone-900 font-normal">Deluxe Rooms Category</h3>
                    <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                        Deluxe rooms category offers elegant furnishing, a spacious interior, warm wooden craftsmanship and an exclusive stay experience. The facilities and amenities provided in this category include honeymoon amenities, VIP furnishing, smart TV, free high-speed Wi-Fi, deluxe ensuite bath, lounge seating, stocked mini bar and priority host service. This category is recommended for tour managers, group leaders, VIP travellers, senior corporate guests, honeymoon celebrations and complimentary upgrades.
                    </p>

                    <div className="mt-6 space-y-2">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans">Recommended For:</h4>
                        <p className="text-xs sm:text-sm text-stone-600 font-sans">Tour managers, group leaders, VIP travellers, senior corporate guests, honeymoon celebrations and complimentary upgrades.</p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-stone-100">
                        <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans mb-3">Facilities and Amenities Provided:</h4>
                        <div className="grid grid-cols-2 gap-2.5 text-xs sm:text-sm text-stone-700 font-sans">
                            <span className="flex items-center gap-2"><i className="fa-solid fa-heart text-gold-500 text-xs"></i> Honeymoon amenities</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-crown text-gold-500 text-xs"></i> VIP furnishing</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-tv text-gold-500 text-xs"></i> Smart TV</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-wifi text-gold-500 text-xs"></i> Free high-speed Wi-Fi</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bath text-gold-500 text-xs"></i> Deluxe ensuite bath</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-couch text-gold-500 text-xs"></i> Lounge seating</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-snowflake text-gold-500 text-xs"></i> Stocked mini bar</span>
                            <span className="flex items-center gap-2"><i className="fa-solid fa-bell-concierge text-gold-500 text-xs"></i> Priority host service</span>
                        </div>
                    </div>
                </div>

                
                <div className="mt-6 pt-5 border-t border-stone-100">
                    <div className="flex items-center justify-between mb-2.5">
                        <span className="text-[11px] uppercase tracking-wider text-stone-500 font-sans font-bold">Tariff by Meal Plan</span>
                        <span className="text-[10px] text-stone-400 font-sans">Taxes Extra • Per Night (2 Pax)</span>
                    </div>
                    <div className="grid grid-cols-3 gap-2 text-center font-sans mb-3.5">
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">EP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹3,200</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room Only</span>
                        </div>
                        <div className="bg-[#faf8f5] border border-stone-200/80 rounded-xl p-2.5 hover:border-gold-400 transition-colors">
                            <span className="block text-[10px] uppercase tracking-wider text-stone-500 font-bold">CP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-900 mt-0.5">₹3,700</span>
                            <span className="block text-[9px] text-stone-500 mt-0.5">Room + Breakfast</span>
                        </div>
                        <div className="bg-gold-500/10 border border-gold-400/50 rounded-xl p-2.5 shadow-sm">
                            <span className="block text-[10px] uppercase tracking-wider text-gold-700 font-bold">MAP</span>
                            <span className="block text-sm sm:text-base font-bold text-stone-950 mt-0.5">₹4,200</span>
                            <span className="block text-[9px] text-gold-700 font-medium mt-0.5">Breakfast + Dinner</span>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                        <div className="text-[11px] text-stone-600 font-sans leading-tight">
                            <div><span className="font-semibold text-stone-800">3N/4D Package:</span> ₹12,000 (MAP Plan)</div>
                            <div className="text-[10px] text-stone-500 mt-0.5">Extra Child (6-12 Yrs): ₹800 (EP) • ₹1,200 (CP) • ₹1,800 (MAP)</div>
                        </div>
                        <button onClick={() => { openBookingModal('Deluxe Room') }} className="shrink-0 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs tracking-wider uppercase px-5 py-2.5 rounded-full transition-all shadow-md">
                            Book Deluxe
                        </button>
                    </div>
                </div>
            </div>
        </div>

        
        <div className="mt-16 space-y-12">

            
            <div className="bg-gradient-to-br from-[#12161b] via-[#161c22] to-[#12161b] text-white border border-gold-500/30 rounded-3xl p-8 sm:p-12 shadow-2xl relative overflow-hidden" data-aos="fade-up">
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-white/10">
                    <div>
                        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold block mb-1">Himalayan Holiday Special</span>
                        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal">03 Nights & 04 Days Complete Holiday Package</h3>
                        <p className="text-stone-300 text-xs sm:text-sm mt-2 font-sans max-w-2xl leading-relaxed">
                            A curated mountain getaway featuring scenic balcony accommodation, daily breakfast, and dinner prepared fresh by our culinary team.
                        </p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                        <button onClick={() => { openBookingModal('03 Nights & 04 Days Package') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-stone-950 font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-full transition-all shadow-lg shadow-gold-500/20">
                            Book 3N/4D Package
                        </button>
                    </div>
                </div>

                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8">
                    
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-gold-400/50 transition-all flex flex-col justify-between">
                        <div>
                            <span className="text-gold-400 text-[11px] font-sans font-bold uppercase tracking-wider block">Exclusive 2 Keys</span>
                            <h4 className="font-serif text-xl text-white mt-1">Deluxe Room with Balcony</h4>
                            <p className="text-stone-400 text-xs mt-1 font-sans">Spacious suite with valley views</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10">
                            <div className="flex items-baseline justify-between">
                                <div>
                                    <span className="text-2xl sm:text-3xl font-bold text-white font-sans">₹12,000</span>
                                    <span className="text-[10px] text-stone-400 font-sans block">3 Nights / 4 Days (2 Pax)</span>
                                </div>
                                <span className="text-[10px] bg-white/10 text-stone-300 px-2.5 py-1 rounded-full font-mono">MAP Plan</span>
                            </div>
                            <div className="mt-2.5 pt-2 border-t border-white/5 text-[11px] text-gold-400 font-sans flex items-center gap-1.5 font-medium">
                                <i className="fa-solid fa-utensils text-[10px]"></i>
                                <span>Includes: Room + Daily Breakfast & Dinner</span>
                            </div>
                        </div>
                    </div>

                    
                    <div className="bg-gold-500/10 border-2 border-gold-400/60 rounded-2xl p-6 relative flex flex-col justify-between shadow-lg">
                        <div className="absolute -top-3 right-6 bg-gradient-to-r from-gold-500 to-gold-600 text-stone-950 text-[10px] font-bold font-sans uppercase tracking-wider px-3 py-1 rounded-full shadow-md">
                            Most Popular
                        </div>
                        <div>
                            <span className="text-gold-400 text-[11px] font-sans font-bold uppercase tracking-wider block">Apple Orchard View</span>
                            <h4 className="font-serif text-xl text-white mt-1">Premium Room with Balcony</h4>
                            <p className="text-stone-300 text-xs mt-1 font-sans">Private orchard & cliff panorama</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-gold-400/20">
                            <div className="flex items-baseline justify-between">
                                <div>
                                    <span className="text-2xl sm:text-3xl font-bold text-gold-400 font-sans">₹13,800</span>
                                    <span className="text-[10px] text-stone-300 font-sans block">3 Nights / 4 Days (2 Pax)</span>
                                </div>
                                <span className="text-[10px] bg-gold-500/20 text-gold-300 px-2.5 py-1 rounded-full font-mono">MAP Plan</span>
                            </div>
                            <div className="mt-2.5 pt-2 border-t border-gold-400/20 text-[11px] text-gold-300 font-sans flex items-center gap-1.5 font-medium">
                                <i className="fa-solid fa-utensils text-[10px]"></i>
                                <span>Includes: Room + Daily Breakfast & Dinner</span>
                            </div>
                        </div>
                    </div>

                    
                    <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:border-gold-400/50 transition-all flex flex-col justify-between">
                        <div>
                            <span className="text-gold-400 text-[11px] font-sans font-bold uppercase tracking-wider block">Spacious 330 Sq. Ft.</span>
                            <h4 className="font-serif text-xl text-white mt-1">Superior Room with Balcony</h4>
                            <p className="text-stone-400 text-xs mt-1 font-sans">Elevated Himalayan vantage</p>
                        </div>
                        <div className="mt-6 pt-4 border-t border-white/10">
                            <div className="flex items-baseline justify-between">
                                <div>
                                    <span className="text-2xl sm:text-3xl font-bold text-white font-sans">₹18,300</span>
                                    <span className="text-[10px] text-stone-400 font-sans block">3 Nights / 4 Days (2 Pax)</span>
                                </div>
                                <span className="text-[10px] bg-white/10 text-stone-300 px-2.5 py-1 rounded-full font-mono">MAP Plan</span>
                            </div>
                            <div className="mt-2.5 pt-2 border-t border-white/5 text-[11px] text-gold-400 font-sans flex items-center gap-1.5 font-medium">
                                <i className="fa-solid fa-utensils text-[10px]"></i>
                                <span>Includes: Room + Daily Breakfast & Dinner</span>
                            </div>
                        </div>
                    </div>
                </div>

                
                <div className="pt-6 border-t border-white/10">
                    <h4 className="text-xs uppercase tracking-wider font-bold text-gold-400 font-sans mb-4">
                        Everything Included in 03 Nights & 04 Days Package:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-xs text-stone-300 font-sans">
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-champagne-glasses text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Non-alcoholic welcome drinks on arrival</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-bed text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Accommodation in well-appointed balcony room</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-utensils text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Daily morning breakfast & dinner (MAP Plan)</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-bottle-water text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>2 Bottles of packaged drinking water daily</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-mug-hot text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>In-room tea & coffee maker station</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-cookie text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Fresh welcome cookies on arrival</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-child text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Child below 5 years complimentary on plan</span>
                        </div>
                        <div className="flex items-start gap-2.5">
                            <i className="fa-solid fa-calendar-plus text-gold-400 text-sm mt-0.5 shrink-0"></i>
                            <span>Extendable on pro-rata basis subject to availability</span>
                        </div>
                    </div>
                </div>
            </div>

            
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">

                
                <div className="lg:col-span-5 bg-[#fff8f8] border-2 border-rose-300/80 rounded-3xl p-8 shadow-sm relative overflow-hidden flex flex-col justify-between" data-aos="fade-right">
                    <div className="absolute -top-16 -right-16 w-48 h-48 bg-rose-200/40 rounded-full blur-2xl pointer-events-none"></div>
                    <div>
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-rose-600 font-sans text-xs uppercase tracking-wider font-bold">Romantic Celebration</span>
                            <span className="bg-rose-100 text-rose-800 text-xs font-bold px-3 py-1 rounded-full font-mono">₹3,500 Add-On</span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">Honeymoon Romantic Supplement</h3>
                        <p className="text-stone-600 text-xs sm:text-sm mt-2 font-sans leading-relaxed">
                            Make your mountain getaway unforgettable. Add this exclusive celebration bundle to any room or 3N/4D holiday package.
                        </p>

                        <div className="mt-6 space-y-3 font-sans text-xs sm:text-sm text-stone-700">
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-heart text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>Fresh red flower bed decoration once during stay</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-cake-candles text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>One romantic candlelight dinner with honeymoon cake</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-wine-bottle text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>One bottle of fresh Himalayan fruit / apple wine</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-mug-saucer text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>02 glasses of hot badam kesar milk every night</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-apple-whole text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>Fresh fruit basket and cookies on arrival day</span>
                            </div>
                            <div className="flex items-start gap-3">
                                <i className="fa-solid fa-leaf text-rose-500 text-sm mt-0.5 shrink-0"></i>
                                <span>Good night mints served every evening</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-rose-200">
                        <button onClick={() => { openBookingModal('Honeymoon Special Package') }} className="w-full bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-700 text-white font-sans font-bold text-xs uppercase tracking-wider py-3.5 rounded-full shadow-md transition-all text-center">
                            Add Honeymoon Package
                        </button>
                    </div>
                </div>

                
                <div className="lg:col-span-7 bg-white border border-stone-200/80 rounded-3xl p-8 shadow-sm flex flex-col justify-between" data-aos="fade-left">
                    <div>
                        <span className="text-gold-600 font-sans text-xs uppercase tracking-wider font-bold">Plan Details</span>
                        <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal mt-1">Understanding Our Meal Plans</h3>
                        <p className="text-stone-600 text-xs sm:text-sm mt-2 font-sans leading-relaxed">
                            Choose the plan that fits your itinerary. All meals are prepared freshly at our 24/7 hill-view restaurant overlooking the Himalayas.
                        </p>

                        <div className="mt-6 space-y-4">
                            
                            <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/70 flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-stone-900 text-white flex flex-col items-center justify-center shrink-0">
                                    <span className="text-xs font-bold font-sans">EP</span>
                                    <span className="text-[8px] uppercase tracking-wider opacity-70">Plan</span>
                                </div>
                                <div>
                                    <h4 className="font-sans font-bold text-sm text-stone-900">European Plan (Room Only)</h4>
                                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                                        Includes room accommodation only. Perfect for guests who like to explore local cafes in Old Manali, Mall Road, or Kasol during their day trips.
                                    </p>
                                </div>
                            </div>

                            
                            <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/70 flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-gold-600 text-white flex flex-col items-center justify-center shrink-0">
                                    <span className="text-xs font-bold font-sans">CP</span>
                                    <span className="text-[8px] uppercase tracking-wider opacity-90">Plan</span>
                                </div>
                                <div>
                                    <h4 className="font-sans font-bold text-sm text-stone-900">Continental Plan (Room + Breakfast)</h4>
                                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                                        Includes room stay and fresh hot buffet breakfast each morning. Ideal for travelers starting early for Rohtang Pass, Solang Valley, or Atal Tunnel.
                                    </p>
                                </div>
                            </div>

                            
                            <div className="bg-gold-50/70 p-4 rounded-2xl border border-gold-300 flex items-start gap-4">
                                <div className="w-12 h-12 rounded-xl bg-stone-900 text-gold-400 flex flex-col items-center justify-center shrink-0 border border-gold-400/40">
                                    <span className="text-xs font-bold font-sans">MAP</span>
                                    <span className="text-[8px] uppercase tracking-wider opacity-90">Plan</span>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h4 className="font-sans font-bold text-sm text-stone-900">Modified American Plan (Breakfast + Dinner)</h4>
                                        <span className="bg-gold-500 text-stone-950 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full font-sans">Recommended</span>
                                    </div>
                                    <p className="text-xs text-stone-600 mt-0.5 leading-relaxed">
                                        Includes room stay, breakfast, and evening multi-course dinner. Our most popular hassle-free choice—return from sightseeing to a warm mountain meal.
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    
                    <div className="mt-6 pt-4 border-t border-stone-200/80 flex flex-col sm:flex-row sm:items-center justify-between text-xs text-stone-500 gap-2 font-sans">
                        <span>GST extra as applicable under government norms</span>
                        <Link href="/b2b-groups" className="text-gold-600 hover:text-gold-700 font-semibold flex items-center gap-1" />
                            <span>Travel Agents: Special TAC @ 30% available</span>
                            <i className="fa-solid fa-arrow-right text-[10px]"></i>
                        
                    </div>
                </div>

            </div>

        </div>
    </div>
</section>


<section className="py-16 bg-[#181d22] text-white relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Direct Online Booking </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal uppercase mt-2">
            Secure our luxurious preferred room today!
        </h3>
        <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
        <p className="text-stone-300 text-xs sm:text-sm font-sans leading-relaxed max-w-2xl mx-auto mb-8">
            You can secure the room by simply requesting a quote on our official website and getting the room according to your preference and budget.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#room-enquiry-section" className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-lg transition-all flex items-center gap-2">
                <i className="fa-regular fa-paper-plane"></i>
                <span>Request Room Quote</span>
            </a>
            <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20secure%20a%20room" target="_blank" className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-lg transition-all flex items-center gap-2">
                <i className="fa-brands fa-whatsapp text-sm"></i>
                <span>Instant WhatsApp Booking</span>
            </a>
        </div>
    </div>
</section>


<section id="room-enquiry-section" className="py-20 bg-white border-t border-stone-200">
    <div className="max-w-5xl mx-auto px-6">
        <div className="bg-[#faf8f5] border border-stone-200/90 rounded-3xl p-6 sm:p-12 shadow-xl">
            
            <div className="text-center max-w-2xl mx-auto mb-10">
                <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                    Direct Reservations </span>
                <h3 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal mt-2">
                    Ask About Room Prices or Book Now
                </h3>
                <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
                <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed">
                    Have questions about seasonal tariffs, meal plans, or availability? Submit your request below for instant assistance from our reservation desk.
                </p>
            </div>

            <form action="/api/enquiry" method="POST" onSubmit={handleReservationSubmit} className="space-y-5">
                <input type="hidden" name="source" defaultValue="Rooms Page In-Page Form" />
                
                
                <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-2">Select Inquiry Type *</label>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                        <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white hover:border-gold-500 cursor-pointer text-xs font-semibold text-stone-800 transition-colors shadow-sm">
                            <input type="radio" name="enquiry_type" value="Ask for Tariff & Prices" defaultChecked className="text-gold-600 focus:ring-gold-500" />
                            <span>Ask Room Tariff / Prices</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white hover:border-gold-500 cursor-pointer text-xs font-semibold text-stone-800 transition-colors shadow-sm">
                            <input type="radio" name="enquiry_type" value="Book a Stay" className="text-gold-600 focus:ring-gold-500" />
                            <span>Book a Room</span>
                        </label>
                        <label className="flex items-center gap-2 p-3 rounded-xl border border-stone-200 bg-white hover:border-gold-500 cursor-pointer text-xs font-semibold text-stone-800 transition-colors shadow-sm">
                            <input type="radio" name="enquiry_type" value="Group / Corporate (Up to 96 Pax)" className="text-gold-600 focus:ring-gold-500" />
                            <span>Group / Corporate Series</span>
                        </label>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Your Full Name *</label>
                        <input type="text" name="name" required placeholder="e.g. Ankit Verma" className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp Number *</label>
                        <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans" />
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Preferred Room Category *</label>
                        <select name="room_type" className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans font-medium">
                            <option value="Superior Mountain Room">Superior Rooms in Manali (18 Rooms • 330 sq. ft.)</option>
                            <option value="Apple Orchard View Premium">Apple Orchard View Rooms in Manali (12 Rooms • 330 sq. ft.)</option>
                            <option value="Deluxe Luxury Room">Deluxe Rooms Category (Exclusive 2 Keys)</option>
                            <option value="Group / Corporate Booking">Group Booking (Up to 96 Pax)</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Select Meal Plan / Package</label>
                        <select name="meal_plan" className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans font-medium" defaultValue="CP (Room + Breakfast)">
                            <option value="EP (Room Only)">EP — Room Only</option>
                            <option value="CP (Room + Breakfast)">CP — Room + Breakfast</option>
                            <option value="MAP (Room + Breakfast + Dinner)">MAP — Room + Breakfast + Dinner</option>
                            <option value="03 Nights & 04 Days Package">03 Nights & 04 Days All-Inclusive Package</option>
                            <option value="Honeymoon Special Package">Honeymoon Romantic Package (@ ₹3,500 Add-on)</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check In Date *</label>
                        <input type="date" name="checkin" required className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check Out Date *</label>
                        <input type="date" name="checkout" required className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans" />
                    </div>
                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Number of Guests</label>
                        <select name="guests" className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans font-medium" defaultValue="2 Adults, 1 Room">
                            <option value="1 Adult, 1 Room">1 Adult, 1 Room</option>
                            <option value="2 Adults, 1 Room">2 Adults, 1 Room</option>
                            <option value="3 Adults, 1 Room (Triple)">3 Adults, 1 Room (Triple)</option>
                            <option value="4-6 Guests (2 Rooms)">4-6 Guests (2 Rooms)</option>
                            <option value="Group / Series (10+ Guests)">Group (10+ Guests)</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Special Requirements / Notes</label>
                    <textarea name="message" rows={2} placeholder="Mention meal plans (CP/MAP), extra bed, apple orchard balcony request, or transport assistance..." className="w-full bg-white border border-stone-300 rounded-xl px-4 py-3 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:outline-none transition-colors shadow-sm font-sans"></textarea>
                </div>

                <TurnstileWidget className="pt-1" />

                <div className="pt-2 flex flex-col sm:flex-row gap-4 items-center">
                    <button type="submit" className="w-full sm:flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-8 rounded-full shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2">
                        <i className="fa-regular fa-paper-plane"></i>
                        <span>Submit Booking / Price Inquiry</span>
                    </button>
                    <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20enquire%20about%20room%20prices%20and%20booking" target="_blank" className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-4 px-7 rounded-full shadow-lg transition-all flex items-center justify-center gap-2">
                        <i className="fa-brands fa-whatsapp text-sm"></i>
                        <span>WhatsApp Reservation Desk</span>
                    </a>
                </div>
                <div className="form-status text-center text-xs mt-2 hidden"></div>
            </form>

        </div>
    </div>
</section>


<section className="py-24 bg-[#faf8f5] relative border-t border-stone-200/80 overflow-hidden">
    <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Frequently Asked Questions </span>
            <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                FAQ’S
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
                Common questions about room reservations, cancellation policy, payments, and room facilities at Dale View Manali.
            </p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            
            
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>How can I reserve the room?</span>
                    <span className="w-8 h-8 rounded-full bg-[#faf8f5] border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Just by filling out the simple quotation on the website, including preferred dates and preferences, you can easily reserve your room.
                </div>
            </details>

            
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is it possible to cancel or modify the reservation online?</span>
                    <span className="w-8 h-8 rounded-full bg-[#faf8f5] border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, you can easily cancel or modify the reservation, but it is not a priority on the spot.
                </div>
            </details>

            
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What’s the cancellation policy of your hotel?</span>
                    <span className="w-8 h-8 rounded-full bg-[#faf8f5] border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Our cancellation policy depends on the rate plan, booking platform or the travel agent you used to make the reservation.
                </div>
            </details>

            
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is there a need for a credit card to secure the reservation?</span>
                    <span className="w-8 h-8 rounded-full bg-[#faf8f5] border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Not necessarily; other alternative payment methods can be accepted to secure the reservation.
                </div>
            </details>

            
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What facilities are included in the rooms?</span>
                    <span className="w-8 h-8 rounded-full bg-[#faf8f5] border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    The facilities that are included in the room are free high-speed Wi-Fi, TV, a small refrigerator and a coffee maker; the rest depends on the room category you choose.
                </div>
            </details>

        </div>

    </div>
</section>


    </>
  );
}
