'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { getDefaultDates, useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function HomePageView() {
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

  useEffect(() => {
    const videos = document.querySelectorAll<HTMLVideoElement>('.inline-reel-video, #about-sanctuary-video');
    if (!('IntersectionObserver' in window) || videos.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const vid = entry.target as HTMLVideoElement;
          const overlay = document.getElementById(vid.id.replace('video', 'overlay'));
          if (entry.isIntersecting) {
            vid.muted = true;
            vid.play().then(() => overlay?.classList.add('opacity-0', 'pointer-events-none')).catch(() => {});
          } else {
            vid.pause();
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px 50px 0px' }
    );
    videos.forEach((v) => {
      v.muted = true;
      observer.observe(v);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>

<section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    
    
    <div className="absolute inset-0 z-0">
        <video autoPlay muted loop playsInline preload="auto" poster="/assets/images/real/hotel_client_6.jpg" className="w-full h-full object-cover">
            <source src="/assets/videos/hotel_video_2.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#0d1013] via-black/30 to-black/40"></div>
        <div className="absolute inset-0 bg-radial-gradient from-transparent via-transparent to-black/40"></div>
    </div>

    
    <div className="relative z-10 max-w-6xl xl:max-w-7xl mx-auto px-4 sm:px-6 text-center pt-32 pb-20">
        
        
        <div className="inline-flex items-center gap-2 bg-black/50 backdrop-blur-md border border-white/20 rounded-full px-4 sm:px-5 py-2 text-white text-[11px] sm:text-xs font-condensed tracking-[0.15em] sm:tracking-[0.25em] uppercase mb-6 shadow-2xl max-w-full" data-aos="fade-down" data-aos-duration="800">
            <span className="truncate">3-Star Hilltop Boutique Hotel • Manali</span>
            </div>

                
        <h1 className="max-w-5xl xl:max-w-6xl mx-auto font-serif text-3xl sm:text-5xl lg:text-[56px] xl:text-6xl font-normal text-white tracking-tight uppercase leading-[1.16] mb-6 drop-shadow-lg" data-aos="fade-up" data-aos-duration="900" data-aos-delay="100">
            Woke Up To Snow Peak & Apple Orchard Vistas – <br className="hidden lg:inline" />
            <span className="text-[#f5deb3] italic font-serif">Your Luxury Living in Manali</span> Is Waiting For You!
        </h1>

        
        <p className="max-w-4xl xl:max-w-5xl mx-auto text-stone-100 text-sm sm:text-base lg:text-lg font-light leading-relaxed mb-10 drop-shadow" data-aos="fade-up" data-aos-duration="900" data-aos-delay="200">
            Your upscale way of living can be experienced at Dale View by Carlton Suites, seated on Kanyal Road above Simsa Village, with 32 spacious 330 sq. ft. suites, opening the windows to hill-view mornings on the apple-orchard balconies.
        </p>

        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12" data-aos="fade-up" data-aos-duration="900" data-aos-delay="300">
            <button onClick={() => { openBookingModal('Direct') }} className="w-full sm:w-auto inline-flex items-center justify-center space-x-2.5 bg-gradient-to-r from-gold-500 via-gold-400 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-semibold text-xs uppercase tracking-[0.18em] px-8 py-4 rounded-full shadow-2xl shadow-gold-500/30 transition-all transform hover:-translate-y-0.5">
                <span>Book Your Stay</span>
                <i className="fa-solid fa-arrow-up-right-from-square text-xs"></i>
            </button>

            
            <button onClick={() => { openVideoModal('/assets/videos/hotel_video_1.mp4') }} className="w-full sm:w-auto inline-flex items-center justify-center space-x-3 bg-white/15 hover:bg-white/25 backdrop-blur-md border border-white/30 text-white font-sans text-xs uppercase tracking-[0.18em] px-8 py-4 rounded-full transition-all group">
                <span className="w-7 h-7 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center text-[10px] group-hover:scale-110 transition-transform shadow-md">
                    <i className="fa-solid fa-play ml-0.5"></i>
                </span>
                <span>Watch Resort Film (HD)</span>
            </button>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 max-w-4xl mx-auto text-left sm:text-center" data-aos="fade-up" data-aos-duration="900" data-aos-delay="400">
            <div className="bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-center gap-3 text-white text-xs">
                <i className="fa-solid fa-bed text-gold-400 text-sm shrink-0"></i>
                <span className="font-medium">32 Hilltop Balcony Keys (330 Sq. Ft.)</span>
            </div>
            <div className="bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-center gap-3 text-white text-xs">
                <i className="fa-solid fa-mountain-sun text-gold-400 text-sm shrink-0"></i>
                <span className="font-medium">Snow Peak & Apple Orchard Vistas</span>
            </div>
            <div className="bg-black/40 backdrop-blur-md border border-white/15 rounded-2xl p-3.5 flex items-center justify-center gap-3 text-white text-xs">
                <i className="fa-solid fa-utensils text-gold-400 text-sm shrink-0"></i>
                <span className="font-medium">24/7 Dining & Night Gala Dinners</span>
            </div>
        </div>

    </div>

</section>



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


<section className="py-24 lg:py-32 bg-[#faf8f5] relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            
            <div className="lg:col-span-5 relative" data-aos="fade-right" data-aos-duration="1000">
                <div className="zoom-img-container rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] border-8 border-white">
                    <img src="/assets/images/real/hotel_client_2.jpg" alt="Hotel Dale View Grand Architecture & Mountain Views" className="w-full h-full object-cover" />
                </div>
            </div>

            
            <div className="lg:col-span-7 space-y-7" data-aos="fade-left" data-aos-duration="1000">
                
                
                <div className="flex items-center gap-2">
                    <span className="text-gold-500 text-sm"></span>
                    <span className="text-gold-500 font-condensed tracking-[0.25em] text-xs uppercase font-bold">Elegance In Every Detail</span>
                </div>

                
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-[46px] uppercase text-stone-900 font-normal leading-[1.18] tracking-tight">
                    Harmonizing Grandeur Lifestyle <span className="text-[#8f6838]">With Your Comfy Experience in Manali</span>
                </h2>

                
                <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 pt-2 items-center">
                    
                    
                    <div className="sm:col-span-6 space-y-3.5">
                        <div className="font-serif text-5xl sm:text-6xl text-stone-900 font-normal leading-none">30+</div>
                        <div className="font-sans font-bold text-base text-stone-900">Years of Luxury Hospitality.</div>
                        <p className="text-stone-500 text-xs sm:text-sm leading-relaxed">
                            Dale View by Carlton Suites has been serving Manali, providing comfort and a high-end luxury lifestyle to travellers and families for more than 30 years, and has made it the best hotel in Manali.
                        </p>
                        <div className="pt-2">
                            <Link href="/about" className="inline-flex items-center gap-2 bg-[#c29d59] hover:bg-[#aa8453] text-white font-sans font-semibold text-xs tracking-wider uppercase px-7 py-3.5 rounded-full shadow-lg shadow-gold-500/20 transition-all transform hover:-translate-y-0.5" />
                                <span>Discover the estate</span>
                                <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                            
                        </div>
                    </div>

                    
                    <div className="sm:col-span-6 relative rounded-2xl overflow-hidden shadow-xl aspect-[4/3] border-4 border-white group">
                        <img src="/assets/images/real/hotel_client_8.jpg" alt="Dale View Luxury Suite" className="w-full h-full object-cover" />
                        
                        
                        <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                            <div className="relative w-28 h-28 flex items-center justify-center cursor-pointer" onClick={() => { openVideoModal('/assets/videos/hotel_video_1.mp4') }}>
                                
                                <svg className="w-full h-full spin-slow" viewBox="0 0 100 100">
                                    <path id="circlePath" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" fill="none" />
                                    <text className="text-[8.5px] uppercase tracking-[0.25em] fill-white font-condensed font-bold">
                                        <textPath href="#circlePath" startOffset="0%">LUXURY HOTEL DALE VIEW </textPath>
                                    </text>
                                </svg>
                                
                                <div className="absolute w-11 h-11 rounded-full bg-black/70 group-hover:bg-[#c29d59] text-white flex items-center justify-center transition-colors shadow-2xl">
                                    <i className="fa-solid fa-play text-xs ml-0.5"></i>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-[#111417] text-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-6" data-aos="fade-up">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-gold-500 text-sm"></span>
                    <span className="text-gold-500 font-condensed tracking-[0.25em] text-xs uppercase font-bold">Elegance In Every Detail</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl uppercase text-white font-normal leading-tight tracking-tight">
                    Hotel Rooms That <br className="hidden sm:inline" /> Remember You.
                </h2>
            </div>
            
            
            <div className="flex items-center space-x-3">
                <button type="button" onClick={() => { scrollRoomsCarousel('prev') }} aria-label="Previous Room" className="w-12 h-12 rounded-full border border-stone-700/80 hover:border-gold-500 hover:text-gold-400 text-stone-300 flex items-center justify-center transition-all bg-[#181c20] hover:bg-gold-500/10 active:scale-95 shadow-md">
                    <i className="fa-solid fa-chevron-left text-sm"></i>
                </button>
                <button type="button" onClick={() => { scrollRoomsCarousel('next') }} aria-label="Next Room" className="w-12 h-12 rounded-full border border-stone-700/80 hover:border-gold-500 hover:text-gold-400 text-stone-300 flex items-center justify-center transition-all bg-[#181c20] hover:bg-gold-500/10 active:scale-95 shadow-md">
                    <i className="fa-solid fa-chevron-right text-sm"></i>
                </button>
            </div>
        </div>

        
        <div id="rooms-carousel-container" className="grid grid-cols-1 md:grid-cols-3 gap-7 overflow-x-auto md:overflow-visible scroll-smooth snap-x snap-mandatory pb-2 no-scrollbar">
            
            
            <div className="bg-[#181c20] border border-stone-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-gold-500/50 transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
                <div className="relative">
                    
                    <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md text-white text-xs font-sans font-semibold px-3.5 py-1 rounded-md border border-white/15">
                        18 Rooms
                    </div>
                    <div className="zoom-img-container aspect-[4/3]">
                        <img src="/assets/images/real/hotel_client_10.jpg" alt="Superior Mountain Room" className="w-full h-full object-cover" />
                    </div>
                    
                    <div className="p-6 pb-4">
                        <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-gold-400 transition-colors">
                            Superior Mountain Room
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-stone-300 mt-3 pt-3 border-t border-stone-800/80 font-sans">
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-bed text-gold-500 text-xs"></i> King Bed</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-expand text-gold-500 text-xs"></i> 330 sq. ft</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-user-group text-gold-500 text-xs"></i> Up to 3 Pax</span>
                        </div>
                    </div>
                </div>

                
                <div className="p-6 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-3">
                    <div>
                        <span className="text-[11px] uppercase tracking-wider text-stone-400 font-sans font-medium block">Tariff</span>
                        <span className="text-sm sm:text-base font-sans font-semibold text-gold-400">On Enquiry</span>
                    </div>
                    <button onClick={() => { openBookingModal('Superior Mountain Room') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white text-xs font-sans font-semibold tracking-wider uppercase px-4 sm:px-5 py-2.5 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-gold-500/25">
                        <span>Ask Price & Book</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </button>
                </div>
            </div>

            
            <div className="bg-[#181c20] border border-stone-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-gold-500/50 transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
                <div className="relative">
                    
                    <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md text-gold-300 text-xs font-sans font-semibold px-3.5 py-1 rounded-md border border-white/15">
                        Signature • 12 Rooms
                    </div>
                    <div className="zoom-img-container aspect-[4/3]">
                        <img src="/assets/images/real/hotel_client_11.jpg" alt="Apple Orchard View Premium Room" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 pb-4">
                        <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-gold-400 transition-colors">
                            Apple Orchard View Premium
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-stone-300 mt-3 pt-3 border-t border-stone-800/80 font-sans">
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-mountain-sun text-gold-500 text-xs"></i> Orchard Views</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-expand text-gold-500 text-xs"></i> 330 sq. ft</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-user-group text-gold-500 text-xs"></i> Up to 3 Pax</span>
                        </div>
                    </div>
                </div>

                
                <div className="p-6 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-3">
                    <div>
                        <span className="text-[11px] uppercase tracking-wider text-stone-400 font-sans font-medium block">Tariff</span>
                        <span className="text-sm sm:text-base font-sans font-semibold text-gold-400">On Enquiry</span>
                    </div>
                    <button onClick={() => { openBookingModal('Apple Orchard View Premium') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white text-xs font-sans font-semibold tracking-wider uppercase px-4 sm:px-5 py-2.5 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-gold-500/25">
                        <span>Ask Price & Book</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </button>
                </div>
            </div>

            
            <div className="bg-[#181c20] border border-stone-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col justify-between group hover:border-gold-500/50 transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
                <div className="relative">
                    
                    <div className="absolute top-4 left-4 z-10 bg-black/70 backdrop-blur-md text-amber-300 text-xs font-sans font-semibold px-3.5 py-1 rounded-md border border-white/15">
                        Exclusive • 2 Keys
                    </div>
                    <div className="zoom-img-container aspect-[4/3]">
                        <img src="/assets/images/real/hotel_client_13.jpg" alt="Deluxe Luxury Room" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6 pb-4">
                        <h3 className="font-serif text-xl sm:text-2xl text-white font-normal group-hover:text-gold-400 transition-colors">
                            Deluxe Luxury Room
                        </h3>
                        <div className="flex flex-wrap items-center gap-4 sm:gap-5 text-xs text-stone-300 mt-3 pt-3 border-t border-stone-800/80 font-sans">
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-crown text-gold-500 text-xs"></i> VIP Category</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-expand text-gold-500 text-xs"></i> 330 sq. ft</span>
                            <span className="flex items-center gap-1.5"><i className="fa-solid fa-user-group text-gold-500 text-xs"></i> 2-3 Guests</span>
                        </div>
                    </div>
                </div>

                
                <div className="p-6 pt-3 border-t border-stone-800/80 flex items-center justify-between gap-3">
                    <div>
                        <span className="text-[11px] uppercase tracking-wider text-stone-400 font-sans font-medium block">Tariff</span>
                        <span className="text-sm sm:text-base font-sans font-semibold text-gold-400">On Enquiry</span>
                    </div>
                    <button onClick={() => { openBookingModal('Deluxe Room') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white text-xs font-sans font-semibold tracking-wider uppercase px-4 sm:px-5 py-2.5 rounded-full transition-all flex items-center gap-2 shadow-md hover:shadow-gold-500/25">
                        <span>Ask Price & Book</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </button>
                </div>
            </div>

        </div>
    </div>
</section>


<section className="py-10 sm:py-12 bg-[#faf8f5] border-y border-stone-200/80 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-7" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-[11px] uppercase tracking-[0.25em] font-bold">
                High-Altitude Himalayan Sanctuary </span>
            <h2 className="font-serif text-2xl sm:text-3xl uppercase text-stone-900 font-normal mt-1">
                Elevated Mountain Luxury Living <span className="text-[#8f6838]">at 7,000 Feet</span>
            </h2>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200/80 shadow-sm hover-lift flex items-start gap-3.5" data-aos="fade-up" data-aos-delay="100">
                <div className="w-10 h-10 rounded-full bg-gold-50 text-[#8f6838] flex-shrink-0 flex items-center justify-center text-sm shadow-inner">
                    <i className="fa-solid fa-mountain-sun"></i>
                </div>
                <div>
                    <h3 className="font-serif text-lg text-stone-900 font-normal leading-tight">High altitude view</h3>
                    <p className="text-stone-500 text-xs mt-1 leading-relaxed font-sans">
                        Experience bird’s eye view of Pir Panjal snow peaks from the rook balconies.
                    </p>
                </div>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200/80 shadow-sm hover-lift flex items-start gap-3.5" data-aos="fade-up" data-aos-delay="200">
                <div className="w-10 h-10 rounded-full bg-gold-50 text-[#8f6838] flex-shrink-0 flex items-center justify-center text-sm shadow-inner">
                    <i className="fa-solid fa-apple-whole"></i>
                </div>
                <div>
                    <h3 className="font-serif text-lg text-stone-900 font-normal leading-tight">Apple Orchard Walkways</h3>
                    <p className="text-stone-500 text-xs mt-1 leading-relaxed font-sans">
                        Quiet and peaceful surroundings with apple orchard trails.
                    </p>
                </div>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200/80 shadow-sm hover-lift flex items-start gap-3.5" data-aos="fade-up" data-aos-delay="300">
                <div className="w-10 h-10 rounded-full bg-gold-50 text-[#8f6838] flex-shrink-0 flex items-center justify-center text-sm shadow-inner">
                    <i className="fa-solid fa-utensils"></i>
                </div>
                <div>
                    <h3 className="font-serif text-lg text-stone-900 font-normal leading-tight">24/7 Heritage Kitchen</h3>
                    <p className="text-stone-500 text-xs mt-1 leading-relaxed font-sans">
                        Locally sourced ingredients are used to create Himachali specialties, with round-the-clock room service.
                    </p>
                </div>
            </div>

            <div className="bg-white p-4 sm:p-5 rounded-xl border border-stone-200/80 shadow-sm hover-lift flex items-start gap-3.5" data-aos="fade-up" data-aos-delay="400">
                <div className="w-10 h-10 rounded-full bg-gold-50 text-[#8f6838] flex-shrink-0 flex items-center justify-center text-sm shadow-inner">
                    <i className="fa-solid fa-users-viewfinder"></i>
                </div>
                <div>
                    <h3 className="font-serif text-lg text-stone-900 font-normal leading-tight">Group Accommodations</h3>
                    <p className="text-stone-500 text-xs mt-1 leading-relaxed font-sans">
                        Driver lodging, bus parking facilities & handling 96 pax with warm hospitality.
                    </p>
                </div>
            </div>
        </div>
    </div>
</section>


<section className="py-24 bg-[#0a0d0f] text-white relative overflow-hidden border-t border-white/10">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6" data-aos="fade-up">
            <div>
                <div className="flex items-center gap-2 mb-2">
                    <span className="text-gold-400 text-sm"></span>
                    <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold">Resort In Motion</span>
                </div>
                <h2 className="font-serif text-3xl sm:text-5xl uppercase text-white font-normal leading-tight">
                    Live From Dale View <br className="hidden sm:inline" />
                    <span className="text-gold-300">Property Reels & Vistas</span>
                </h2>
            </div>
            <p className="text-stone-400 text-xs sm:text-sm max-w-md font-sans">
                Tap any mobile frame below to play live property tours, suite walkthroughs, and mountain vistas directly in place.
            </p>
        </div>

        
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            
            
            <div className="relative aspect-[9/16] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[4px] sm:border-[6px] border-[#222830] bg-black group" data-aos="fade-up" data-aos-delay="50">
                
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-1.5 bg-stone-700/80 rounded-full z-20 pointer-events-none"></div>
                
                
                <button id="reel-audio-1" onClick={(e) => { toggleReelAudio(e, 'reel-video-1', 'reel-audio-1') }} className="absolute top-3 right-3 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20 shadow-md" title="Toggle Sound">
                    <i className="fa-solid fa-volume-xmark text-[11px] sm:text-xs text-stone-300"></i>
                </button>
                
                
                <video id="reel-video-1" 
                       src="/assets/videos/hotel_video_1.mp4"
                       autoPlay 
                       muted 
                       loop 
                       playsInline 
                       preload="auto" 
                       poster="/assets/images/real/hotel_client_1.jpg" 
                       onClick={() => { toggleInlineVideo('reel-video-1', 'reel-overlay-1') }}
                       className="inline-reel-video w-full h-full object-cover cursor-pointer">
                </video>
                
                
                <div id="reel-overlay-1" onClick={() => { toggleInlineVideo('reel-video-1', 'reel-overlay-1') }} className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity duration-300 z-10 opacity-0 pointer-events-none">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/90 text-stone-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                        <i className="fa-solid fa-play text-base sm:text-lg ml-0.5"></i>
                    </div>
                </div>
            </div>

            
            <div className="relative aspect-[9/16] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[4px] sm:border-[6px] border-[#222830] bg-black group" data-aos="fade-up" data-aos-delay="100">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-1.5 bg-stone-700/80 rounded-full z-20 pointer-events-none"></div>
                
                <button id="reel-audio-2" onClick={(e) => { toggleReelAudio(e, 'reel-video-2', 'reel-audio-2') }} className="absolute top-3 right-3 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20 shadow-md" title="Toggle Sound">
                    <i className="fa-solid fa-volume-xmark text-[11px] sm:text-xs text-stone-300"></i>
                </button>
                
                <video id="reel-video-2" 
                       src="/assets/videos/hotel_video_2.mp4"
                       autoPlay 
                       muted 
                       loop 
                       playsInline 
                       preload="auto" 
                       poster="/assets/images/real/hotel_client_7.jpg" 
                       onClick={() => { toggleInlineVideo('reel-video-2', 'reel-overlay-2') }}
                       className="inline-reel-video w-full h-full object-cover cursor-pointer">
                </video>
                
                <div id="reel-overlay-2" onClick={() => { toggleInlineVideo('reel-video-2', 'reel-overlay-2') }} className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity duration-300 z-10 opacity-0 pointer-events-none">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/90 text-stone-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                        <i className="fa-solid fa-play text-base sm:text-lg ml-0.5"></i>
                    </div>
                </div>
            </div>

            
            <div className="relative aspect-[9/16] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[4px] sm:border-[6px] border-[#222830] bg-black group" data-aos="fade-up" data-aos-delay="150">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-1.5 bg-stone-700/80 rounded-full z-20 pointer-events-none"></div>
                
                <button id="reel-audio-3" onClick={(e) => { toggleReelAudio(e, 'reel-video-3', 'reel-audio-3') }} className="absolute top-3 right-3 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20 shadow-md" title="Toggle Sound">
                    <i className="fa-solid fa-volume-xmark text-[11px] sm:text-xs text-stone-300"></i>
                </button>
                
                <video id="reel-video-3" 
                       src="/assets/videos/hotel_video_3.mp4"
                       autoPlay 
                       muted 
                       loop 
                       playsInline 
                       preload="auto" 
                       poster="/assets/images/night_gala_luxury.jpg" 
                       onClick={() => { toggleInlineVideo('reel-video-3', 'reel-overlay-3') }}
                       className="inline-reel-video w-full h-full object-cover cursor-pointer">
                </video>
                
                <div id="reel-overlay-3" onClick={() => { toggleInlineVideo('reel-video-3', 'reel-overlay-3') }} className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity duration-300 z-10 opacity-0 pointer-events-none">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/90 text-stone-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                        <i className="fa-solid fa-play text-base sm:text-lg ml-0.5"></i>
                    </div>
                </div>
            </div>

            
            <div className="relative aspect-[9/16] rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.8)] border-[4px] sm:border-[6px] border-[#222830] bg-black group" data-aos="fade-up" data-aos-delay="200">
                <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-12 sm:w-16 h-1.5 bg-stone-700/80 rounded-full z-20 pointer-events-none"></div>
                
                <button id="reel-audio-4" onClick={(e) => { toggleReelAudio(e, 'reel-video-4', 'reel-audio-4') }} className="absolute top-3 right-3 z-30 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20 shadow-md" title="Toggle Sound">
                    <i className="fa-solid fa-volume-xmark text-[11px] sm:text-xs text-stone-300"></i>
                </button>
                
                <video id="reel-video-4" 
                       src="/assets/videos/hotel_video_4.mp4"
                       autoPlay 
                       muted 
                       loop 
                       playsInline 
                       preload="auto" 
                       poster="/assets/images/real/hotel_client_14.jpg" 
                       onClick={() => { toggleInlineVideo('reel-video-4', 'reel-overlay-4') }}
                       className="inline-reel-video w-full h-full object-cover cursor-pointer">
                </video>
                
                <div id="reel-overlay-4" onClick={() => { toggleInlineVideo('reel-video-4', 'reel-overlay-4') }} className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition-opacity duration-300 z-10 opacity-0 pointer-events-none">
                    <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gold-500/90 text-stone-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                        <i className="fa-solid fa-play text-base sm:text-lg ml-0.5"></i>
                    </div>
                </div>
            </div>

        </div>

    </div>
</section>


<section className="py-24 bg-[#faf8f5] relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-4xl mx-auto mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Culinary & Evenings </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal mt-2 leading-tight">Experience Culinary Haven With Unobstructed Mountain Peaks <span className="text-[#8f6838]">& Ridge View</span></h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans max-w-2xl mx-auto">Dale View Hotel booking in Manali takes you to a serene and fresh natural setting to experience at dawn and dine under the starry nights.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
            
            
            <div className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden shadow-xl hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="100">
                <div className="zoom-img-container aspect-[16/10] relative">
                    <img src="/assets/images/dining_restaurant_luxury.jpg" alt="Hill View Restaurant Dale View Manali" className="w-full h-full object-cover" />
                    <div className="absolute top-5 left-5">
                        <span className="text-xs uppercase tracking-wider text-stone-900 font-sans font-bold bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-stone-100 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                            <span>24-Hour Food Service</span>
                        </span>
                    </div>
                </div>

                <div className="p-8 sm:p-9 flex-1 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs text-gold-600 font-sans font-bold uppercase tracking-wider mb-1">
                            <span>Artisanal Mountain Cuisine</span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">Dramatic restaurant setting</h3>
                        <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">
                            Different comforting Himachali specials, along with North Indian delicacies, are served with love and warmth. We even provide a fine-dining and culinary haven experience for large groups (96 pax), alongside an eye-catching hill view, making your morning super exciting and fresh.
                        </p>

                        <div className="mt-6 pt-6 border-t border-stone-100">
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans mb-3">Dining Features:</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-700 font-sans">
                                <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Jain and pure vegetarian options</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Freshly sourced ingredients & meals</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Round-the-clock room service and Teas</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-check text-gold-500 text-xs"></i> Group culinary management (up to 96 pax)</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between gap-4">
                        <Link href="/dining" className="text-xs font-sans uppercase tracking-wider text-[#8f6838] hover:text-gold-700 font-bold flex items-center gap-2" />
                            <span>Explore Dining Menu</span>
                            <i className="fa-solid fa-arrow-right text-xs"></i>
                        
                        <button onClick={() => { openBookingModal('Dining / Meal Plan') }} className="bg-stone-900 hover:bg-gold-500 hover:text-stone-950 text-white px-6 py-3 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all shadow-md">
                            Enquire Meals
                        </button>
                    </div>
                </div>
            </div>

            
            <div className="bg-white border border-stone-200/90 rounded-3xl overflow-hidden shadow-xl hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="200">
                <div className="zoom-img-container aspect-[16/10] relative">
                    <img src="/assets/images/night_gala_luxury.jpg" alt="Night Gala Dinner Experience Dale View" className="w-full h-full object-cover" />
                    <div className="absolute top-5 left-5">
                        <span className="text-xs uppercase tracking-wider text-stone-900 font-sans font-bold bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-md border border-stone-100 flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                            <span>Corporate & Group Evenings</span>
                        </span>
                    </div>
                </div>

                <div className="p-8 sm:p-9 flex-1 flex flex-col justify-between">
                    <div>
                        <div className="flex items-center gap-2 text-xs text-gold-600 font-sans font-bold uppercase tracking-wider mb-1">
                            <span>Starry Sky Celebrations</span>
                        </div>
                        <h3 className="font-serif text-2xl sm:text-3xl text-stone-900 font-normal">Cordial & Exciting Evening Dinners</h3>
                        <p className="text-stone-700 text-sm mt-3 leading-relaxed font-sans">Fascinating nights under the stars, including warm bistro lights, DJ music and celebration cakes. Smoky cookout with the glowing bonfire lighting up your evenings with overwhelming emotions.</p>

                        <div className="mt-6 pt-6 border-t border-stone-100">
                            <h4 className="text-xs uppercase tracking-wider font-bold text-stone-900 font-sans mb-3">Experience Includes:</h4>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm text-stone-700 font-sans">
                                <span className="flex items-center gap-2"><i className="fa-solid fa-cake-candles text-gold-500 text-xs"></i> Enchanting decor & celebration cakes</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-music text-gold-500 text-xs"></i> Music, rhythm & vibe setting</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-fire text-amber-500 text-xs"></i> Live cozy bonfire</span>
                                <span className="flex items-center gap-2"><i className="fa-solid fa-drumstick-bite text-gold-500 text-xs"></i> Exciting barbecue buffets</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-8 pt-6 border-t border-stone-100 flex items-center justify-between gap-4">
                        <Link href="/dining#gala-dinner" className="text-xs font-sans uppercase tracking-wider text-[#8f6838] hover:text-gold-700 font-bold flex items-center gap-2" />
                            <span>View Gala Packages</span>
                            <i className="fa-solid fa-arrow-right text-xs"></i>
                        
                        <button onClick={() => { openBookingModal('Gala Dinner Experience') }} className="bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white px-6 py-3 rounded-full text-xs font-sans font-bold uppercase tracking-wider transition-all shadow-md">
                            Book Gala Setup
                        </button>
                    </div>
                </div>
            </div>

        </div>

    </div>
</section>


<section className="py-24 sm:py-28 bg-[#f4efe6] border-y border-stone-200/90 relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            
            
            <div className="lg:col-span-7 space-y-7" data-aos="fade-right">
                <div>
                    <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                        Trade & Corporate Partnerships </span>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] uppercase text-stone-900 font-normal leading-[1.2] mt-2">
                        Maximum Charm & Scenery – <br className="hidden sm:inline" />
                        <span className="text-[#8f6838]">Why We Are Different For Your Manali Trips And B2B Operations</span>
                    </h2>
                    <div className="w-16 h-0.5 bg-gold-500 mt-4 mb-3"></div>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
                        We work in both ways, providing luxurious living during your trip, including Himalayan side views and serene beauty, along with B2B operations, including tour agents, travel partners, corporate HRs and event planners.
                    </p>
                </div>

                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-1">
                    
                    
                    <div className="bg-white p-7 rounded-3xl border border-stone-200/90 shadow-sm hover-lift transition-all group flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-[#8f6838] flex items-center justify-center text-lg mb-4 shadow-inner group-hover:bg-[#8f6838] group-hover:text-white transition-colors">
                                <i className="fa-solid fa-mountain-sun"></i>
                            </div>
                            <h4 className="text-stone-900 font-sans text-base font-bold uppercase tracking-wider mb-2">Special destination</h4>
                            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                                Offering a peaceful, haven-like view, set on the mountain top with a snowy view.
                            </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center text-[11px] text-gold-600 font-bold uppercase tracking-wider font-sans">
                            <span>Scenic Mountain Top</span>
                        </div>
                    </div>

                    
                    <div className="bg-white p-7 rounded-3xl border border-stone-200/90 shadow-sm hover-lift transition-all group flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-[#8f6838] flex items-center justify-center text-lg mb-4 shadow-inner group-hover:bg-[#8f6838] group-hover:text-white transition-colors">
                                <i className="fa-solid fa-hotel"></i>
                            </div>
                            <h4 className="text-stone-900 font-sans text-base font-bold uppercase tracking-wider mb-2">High accommodation</h4>
                            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                                Specifically designed with 32 rooms, providing comfort during triple sharing, for 96 guests during event days.
                            </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center text-[11px] text-gold-600 font-bold uppercase tracking-wider font-sans">
                            <span>32 Keys • 96 Pax Triple</span>
                        </div>
                    </div>

                    
                    <div className="bg-white p-7 rounded-3xl border border-stone-200/90 shadow-sm hover-lift transition-all group flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-[#8f6838] flex items-center justify-center text-lg mb-4 shadow-inner group-hover:bg-[#8f6838] group-hover:text-white transition-colors">
                                <i className="fa-solid fa-bus"></i>
                            </div>
                            <h4 className="text-stone-900 font-sans text-base font-bold uppercase tracking-wider mb-2">Strong group support</h4>
                            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                                Managing driver and tour packages, along with effortlessly completing the group check-in without any hassle.
                            </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center text-[11px] text-gold-600 font-bold uppercase tracking-wider font-sans">
                            <span>Bus Parking & Driver Stay</span>
                        </div>
                    </div>

                    
                    <div className="bg-white p-7 rounded-3xl border border-stone-200/90 shadow-sm hover-lift transition-all group flex flex-col justify-between">
                        <div>
                            <div className="w-12 h-12 rounded-2xl bg-gold-50 text-[#8f6838] flex items-center justify-center text-lg mb-4 shadow-inner group-hover:bg-[#8f6838] group-hover:text-white transition-colors">
                                <i className="fa-solid fa-handshake-angle"></i>
                            </div>
                            <h4 className="text-stone-900 font-sans text-base font-bold uppercase tracking-wider mb-2">B2B budget-friendly rates</h4>
                            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                                The travel agents and DMCs can get access to Dale-View – one of the affordable hotels in Manali, providing great hospitality at a manageable cost.
                            </p>
                        </div>
                        <div className="mt-4 pt-3 border-t border-stone-100 flex items-center text-[11px] text-gold-600 font-bold uppercase tracking-wider font-sans">
                            <span>Net Protected Margins</span>
                        </div>
                    </div>

                </div>
            </div>

            
            <div className="lg:col-span-5" data-aos="fade-left">
                <div className="bg-white rounded-3xl border-2 border-stone-200/90 shadow-xl overflow-hidden">
                    
                    
                    <div className="aspect-[4/3] relative overflow-hidden group">
                        <img src="/assets/images/real/hotel_client_7.jpg" alt="Hotel Dale View Manali Kanyal Road Resort" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" style={{ "objectPosition": "50% 12%" }} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"></div>
                        
                        
                        <div className="absolute top-4 left-4">
                            <span className="inline-flex items-center gap-1.5 bg-black/70 backdrop-blur-md border border-white/20 text-white font-sans text-[11px] font-bold uppercase tracking-wider px-3 py-1.5 rounded-full shadow-lg">
                                <i className="fa-solid fa-location-dot text-gold-400"></i>
                                <span>Kanyal Road Heights</span>
                            </span>
                        </div>

                        
                        <div className="absolute bottom-4 left-4 right-4 text-white">
                            <div className="text-lg font-serif font-normal">32 Spacious 330 Sq. Ft. Suites</div>
                            <p className="text-xs text-stone-200 font-sans mt-0.5">Handling up to 96 pax seamless group check-ins</p>
                        </div>
                    </div>

                    
                    <div className="p-7 sm:p-8 bg-gradient-to-b from-[#faf8f5] to-white border-t border-stone-200/80 space-y-5">
                        <div>
                            <span className="text-gold-600 font-sans text-[11px] uppercase tracking-[0.2em] font-bold block mb-1">
                                Partner Contracting Desk </span>
                            <h3 className="font-serif text-2xl text-stone-900 font-normal">Direct Net Rates & Allotments</h3>
                            <p className="text-stone-600 text-xs sm:text-sm font-sans mt-1.5 leading-relaxed">
                                Get instant net rate sheets, festive series packages, and customized meal plans (CP/MAP) for travel agents & event organizers.
                            </p>
                        </div>

                        
                        <div className="pt-3 border-t border-stone-200/80 space-y-2.5 text-xs text-stone-700 font-sans">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center shrink-0">
                                    <i className="fa-solid fa-phone"></i>
                                </div>
                                <div>
                                    <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-semibold">Direct Phone</span>
                                    <a href="tel:+916284106536" className="font-bold text-stone-900 hover:text-gold-600 transition-colors">+91 62841 06536</a>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center shrink-0">
                                    <i className="fa-regular fa-envelope"></i>
                                </div>
                                <div>
                                    <span className="text-[10px] text-stone-400 uppercase tracking-wider block font-semibold">Official Email</span>
                                    <a href="mailto:daleviewhotel@gmail.com" className="font-bold text-stone-900 hover:text-gold-600 transition-colors">daleviewhotel@gmail.com</a>
                                </div>
                            </div>
                        </div>

                        
                        <div className="pt-2 flex flex-col sm:flex-row gap-3">
                            <a href="https://wa.me/916284106536?text=Hi%20Dale%20View,%20I%20am%20a%20travel%20agent%20looking%20for%20B2B%20rates" target="_blank" className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-5 rounded-full shadow-md transition-all flex items-center justify-center gap-2">
                                <i className="fa-brands fa-whatsapp text-sm"></i>
                                <span>WhatsApp B2B Desk</span>
                            </a>
                            <Link href="/b2b-groups" className="bg-stone-900 hover:bg-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-full shadow-md transition-all flex items-center justify-center" />
                                <span>Learn More</span>
                            
                        </div>
                    </div>

                </div>
            </div>

        </div>
    </div>
</section>



<section className="py-24 bg-[#faf8f5] relative border-b border-stone-200/80 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Thoughtful Hospitality </span>
            <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                Elevated Hospitality, Luxury Living at Dale View by Carlton Suites
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
                We invite you with open arms to experience cordial and friendly hospitality throughout your stay.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="50">
                <div className="w-14 h-14 rounded-full bg-[#a37d4c] text-white mx-auto flex items-center justify-center text-xl mb-5 shadow-md">
                    <i className="fa-regular fa-clock"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">24-hour assistance to guests</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Being a guiding soul to assist you with late check-ins and whenever you need any help.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="100">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-utensils"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">24 hour culinary specialities</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Your anytime cravings are answered with flavourful delicacies, including room service.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="150">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-wifi"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">Wi-fi connectivity</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Enhancing your entertainment options with complimentary wi-fi connection.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="200">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-square-parking"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">Safe and on-site parking</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">For your personal vehicles or buses, a secure parking facility is available.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="250">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-taxi"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">On-demand rides</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Arranging cars for local sightseeing and Rohtang and Solang Valley.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="300">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-broom"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">Housekeeping services</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Filling up the room essentials, including toiletries, and room cleaning.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="350">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">24-hour watchful eyes</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Round-the-clock security services, including guest’s peace of mind and surety.</p>
            </div>

            <div className="bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/70 shadow-lg shadow-stone-200/40 hover-lift text-center group transition-all" data-aos="fade-up" data-aos-delay="400">
                <div className="w-14 h-14 rounded-full bg-[#f6eee3] group-hover:bg-[#a37d4c] group-hover:text-white text-[#a37d4c] mx-auto flex items-center justify-center text-xl mb-5 transition-colors">
                    <i className="fa-solid fa-map-location-dot"></i>
                </div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-stone-900 font-sans">Travel assistance</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed mt-2.5 font-sans">Exploring hidden gems in Manali and mountain-side views, making it an adventurous trip.</p>
            </div>

        </div>

    </div>
</section>


<section className="py-20 bg-[#f8f6f0] border-t border-stone-200 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6" data-aos="fade-up">
            <div>
                <span className="text-gold-500 font-condensed text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                    Visual Tour </span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                    Moments at Dale View
                </h2>
                <p className="text-stone-500 text-xs mt-1">Apple orchards, mountain mornings, breakfast buffets, and starry night bonfires.</p>
            </div>
            <div>
                <Link href="/gallery" className="inline-flex items-center space-x-2 text-xs font-condensed uppercase tracking-widest text-gold-600 hover:text-gold-700 font-bold border-b-2 border-gold-500 pb-1 transition-all" />
                    <span>View All Photos</span>
                    <i className="fa-solid fa-arrow-right text-[11px]"></i>
                
            </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4" data-aos="fade-up">
            
            <div className="zoom-img-container rounded-2xl aspect-square overflow-hidden shadow-md group relative cursor-pointer" onClick={() => { openLightbox('/assets/images/real/hotel_client_1.jpg', 'Hotel Dale View Exterior & Hilltop Setting') }}>
                <img src="/assets/images/real/hotel_client_1.jpg" alt="Hotel Dale View Exterior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3.5">
                    <span className="text-white text-xs font-sans font-medium">Hilltop Property View</span>
                </div>
            </div>
            
            <div className="zoom-img-container rounded-2xl aspect-square overflow-hidden shadow-md group relative cursor-pointer" onClick={() => { openLightbox('/assets/images/real/hotel_client_7.jpg', 'Luxury Wooden Paneled Suite Interior') }}>
                <img src="/assets/images/real/hotel_client_7.jpg" alt="Luxury Wooden Paneled Room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3.5">
                    <span className="text-white text-xs font-sans font-medium">Wood-Crafted Suites</span>
                </div>
            </div>
            
            <div className="zoom-img-container rounded-2xl aspect-square overflow-hidden shadow-md group relative cursor-pointer" onClick={() => { openLightbox('/assets/images/real/hotel_client_14.jpg', 'Panoramic Valley & Mountain Balcony View') }}>
                <img src="/assets/images/real/hotel_client_14.jpg" alt="Panoramic Valley & Mountain View" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3.5">
                    <span className="text-white text-xs font-sans font-medium">Mountain Balconies</span>
                </div>
            </div>
            
            <div className="zoom-img-container rounded-2xl aspect-square overflow-hidden shadow-md group relative cursor-pointer" onClick={() => { openLightbox('/assets/images/real/hotel_client_15.jpg', 'Sunlit Bedroom with Valley Windows') }}>
                <img src="/assets/images/real/hotel_client_15.jpg" alt="Sunlit Bedroom with Valley Windows" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent flex items-end p-3.5">
                    <span className="text-white text-xs font-sans font-medium">Valley-Facing Rooms</span>
                </div>
            </div>
        </div>
    </div>
</section>


<section id="direct-booking-section" className="py-24 bg-white relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6" data-aos="fade-up">
        <div className="bg-gradient-to-br from-[#13181d] via-[#1a2027] to-[#13181d] text-white rounded-3xl p-6 sm:p-12 lg:p-14 shadow-2xl border border-white/10 relative overflow-hidden">
            
            
            <div className="absolute -top-24 -right-24 w-72 h-72 bg-gold-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
                
                
                <div className="lg:col-span-5 space-y-6">
                    <div className="flex items-center gap-2">
                        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold">Direct Reservations & Tariffs </span>
                    </div>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] uppercase text-white font-normal leading-[1.2]">
                        Plan Your Stay at <br />
                        <span className="text-gold-400">Dale View Manali</span>
                    </h2>
                    <p className="text-stone-300 text-sm leading-relaxed font-sans">
                        Whether you are planning a couples getaway, a family mountain vacation, or inquiring about B2B tariffs for groups, our front desk team is at your service 24/7.
                    </p>

                    
                    <div className="space-y-3 pt-2 text-xs sm:text-sm text-stone-300 font-sans">
                        <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0 text-xs">
                                <i className="fa-solid fa-check"></i>
                            </span>
                            <span>Direct Best Rate Guarantee • No hidden commission</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0 text-xs">
                                <i className="fa-solid fa-check"></i>
                            </span>
                            <span>Instant assistance for room availability & meal plans</span>
                        </div>
                        <div className="flex items-center gap-3">
                            <span className="w-7 h-7 rounded-full bg-gold-500/20 text-gold-400 flex items-center justify-center shrink-0 text-xs">
                                <i className="fa-solid fa-check"></i>
                            </span>
                            <span>Special net rates for travel agents & groups (up to 96 pax)</span>
                        </div>
                    </div>

                    
                    <div className="pt-4 border-t border-white/10 space-y-2.5 text-xs sm:text-sm font-sans">
                        <div className="flex items-center gap-3 text-stone-200">
                            <i className="fa-solid fa-phone text-gold-400"></i>
                            <a href="tel:+916284106536" className="hover:text-gold-400 transition-colors font-medium">+91 62841 06536</a>
                        </div>
                        <div className="flex items-center gap-3 text-stone-200">
                            <i className="fa-regular fa-envelope text-gold-400"></i>
                            <a href="mailto:daleviewhotel@gmail.com" className="hover:text-gold-400 transition-colors">daleviewhotel@gmail.com</a>
                        </div>
                    </div>
                </div>

                
                <div className="lg:col-span-7 bg-white text-stone-900 rounded-3xl p-6 sm:p-9 shadow-2xl border border-stone-100">
                    <div className="mb-6">
                        <h3 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
                            Get Your Instant Tariff Quotes By Filling Out This Form!
                        </h3>
                        <p className="text-stone-600 text-xs sm:text-sm mt-1 font-sans">
                            Fill in your details to receive an instant tariff quote or book your dates.
                        </p>
                    </div>

                    <form action="/api/enquiry" method="POST" onSubmit={handleReservationSubmit} className="space-y-4">
                        <input type="hidden" name="source" defaultValue="Homepage In-Page Form" />
                        
                        
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1.5">What Would You Like To Do? *</label>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50/70 hover:bg-gold-50/50 cursor-pointer text-xs font-semibold text-stone-800 transition-colors">
                                    <input type="radio" name="enquiry_type" value="Ask for Tariff & Prices" defaultChecked className="text-gold-600 focus:ring-gold-500" />
                                    <span>Ask Room Tariff</span>
                                </label>
                                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50/70 hover:bg-gold-50/50 cursor-pointer text-xs font-semibold text-stone-800 transition-colors">
                                    <input type="radio" name="enquiry_type" value="Book a Stay" className="text-gold-600 focus:ring-gold-500" />
                                    <span>Book a Room</span>
                                </label>
                                <label className="flex items-center gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50/70 hover:bg-gold-50/50 cursor-pointer text-xs font-semibold text-stone-800 transition-colors">
                                    <input type="radio" name="enquiry_type" value="Group / Corporate (Up to 96 Pax)" className="text-gold-600 focus:ring-gold-500" />
                                    <span>Group / B2B Query</span>
                                </label>
                            </div>
                        </div>

                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Your Full Name *</label>
                                <input type="text" name="name" required placeholder="e.g. Rahul Sharma" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors font-sans" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp Number *</label>
                                <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors font-sans" />
                            </div>
                        </div>

                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check In Date *</label>
                                <input type="date" name="checkin" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check Out Date *</label>
                                <input type="date" name="checkout" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                            </div>
                        </div>

                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Room Category *</label>
                                <select name="room_type" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans font-medium">
                                    <option value="Superior Mountain Room">Superior Mountain Room (18 Keys)</option>
                                    <option value="Apple Orchard View Premium">Apple Orchard View Premium (12 Keys)</option>
                                    <option value="Deluxe Luxury Room">Deluxe Luxury Room (2 Keys)</option>
                                    <option value="Group / Corporate Booking">Group Booking (Up to 96 Pax)</option>
                                </select>
                            </div>
                            <div>
                                <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Guests & Rooms</label>
                                <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 focus:border-gold-500 focus:bg-white focus:outline-none font-sans font-medium" defaultValue="2 Adults, 1 Room">
                                    <option value="1 Adult, 1 Room">1 Adult, 1 Room</option>
                                    <option value="2 Adults, 1 Room">2 Adults, 1 Room</option>
                                    <option value="3 Adults, 1 Room (Triple)">3 Adults, 1 Room (Triple)</option>
                                    <option value="4-6 Guests (2 Rooms)">4-6 Guests (2 Rooms)</option>
                                    <option value="Large Group (10+ Guests)">Large Group (10+ Guests)</option>
                                </select>
                            </div>
                        </div>

                        
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Questions / Specific Requirements</label>
                            <input type="text" name="message" placeholder="Ask for tariff, meal plan options (EP/CP/MAP), extra bed, etc." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors font-sans" />
                        </div>

                        
                        <TurnstileWidget className="pt-1" />

                        <div className="pt-2 flex flex-col sm:flex-row gap-3">
                            <button type="submit" className="flex-1 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-lg shadow-gold-500/25 transition-all flex items-center justify-center gap-2">
                                <i className="fa-regular fa-paper-plane"></i>
                                <span>Submit Price Enquiry / Booking</span>
                            </button>
                            <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20I%20would%20like%20to%20enquire%20about%20room%20prices%20and%20booking" target="_blank" className="bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-xs uppercase tracking-wider py-3.5 px-6 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2">
                                <i className="fa-brands fa-whatsapp text-sm"></i>
                                <span>WhatsApp Us</span>
                            </a>
                        </div>
                        <div className="form-status text-center text-xs mt-2 hidden"></div>
                    </form>
                </div>

            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-[#faf8f5] relative border-t border-stone-200/80 overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Guest Experiences </span>
            <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                Kind Words From Our Trustworthy Customers
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
                Real feedback from families, couples, and travelers who made Dale View their mountain home.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            
            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-md hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="100">
                <div>
                    <div className="flex items-center text-amber-400 text-xs gap-1 mb-4">
                        <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                    </div>
                    <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic font-sans">
                        “One of my best stays in Manali, lovely food and pleasing surroundings with warm music, perfect for vibing with your partners. Thank you, Dale View!”
                    </p>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-50 text-gold-600 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                        RC
                    </div>
                    <div>
                        <h4 className="font-serif text-base text-stone-900 font-normal leading-tight">Riya Chakrobarty</h4>
                        <span className="text-[11px] text-stone-400 font-sans">Couples Mountain Stay</span>
                    </div>
                </div>
            </div>

            
            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-md hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="200">
                <div>
                    <div className="flex items-center text-amber-400 text-xs gap-1 mb-4">
                        <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                    </div>
                    <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic font-sans">
                        “Truly the best experience with my family; had a fresh morning start with exciting delicacies, and enjoyed a bonfire at night, still stuck with the stay memories!”
                    </p>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-50 text-gold-600 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                        SS
                    </div>
                    <div>
                        <h4 className="font-serif text-base text-stone-900 font-normal leading-tight">Suhana Sinha</h4>
                        <span className="text-[11px] text-stone-400 font-sans">Family Holiday</span>
                    </div>
                </div>
            </div>

            
            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-md hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="300">
                <div>
                    <div className="flex items-center text-amber-400 text-xs gap-1 mb-4">
                        <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                    </div>
                    <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic font-sans">
                        “I had a wonderful time with my family at this hotel! The rooms were so hygienic and clean; the pillows and cushions were super comfy. One of the best hotels in Manali for a family. Highly recommendable if you are a hygiene freak like me!”
                    </p>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-50 text-gold-600 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                        RT
                    </div>
                    <div>
                        <h4 className="font-serif text-base text-stone-900 font-normal leading-tight">Ridhi Tagore</h4>
                        <span className="text-[11px] text-stone-400 font-sans">Family Vacation</span>
                    </div>
                </div>
            </div>

            
            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-md hover-lift flex flex-col justify-between" data-aos="fade-up" data-aos-delay="400">
                <div>
                    <div className="flex items-center text-amber-400 text-xs gap-1 mb-4">
                        <i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i><i className="fa-solid fa-star"></i>
                    </div>
                    <p className="text-stone-700 text-xs sm:text-sm leading-relaxed italic font-sans">
                        “A great find close to Kanyal Road! Peaceful natural setting and serene environment; everything was top-notch and memorable for me!”
                    </p>
                </div>
                <div className="mt-6 pt-4 border-t border-stone-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gold-50 text-gold-600 font-serif font-bold text-sm flex items-center justify-center shrink-0">
                        SD
                    </div>
                    <div>
                        <h4 className="font-serif text-base text-stone-900 font-normal leading-tight">Sambhawna Dubey</h4>
                        <span className="text-[11px] text-stone-400 font-sans">Leisure Traveler</span>
                    </div>
                </div>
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
                FAQs
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans">
                Everything you need to know about room bookings, family stays, check-in timings, and dining at Hotel Dale View.
            </p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            
            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Do couples need to book in advance or at arrival?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Couples can book in advance, preventing any inconvenience afterwards, making it the best hotel in Manali for couples.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>When should I check in to your hotel?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    You can check in to our hotel between 1:00 pm and 11:00 pm to avoid any further hassle. You can get in touch with us directly to ask several questions regarding this.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Are breakfast and dinner charges separate from the room tariff?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Breakfast is included in our room tariff, however, our standard room service does not include dinner.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>How do I reserve rooms for the family at your hotel?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    You can directly call us at <a href="tel:+916284106536" className="text-gold-600 font-bold hover:underline">+91 6284106536</a> or fill out the form provided on our official website to reserve the room for your family in advance.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>How much advance payment is required while booking?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    An advance payment depends on the particular booking platform you choose, allowing you to pay at the hotel or make an advance payment.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is parking included in charges or is it complimentary?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Parking is complimentary with our room services, providing you with a secure and safe area for your vehicle.
                </div>
            </details>

        </div>

    </div>
</section>


    </>
  );
}
