'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { useSite } from '@/components/SiteContext';

export function AboutPageView() {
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

<section className="relative py-28 lg:py-36 bg-[#0a0d0f] overflow-hidden">
    <div className="absolute inset-0 z-0">
        <img src="/assets/images/real/hotel_client_6.jpg" alt="About Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d0f] via-black/45 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            The Carlton Suites Heritage </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            About Dale View – Your Manali Stays Deserve To Be Alluring
        </h1>
        <p className="max-w-3xl mx-auto text-stone-200 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Being settled in Simsa Village along Kanyal Road has contributed to taking you away from the hustle and bustle of Mall Road, making your dining and stay extraordinary and enchanting. The breathtaking view of the hillside makes your morning rejuvenating and your dinners memorable.
        </p>
    </div>
</section>


<section className="py-24 bg-[#faf8f5] relative overflow-hidden">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            
            
            <div className="lg:col-span-5 relative" data-aos="fade-right">
                <div className="rounded-3xl overflow-hidden shadow-2xl aspect-[3/4] border-8 border-white relative group bg-black">
                    
                    <button id="about-audio" onClick={(e) => { toggleReelAudio(e, 'about-sanctuary-video', 'about-audio') }} className="absolute top-4 right-4 z-30 w-9 h-9 rounded-full bg-black/70 hover:bg-black/90 text-white flex items-center justify-center transition-all border border-white/20 shadow-md" title="Toggle Sound">
                        <i className="fa-solid fa-volume-xmark text-xs text-stone-300"></i>
                    </button>

                    <video id="about-sanctuary-video" 
                           src="/assets/videos/hotel_video_1.mp4"
                           autoPlay
                           muted
                           loop 
                           playsInline
                           preload="auto" 
                           poster="/assets/images/real/hotel_client_5.jpg"
                           onClick={() => { toggleInlineVideo('about-sanctuary-video', 'about-sanctuary-overlay') }}
                           className="inline-reel-video w-full h-full object-cover cursor-pointer">
                        Your browser does not support HTML5 video.
                    </video>
                    
                    
                    <div id="about-sanctuary-overlay" 
                         onClick={() => { toggleInlineVideo('about-sanctuary-video', 'about-sanctuary-overlay') }} 
                         className="absolute inset-0 flex items-center justify-center bg-black/40 transition-opacity duration-300 cursor-pointer z-10 opacity-0 pointer-events-none">
                        <div className="w-16 h-16 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl transition-transform hover:scale-110">
                            <i className="fa-solid fa-play text-lg ml-1"></i>
                        </div>
                    </div>
                </div>
            </div>

            
            <div className="lg:col-span-7 space-y-6" data-aos="fade-left">
                <div className="flex items-center gap-2">
                    <span className="text-gold-500 text-sm"></span>
                    <span className="text-gold-500 font-condensed tracking-[0.25em] text-xs uppercase font-bold">Our Story</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                    A Tradition Of Warmth – <br />
                    <span className="text-gold-600">Our Story In The Hearts Of Manali</span>
                </h2>

                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    Established in the Himalayan apple orchards, we ensure you experience the eye-catching view at our hotel, Dale View Manali. Such a creative approach is perfectly blended with the modern architecture by Carlton Suites, making your Manali stays full of peace and tranquility. We are consistent in serving you with the breathtaking hillside view along with flavourful delicacies, altogether making your Manali stay more luxurious and grand.
                </p>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Our team members make sure that you never have any dull moments in our hotel, be it the private and luxurious balconies or the 330 sq. ft. room with king beds. Prioritizing your comfort while relaxing and taking a nap on our comfy cushions and beds, along with providing you with a pristine, clean room, makes us the best hotel in Simsa Manali.
                </p>

                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Putting our guests' comfort and satisfaction at the top reflects our true philosophy behind providing you with warm and gentle hospitality. We make sure to welcome you with big smiles and cheerful expressions, indicating that your Manali stays are gonna be real fire and dazzling.
                </p>

                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gold-50 text-gold-500 flex items-center justify-center shrink-0 mt-0.5">
                            <i className="fa-solid fa-tree text-sm"></i>
                        </div>
                        <div>
                            <h4 className="font-serif text-base text-stone-900 font-normal">Apple Orchard Vistas</h4>
                            <p className="text-[11px] text-stone-500 mt-0.5">Surrounded by private apple groves with fragrant blossoms in spring and crisp fruit in autumn.</p>
                        </div>
                    </div>

                    <div className="bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm flex items-start gap-3">
                        <div className="w-9 h-9 rounded-full bg-gold-50 text-gold-500 flex items-center justify-center shrink-0 mt-0.5">
                            <i className="fa-solid fa-utensils text-sm"></i>
                        </div>
                        <div>
                            <h4 className="font-serif text-base text-stone-900 font-normal">24/7 Hill-View Dining</h4>
                            <p className="text-[11px] text-stone-500 mt-0.5">Round-the-clock hot kitchen serving regional Himachali, North Indian, and continental spreads.</p>
                        </div>
                    </div>
                </div>

            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-white relative overflow-hidden border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Exceptional Experiences </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal mt-2 leading-tight">
                Curated Guest Amenities & Dining At Dale View
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed">
                Preferring the perfect blend of your cravings with comforts can altogether make your evenings and mornings memorable at Dale View. As a luxury hotel in Manali, guest amenities, including room service and a variety of flavourful treats, are the main attributes that make your stay seamless.
            </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            
            
            <div className="bg-[#faf8f5] p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white flex items-center justify-center text-xl shadow-md">
                        <i className="fa-solid fa-utensils text-lg"></i>
                    </div>
                    <div>
                        <h3 className="font-serif text-2xl text-stone-900 font-normal">Our Dining Features Include:</h3>
                        <span className="text-xs uppercase tracking-wider text-gold-600 font-semibold font-sans block">Flavourful Mountain Delicacies</span>
                    </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-stone-700 font-sans">
                    <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
                        <i className="fa-solid fa-check text-gold-500 text-sm mt-0.5 shrink-0"></i>
                        <p className="leading-relaxed">Fine dining experience near the hillside view, along with fresh breezes, makes your morning super special.</p>
                    </div>
                    <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
                        <i className="fa-solid fa-check text-gold-500 text-sm mt-0.5 shrink-0"></i>
                        <p className="leading-relaxed">Dinners are made extraordinary with the bonfire and smoky flavors, adding to the exciting nights.</p>
                    </div>
                </div>
            </div>

            
            <div className="bg-[#faf8f5] p-8 sm:p-10 rounded-3xl border border-stone-200 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="200">
                <div className="flex items-center gap-4 mb-6">
                    <div className="w-14 h-14 rounded-full bg-stone-800 text-white flex items-center justify-center text-xl shadow-md">
                        <i className="fa-solid fa-bell-concierge text-lg text-gold-400"></i>
                    </div>
                    <div>
                        <h3 className="font-serif text-2xl text-stone-900 font-normal">Our Guest Amenities Include:</h3>
                        <span className="text-xs uppercase tracking-wider text-gold-600 font-semibold font-sans block">Seamless Comfort & Guidance</span>
                    </div>
                </div>

                <div className="space-y-4 text-xs sm:text-sm text-stone-700 font-sans">
                    <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
                        <i className="fa-solid fa-check text-gold-500 text-sm mt-0.5 shrink-0"></i>
                        <p className="leading-relaxed">Providing you with in-room comfort, including toiletries and Wi-Fi connectivity, without compromising your entertainment options.</p>
                    </div>
                    <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
                        <i className="fa-solid fa-check text-gold-500 text-sm mt-0.5 shrink-0"></i>
                        <p className="leading-relaxed">Parking facilities for both personal vehicles and buses, including safe and secure places.</p>
                    </div>
                    <div className="flex items-start gap-3 bg-white p-4 rounded-2xl border border-stone-200/80 shadow-sm">
                        <i className="fa-solid fa-check text-gold-500 text-sm mt-0.5 shrink-0"></i>
                        <p className="leading-relaxed">For guests' comfort and better guidance, our front desk assistance is always available, making you feel heard and listened to.</p>
                    </div>
                </div>
            </div>

        </div>

    </div>
</section>


<section className="py-24 bg-[#faf8f5] relative overflow-hidden border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Mountain Hospitality </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal mt-2 leading-tight">
                Combining Your Cozy Comfort With Manali Magic – <span className="text-gold-600">See How We Serve</span>
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm font-sans leading-relaxed">
                Dale View Hotel in Simsa village in Manali aims to maintain the setting along with tranquil nature to make it a peaceful setting for your morning and evening dining experience. With the excellent and wonderful room comforts, you can make your Manali stay extra smooth and special.
            </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="100">
                <div className="w-12 h-12 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center text-lg mb-4 shadow-inner">
                    <i className="fa-solid fa-mountain-sun"></i>
                </div>
                <h4 className="font-serif text-lg text-stone-900 font-normal mb-2">Snow Peak Mornings</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    Himalayan side view with the mountain peaks covered with snow can be your morning view every day.
                </p>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="200">
                <div className="w-12 h-12 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center text-lg mb-4 shadow-inner">
                    <i className="fa-solid fa-wind"></i>
                </div>
                <h4 className="font-serif text-lg text-stone-900 font-normal mb-2">Hillside Culinary Breeze</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    The hillside and cold breeze can together make your morning culinary experience extra special and comfortable.
                </p>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="300">
                <div className="w-12 h-12 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center text-lg mb-4 shadow-inner">
                    <i className="fa-solid fa-music"></i>
                </div>
                <h4 className="font-serif text-lg text-stone-900 font-normal mb-2">Unforgettable Evenings</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    With the celebratory environment and surroundings in our boutique hotel in Manali, your evenings can be unforgettable, including soft, rhythmic music.
                </p>
            </div>

            <div className="bg-white p-7 rounded-3xl border border-stone-200/80 shadow-sm hover-lift" data-aos="fade-up" data-aos-delay="400">
                <div className="w-12 h-12 rounded-full bg-gold-50 text-gold-600 flex items-center justify-center text-lg mb-4 shadow-inner">
                    <i className="fa-solid fa-fire-burner"></i>
                </div>
                <h4 className="font-serif text-lg text-stone-900 font-normal mb-2">Show-Stopping Flavors</h4>
                <p className="text-xs sm:text-sm text-stone-600 leading-relaxed font-sans">
                    Also, different freshly prepared Himalayan specials, along with North Indian delicacies, are the real show-stopping moments.
                </p>
            </div>

        </div>

    </div>
</section>


<section className="py-20 bg-[#111417] text-white relative">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 text-center" data-aos="fade-up">
            <div className="space-y-2 border-r border-stone-800/80 last:border-none">
                <div className="font-serif text-4xl sm:text-6xl text-gold-400 font-normal">32</div>
                <div className="text-xs uppercase tracking-wider text-stone-300 font-sans font-bold">Hilltop Keys</div>
                <p className="text-[11px] text-stone-500">18 Superior • 12 Orchard • 2 Deluxe</p>
            </div>
            <div className="space-y-2 border-r border-stone-800/80 last:border-none">
                <div className="font-serif text-4xl sm:text-6xl text-gold-400 font-normal">330</div>
                <div className="text-xs uppercase tracking-wider text-stone-300 font-sans font-bold">Sq. Ft. / Room</div>
                <p className="text-[11px] text-stone-500">Uniform Spacious Dimensions</p>
            </div>
            <div className="space-y-2 border-r border-stone-800/80 last:border-none">
                <div className="font-serif text-4xl sm:text-6xl text-gold-400 font-normal">96</div>
                <div className="text-xs uppercase tracking-wider text-stone-300 font-sans font-bold">Max Adult Pax</div>
                <p className="text-[11px] text-stone-500">Seamless Triple Sharing</p>
            </div>
            <div className="space-y-2">
                <div className="font-serif text-4xl sm:text-6xl text-gold-400 font-normal">24/7</div>
                <div className="text-xs uppercase tracking-wider text-stone-300 font-sans font-bold">Desk & Dining</div>
                <p className="text-[11px] text-stone-500">Always Available Support</p>
            </div>
        </div>
    </div>
</section>


<section className="py-24 bg-white relative">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-2xl mx-auto mb-16" data-aos="fade-up">
            <span className="text-gold-500 font-condensed text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2">
                Dedicated Hospitality Team </span>
            <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal mt-2">
                Your Hosts at Dale View
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-500 text-xs sm:text-sm">
                Direct points of contact for personal reservations, travel agent B2B contracting, and corporate offsite coordination.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            
            
            <div className="bg-[#faf8f5] border border-stone-200 rounded-3xl p-8 hover-lift shadow-sm relative overflow-hidden" data-aos="fade-up" data-aos-delay="100">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-gold-500 to-gold-600 text-white flex items-center justify-center text-xl font-serif font-bold shadow-md">
                        <i className="fa-solid fa-hotel text-lg"></i>
                    </div>
                    <div>
                        <h3 className="font-serif text-2xl text-stone-900 font-normal">Reservations Desk</h3>
                        <span className="text-xs uppercase tracking-wider text-gold-600 font-semibold font-sans block">Direct Bookings & B2B Contracting</span>
                    </div>
                </div>

                <p className="text-stone-500 text-xs sm:text-sm leading-relaxed mb-6">
                    Direct point of contact for room allocations, travel trade partner contracts, net rate sheets, and customized season packages for agents & corporate accounts.
                </p>

                <div className="pt-4 border-t border-stone-200/80 space-y-2.5 text-xs text-stone-700">
                    <div className="flex items-center gap-2.5">
                        <i className="fa-solid fa-phone text-gold-500"></i>
                        <a href="tel:+916284106536" className="font-medium hover:text-gold-600 transition-colors">+91 62841 06536</a>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <i className="fa-regular fa-envelope text-gold-500"></i>
                        <a href="mailto:daleviewhotel@gmail.com" className="hover:text-gold-600 transition-colors">daleviewhotel@gmail.com</a>
                    </div>
                </div>

                <div className="mt-6">
                    <a href="https://wa.me/916284106536?text=Hi,%20I%20want%20to%20discuss%20a%20booking%20at%20Hotel%20Dale%20View" target="_blank" className="w-full bg-[#181d22] hover:bg-gold-500 text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full flex items-center justify-center gap-2 transition-colors">
                        <i className="fa-brands fa-whatsapp text-emerald-400"></i>
                        <span>Chat on WhatsApp</span>
                    </a>
                </div>
            </div>

            
            <div className="bg-[#faf8f5] border border-stone-200 rounded-3xl p-8 hover-lift shadow-sm relative overflow-hidden" data-aos="fade-up" data-aos-delay="200">
                <div className="flex items-center gap-4 mb-5">
                    <div className="w-14 h-14 rounded-full bg-stone-800 text-white flex items-center justify-center text-xl font-serif font-bold shadow-md">
                        <i className="fa-solid fa-bell-concierge text-lg text-gold-400"></i>
                    </div>
                    <div>
                        <h3 className="font-serif text-2xl text-stone-900 font-normal">Front Desk & Operations</h3>
                        <span className="text-xs uppercase tracking-wider text-gold-600 font-semibold font-sans block">24/7 Guest Assistance</span>
                    </div>
                </div>

                <p className="text-stone-500 text-xs sm:text-sm leading-relaxed mb-6">
                    Round-the-clock front office support for smooth check-ins, hill-view dining orders, gala dinner coordination, bus parking logistics, and sightseeing cabs.
                </p>

                <div className="pt-4 border-t border-stone-200/80 space-y-2.5 text-xs text-stone-700">
                    <div className="flex items-center gap-2.5">
                        <i className="fa-solid fa-phone text-gold-500"></i>
                        <a href="tel:+916284106536" className="font-medium hover:text-gold-600 transition-colors">+91 62841 06536</a>
                    </div>
                    <div className="flex items-center gap-2.5">
                        <i className="fa-regular fa-envelope text-gold-500"></i>
                        <a href="mailto:daleviewhotel@gmail.com" className="hover:text-gold-600 transition-colors">daleviewhotel@gmail.com</a>
                    </div>
                </div>

                <div className="mt-6">
                    <Link href="/contact" className="w-full bg-[#181d22] hover:bg-gold-500 text-white text-xs font-semibold uppercase tracking-wider py-3 rounded-full flex items-center justify-center gap-2 transition-colors" />
                        <i className="fa-solid fa-location-dot text-gold-400"></i>
                        <span>Get Directions & Details</span>
                    
                </div>
            </div>

        </div>

    </div>
</section>


<section className="py-20 bg-[#f4efe6] border-y border-stone-200 relative">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            <div className="lg:col-span-7 space-y-5" data-aos="fade-right">
                <span className="text-gold-600 font-condensed text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2">
                    Prime Himalayan Setting </span>
                <h2 className="font-serif text-3xl sm:text-4xl uppercase text-stone-900 font-normal">
                    Getting to Hotel Dale View
                </h2>
                <p className="text-stone-600 text-sm leading-relaxed">
                    <strong>07 Mile, Dale View Hotel By Carlton Suites, Kanyal Road P.O, Chhiyal Rd, Simsa Village, Manali, Himachal Pradesh 175131.</strong>
                </p>
                <div className="space-y-2.5 text-xs text-stone-600">
                    <div className="flex items-center gap-2"><i className="fa-solid fa-location-dot text-gold-600"></i> 10-15 minutes from central Manali / Mall Road (5.2 km)</div>
                    <div className="flex items-center gap-2"><i className="fa-solid fa-car text-gold-600"></i> Direct motorable road with spacious on-site parking for cars & tour buses</div>
                    <div className="flex items-center gap-2"><i className="fa-solid fa-mountain text-gold-600"></i> Easy access to Solang Valley, Atal Tunnel, and Naggar Castle</div>
                </div>
                <div className="pt-3">
                    <a href="https://maps.google.com/?q=Hotel+Dale+View+Manali" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-stone-900 hover:bg-gold-500 text-white font-sans font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-full transition-all shadow-md">
                        <span>Open In Google Maps</span>
                        <i className="fa-solid fa-arrow-up-right-from-square text-[10px]"></i>
                    </a>
                </div>
            </div>

            <div className="lg:col-span-5" data-aos="fade-left">
                <div className="rounded-3xl border-8 border-white shadow-2xl overflow-hidden aspect-[4/3]">
                    <img src="/assets/images/real/hotel_client_7.jpg" alt="Kanyal Road Heights" className="w-full h-full object-cover" style={{ "objectPosition": "50% 12%" }} />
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
                Common questions about room bookings, location distance, quotes, and amenities at Hotel Dale View Manali.
            </p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            
            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Should I make the room bookings in advance or not?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, you can make advance room bookings to prevent any inconvenience during your move-in time, providing you with a comfortable stay experience.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Do you accept urgent room bookings or not?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, we do provide urgent room bookings if you contact us directly on our provided numbers.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Can I get the free quote before booking the rooms in your hotel?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, you can check the free room booking quote online, or contact us directly as well to get the free room quotes before making bookings.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What is the right time to contact your team members for room booking?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    You can contact our team members between 10:00 am and 8:00 pm to get everything answered precisely regarding your specific doubt.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Are room heaters available in each room or not?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, room heaters are available; however, they might charge you separately in your overall booking cost.
                </div>
            </details>

            
            <details className="group bg-[#faf8f5] border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>How far is your hotel from Mall Road?</span>
                    <span className="w-8 h-8 rounded-full bg-white border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Our hotel is 5.2 km away from Mall Road, requiring a 10-minute drive and eventually taking you to the breathtaking beauty of our Himalayan ranges and ridges.
                </div>
            </details>

        </div>

    </div>
</section>


    </>
  );
}
