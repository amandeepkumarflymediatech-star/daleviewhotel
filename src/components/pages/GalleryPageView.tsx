'use client';

import React, { useState } from 'react';
import { useSite } from '@/components/SiteContext';

export function GalleryPageView() {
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
  const [galleryFilter, setGalleryFilter] = useState<string>('all');

  return (
    <>

<div className="relative py-28 lg:py-36 bg-[#0a0d0f] overflow-hidden">
    <div className="absolute inset-0 z-0">
        <img src="/assets/images/real/hotel_client_6.jpg" alt="Gallery Dale View" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d0f] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Visual & Motion Showcase </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            Resort Gallery & Videos
        </h1>
        <p className="max-w-2xl mx-auto text-stone-200 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Perched on the upper heights along Kanyal Road. Explore authentic photos and live video tours of our rooms, apple orchard panoramas, restaurant, and gala celebrations.
        </p>
    </div>
</div>


<section className="py-24 bg-[#faf8f5]">
    <div className="max-w-7xl mx-auto px-6">
        
        
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14" data-aos="fade-up">
            <button onClick={() => { setGalleryFilter('all') }} className={`gallery-filter-btn ${galleryFilter === 'all' ? 'bg-gold-500 text-white border-gold-500 shadow-md' : 'bg-white text-stone-700 border-stone-200'} px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider    transition-all`} data-filter="all">All Media</button>
            <button onClick={() => { setGalleryFilter('videos') }} className={`gallery-filter-btn ${galleryFilter === 'videos' ? 'bg-gold-500 text-white border-gold-500 shadow-md' : 'bg-white text-stone-700 border-stone-200'} px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider   hover:text-stone-900 border  transition-all shadow-sm`} data-filter="videos">▶ Video Tours (6 Reels)</button>
            <button onClick={() => { setGalleryFilter('exterior') }} className={`gallery-filter-btn ${galleryFilter === 'exterior' ? 'bg-gold-500 text-white border-gold-500 shadow-md' : 'bg-white text-stone-700 border-stone-200'} px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider   hover:text-stone-900 border  transition-all shadow-sm`} data-filter="exterior">Exterior & Valley Views</button>
            <button onClick={() => { setGalleryFilter('rooms') }} className={`gallery-filter-btn ${galleryFilter === 'rooms' ? 'bg-gold-500 text-white border-gold-500 shadow-md' : 'bg-white text-stone-700 border-stone-200'} px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider   hover:text-stone-900 border  transition-all shadow-sm`} data-filter="rooms">Rooms & Balconies</button>
            <button onClick={() => { setGalleryFilter('dining') }} className={`gallery-filter-btn ${galleryFilter === 'dining' ? 'bg-gold-500 text-white border-gold-500 shadow-md' : 'bg-white text-stone-700 border-stone-200'} px-6 py-2.5 rounded-full text-xs font-sans font-bold uppercase tracking-wider   hover:text-stone-900 border  transition-all shadow-sm`} data-filter="dining">Dining & Gala Evenings</button>
        </div>

        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7" id="gallery-container">
            
            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('/assets/videos/hotel_video_1.mp4') }} data-aos="fade-up">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_1.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 1</span>
                    <h4 className="font-serif text-lg text-white mt-1">Morning Clouds & Valley View</h4>
                </div>
            </div>

            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('/assets/videos/hotel_video_2.mp4') }} data-aos="fade-up" data-aos-delay="50">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_2.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 2</span>
                    <h4 className="font-serif text-lg text-white mt-1">330 Sq. Ft. Suite & Balcony Walkthrough</h4>
                </div>
            </div>

            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('/assets/videos/hotel_video_3.mp4') }} data-aos="fade-up" data-aos-delay="100">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_3.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 3</span>
                    <h4 className="font-serif text-lg text-white mt-1">Night Gala Dinner & Live Bonfire</h4>
                </div>
            </div>

            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('/assets/videos/hotel_video_4.mp4') }} data-aos="fade-up" data-aos-delay="150">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_4.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 4</span>
                    <h4 className="font-serif text-lg text-white mt-1">Apple Orchard Canopy Panorama</h4>
                </div>
            </div>

            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('//assets/videos/hotel_video_1.mp4') }} data-aos="fade-up" data-aos-delay="200">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_1.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 5</span>
                    <h4 className="font-serif text-lg text-white mt-1">Full HD Cinematic Resort Showcase</h4>
                </div>
            </div>

            
            <div className={`gallery-item videos zoom-img-container rounded-3xl border-4 border-white aspect-[9/16] sm:aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-lg bg-black ${galleryFilter === 'all' || galleryFilter === 'videos' ? '' : 'hidden'}`} onClick={() => { openVideoModal('//assets/videos/hotel_video_2.mp4') }} data-aos="fade-up" data-aos-delay="250">
                <video muted loop playsInline className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity">
                    <source src="/assets/videos/hotel_video_2.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/30 pointer-events-none"></div>
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-full bg-gold-500 text-stone-950 flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform">
                        <i className="fa-solid fa-play text-base ml-1"></i>
                    </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <span className="text-[10px] uppercase tracking-wider bg-red-600 px-2.5 py-0.5 rounded font-bold">Video Reel 6</span>
                    <h4 className="font-serif text-lg text-white mt-1">Scenic Valley Approach & Arrival</h4>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_6.jpg', 'Hotel Dale View Manali - Full Resort & Valley Panorama') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_6.jpg" alt="Dale View Exterior" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_5.jpg', 'Dale View Architecture & Balconies') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_5.jpg" alt="Hotel Architecture" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_2.jpg', 'Hotel Dale View Exterior Daytime Facade') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_2.jpg" alt="Hotel Exterior Facade" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_7.jpg', 'Mountain Heights along Kanyal Road') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_7.jpg" alt="Mountain Heights" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_3.jpg', 'Hilltop Approach Road & Simsa Village') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_3.jpg" alt="Hilltop Approach Road" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_4.jpg', 'Hotel Dale View Grounds & Pine Trees') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_4.jpg" alt="Grounds and Pine Trees" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_1.jpg', 'Hotel Dale View Entrance & Lobby Foyer') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_1.jpg" alt="Entrance and Lobby" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item exterior zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'exterior' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_8.jpg', 'Reception Lounge & Guest Concierge Desk') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_8.jpg" alt="Reception Lounge" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_9.jpg', 'Hotel Dale View Guest Floor Corridor') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_9.jpg" alt="Guest Floor Corridor" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_10.jpg', 'Superior Mountain Room Interior (330 Sq. Ft.)') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_10.jpg" alt="Superior Room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_11.jpg', 'Apple Orchard View Premium Suite (330 Sq. Ft.)') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_11.jpg" alt="Apple Orchard Room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_12.jpg', 'Room Sitting Area with Valley View') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_12.jpg" alt="Room Sitting Area" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_13.jpg', 'Deluxe Luxury Room Setup (Limited 2 Keys)') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_13.jpg" alt="Deluxe Room" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item rooms zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'rooms' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_14.jpg', 'Private Balcony Opening to Snow Peaks') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_14.jpg" alt="Balcony View" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item dining zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'dining' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_15.jpg', 'Hill-View Dining Hall (24/7 Service)') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_15.jpg" alt="Dining Hall" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

            
            <div className={`gallery-item dining zoom-img-container rounded-3xl border-4 border-white aspect-[4/3] overflow-hidden group cursor-pointer relative shadow-md hover-lift ${galleryFilter === 'all' || galleryFilter === 'dining' ? '' : 'hidden'}`} onClick={() => { openLightbox('/assets/images/real/hotel_client_16.jpg', 'Evening Gala Dinner Vibes & Lighting') }} data-aos="fade-up">
                <img src="/assets/images/real/hotel_client_16.jpg" alt="Gala Atmosphere" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-xs font-sans font-semibold uppercase tracking-wider text-white bg-black/70 px-4 py-2 rounded-full border border-white/20"><i className="fa-solid fa-magnifying-glass mr-1.5 text-gold-400"></i> View Photo</span>
                </div>
            </div>

        </div>

        
        <div className="mt-20 bg-gradient-to-r from-[#181d22] to-[#111518] text-white p-8 sm:p-12 rounded-3xl border border-white/10 text-center relative overflow-hidden" data-aos="zoom-in">
            <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal uppercase">Want to see live video walkthroughs of your room?</h3>
            <p className="text-stone-300 text-xs sm:text-sm mt-2 max-w-xl mx-auto">
                Connect directly with our reservations desk for live property videos, custom photos, and group series allocations.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4">
                <a href="https://wa.me/916284106536?text=Hi%20Hotel%20Dale%20View,%20please%20send%20me%20live%20room%20videos%20and%20rates." target="_blank" className="bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-all shadow-lg">
                    <i className="fa-brands fa-whatsapp text-sm"></i>
                    <span>Request Live Videos on WhatsApp</span>
                </a>
                <button onClick={() => { openBookingModal('General') }} className="bg-[#c29d59] hover:bg-[#aa8453] text-white text-xs font-semibold uppercase tracking-wider px-7 py-3.5 rounded-full inline-flex items-center gap-2 transition-all shadow-lg">
                    <span>Enquire Availability</span>
                </button>
            </div>
        </div>

    </div>
</section>


    </>
  );
}
