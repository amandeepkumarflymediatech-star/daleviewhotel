'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function DestinationWeddingPageView() {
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

  const handleSpecialFormSubmit = async (
    e: React.FormEvent<HTMLFormElement>,
    kind: 'college' | 'corporate' | 'wedding' | 'special-day'
  ) => {
    e.preventDefault();
    const form = e.currentTarget;
    const ids = {
      college: { btn: 'collegeSubmitBtn', status: 'collegeFormStatus', loading: 'Submitting Request...', okTitle: 'Request Sent!', okMsg: 'Your college group booking enquiry has been received. Our group coordinator will contact you shortly.' },
      corporate: { btn: 'corporateSubmitBtn', status: 'corporateFormStatus', loading: 'Submitting Request...', okTitle: 'Success!', okMsg: 'Your corporate request has been received. Our sales desk will share the official proposal shortly.' },
      wedding: { btn: 'weddingSubmitBtn', status: 'weddingFormStatus', loading: 'Submitting Wedding Request...', okTitle: 'Congratulations!', okMsg: 'Your wedding inquiry has been submitted. Our event planner will call you shortly.' },
      'special-day': { btn: 'specialDaySubmitBtn', status: 'specialDayFormStatus', loading: 'Booking Your Celebration...', okTitle: 'Celebration Reserved!', okMsg: 'Your special day request has been received. Our concierge will call you to finalize the surprises.' },
    }[kind];

    const btn = document.getElementById(ids.btn) as HTMLButtonElement | null;
    const status = document.getElementById(ids.status);

    const turnstileInput = form.querySelector('input[name="cf-turnstile-response"]') as HTMLInputElement | null;
    if (turnstileInput && !turnstileInput.value.trim()) {
      if (status) {
        status.classList.remove('hidden');
        status.className = 'mt-3 text-center text-xs p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 font-medium';
        status.textContent = 'Please complete the security verification above before submitting.';
      }
      return;
    }

    const originalText = btn?.innerHTML || '';
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = ids.loading;
    }
    if (status) status.className = 'hidden';

    const formData = new FormData(form);
    if (kind === 'college') {
      formData.set('message', `[College: ${formData.get('college_name')} | Buses: ${formData.get('bus_count')}] - ${formData.get('message')}`);
    } else if (kind === 'corporate') {
      formData.set('message', `[Company: ${formData.get('company_name')} | GST: ${formData.get('gst_required')}] - ${formData.get('message')}`);
    } else if (kind === 'special-day') {
      formData.set('message', `[Occasion: ${formData.get('occasion_type')} | Add-on: ${formData.get('addon')}] - ${formData.get('message')}`);
    }

    try {
      const res = await fetch('/api/enquiry', { method: 'POST', body: formData });
      const data = (await res.json()) as { status: string; message?: string };
      if (status) {
        status.classList.remove('hidden');
        if (data.status === 'success') {
          status.className = 'mt-3 text-center text-xs p-3 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-800 font-medium';
          status.innerHTML = `<strong>${ids.okTitle}</strong> ${data.message || ids.okMsg}`;
          form.reset();
        } else {
          status.className = 'mt-3 text-center text-xs p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 font-medium';
          status.innerHTML = data.message || 'Something went wrong. Please call +91 62841 06536 directly.';
          form.dispatchEvent(new Event('turnstile-reset'));
        }
      }
    } catch {
      form.dispatchEvent(new Event('turnstile-reset'));
      if (status) {
        status.classList.remove('hidden');
        status.className = 'mt-3 text-center text-xs p-3 rounded-xl bg-rose-50 border border-rose-300 text-rose-800 font-medium';
        status.innerHTML = 'Unable to send inquiry online. Please call +91 62841 06536 directly.';
      }
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = originalText;
      }
    }
  };

  return (
    <>

<div className="relative py-24 lg:py-32 bg-[#111518] overflow-hidden">
    <div className="absolute inset-0 z-0 opacity-55">
        <img src="/assets/images/night_gala_luxury.jpg" alt="Destination Wedding at Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Sacred Celebrations 7,000 Ft Above The Clouds </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase leading-tight tracking-wide">
            Destination Wedding in Manali
        </h1>
        <p className="max-w-3xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Where your forever begins amidst snow-clad Pir Panjal peaks, secluded apple orchards, and crisp Himalayan breezes. Hotel Dale View by Carlton Suites offers complete 32-suite private resort buyouts for up to 96 residential wedding guests.
        </p>
    </div>
</div>


<section id="wedding-inquiry-top" className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            
            <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
                <div>
                    <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2 mb-2">
                        An Effortless Himalayan Romance </span>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                        Exchange Vows Where Mountains Touch The Sky
                    </h2>
                    <div className="w-16 h-0.5 bg-gold-500 mt-4 mb-5"></div>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
                        Seated quietly along Kanyal Road above Simsa Village, Hotel Dale View removes city noise and chaos. Unlike crowded city banquet halls where multiple families share lobbies, we offer an exclusive full-resort takeover — giving you and your wedding party absolute privacy across all suites, lawns, dining halls, and mountain terraces.
                    </p>
                </div>

                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-crown text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">100% Private</h4>
                        <span className="text-[10px] text-stone-500">Full Resort Buyout</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-hotel text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">32 Suites</h4>
                        <span className="text-[10px] text-stone-500">330 Sq. Ft. King Beds</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-users text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">96 Pax</h4>
                        <span className="text-[10px] text-stone-500">Triple Sharing Comfort</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-bus text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Bus Parking</h4>
                        <span className="text-[10px] text-stone-500">Volvo Bay & Drivers</span>
                    </div>
                </div>

                
                <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-2xl">
                    <h4 className="text-gold-700 font-sans text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                        <i className="fa-solid fa-phone"></i> Dedicated Wedding Concierge Desk
                    </h4>
                    <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                        Planning across cities? Our resident wedding coordinator manages everything on-ground. Call directly at <a href="tel:+916284106536" className="font-bold text-stone-900 underline hover:text-gold-600">+91 62841 06536</a> for immediate open calendar dates, tailored decor consultation, and guest packages.
                    </p>
                </div>
            </div>

            
            <div className="lg:col-span-5 bg-white border border-stone-200/90 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)]" data-aos="fade-left">
                <div className="text-center mb-6">
                    <span className="text-gold-600 font-sans text-[11px] uppercase tracking-[0.2em] font-bold">2026 / 2027 Inquiries Open</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Check Wedding Dates</h3>
                    <p className="text-stone-500 text-xs mt-1">Receive official wedding deck & custom proposal within 4 hours</p>
                </div>

                <form id="destinationWeddingForm" className="space-y-4" onSubmit={(e) => handleSpecialFormSubmit(e, "wedding")}>
                    <input type="hidden" name="enquiry_type" defaultValue="Destination Wedding Enquiry" />
                    <input type="hidden" name="source_page" defaultValue="Destination Wedding in Manali Page" />
                    <input type="hidden" name="room_type" defaultValue="Full Hotel Wedding Buyout (32 Rooms)" />

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Bride / Groom / Organizer Name *</label>
                        <input type="text" name="name" required placeholder="e.g. Priya Sharma & Rohit Verma" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Email Address</label>
                            <input type="email" name="email" placeholder="priya@example.com" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Wedding Check-In *</label>
                            <input type="date" name="checkin_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Wedding Check-Out *</label>
                            <input type="date" name="checkout_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Estimated Wedding Guests</label>
                        <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="75-96 Guests (Full Resort Buyout)">
                            <option value="30-50 Guests (Intimate Gathering)">30 - 50 Guests (Intimate Gathering)</option>
                            <option value="50-75 Guests">50 - 75 Guests</option>
                            <option value="75-96 Guests (Full Resort Buyout)">75 - 96 Guests (Full Hotel Buyout)</option>
                            <option value="More than 96 Guests">More than 96 Guests (Multi-Property)</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Wedding Vision & Special Notes</label>
                        <textarea name="message" rows={2} placeholder="Mehendi, Sangeet, Mandap decor, Jain/Veg catering, Bonfire DJ night..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans resize-none"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" id="weddingSubmitBtn" className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-gold-500/25 transition-all cursor-pointer">
                        Check Wedding Dates & Request Proposal
                    </button>

                    <div id="weddingFormStatus" className="text-center text-xs mt-2 hidden"></div>
                </form>
            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                A Three-Day Fairytale in the Clouds </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Your Multi-Day Wedding Celebration, Curated
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Experience seamless flow from ceremony to ceremony. Our multi-tiered indoor and outdoor spaces allow you to host distinct events across your wedding weekend.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="h-52 relative overflow-hidden">
                        <img src="/assets/images/gallery_apple_orchard.jpg" alt="Mehendi & Haldi in Apple Orchards Manali" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-stone-950/70 backdrop-blur-md px-3 py-1 rounded-full text-gold-400 text-[10px] font-bold uppercase tracking-wider">
                            Day 1: Afternoon
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="font-serif text-xl text-stone-900 font-normal">Haldi & Mehendi in the Orchards</h3>
                        <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                            Bask in golden mountain sunshine amidst apple trees, marigold decor, traditional folk music, and fresh welcome drinks.
                        </p>
                    </div>
                </div>
                <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>Orchard Lawn</span>
                    <span className="text-gold-600 font-bold">Sunny Alpine Glow</span>
                </div>
            </div>

            
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="h-52 relative overflow-hidden">
                        <img src="/assets/images/gallery_bonfire.jpg" alt="Sangeet Night with Bonfire and DJ in Manali" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-stone-950/70 backdrop-blur-md px-3 py-1 rounded-full text-gold-400 text-[10px] font-bold uppercase tracking-wider">
                            Day 1: Evening
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="font-serif text-xl text-stone-900 font-normal">Sangeet, Bonfire & DJ Night</h3>
                        <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                            Dance the night away beneath a canopy of stars. High-voltage DJ acoustics, crackling terrace bonfires, and barbecue cookouts.
                        </p>
                    </div>
                </div>
                <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>Open-Air Terrace</span>
                    <span className="text-gold-600 font-bold">Starry Bistro Lights</span>
                </div>
            </div>

            
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="h-52 relative overflow-hidden">
                        <img src="/assets/images/real/hotel_client_2.jpg" alt="Mountain Mandap Wedding Vows Manali" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-stone-950/70 backdrop-blur-md px-3 py-1 rounded-full text-gold-400 text-[10px] font-bold uppercase tracking-wider">
                            Day 2: Auspicious Pheras
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="font-serif text-xl text-stone-900 font-normal">The Himalayan Mandap</h3>
                        <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                            Sacred vows with an unobstructed panoramic backdrop of snow-capped peaks. Grand floral arches, shehnai acoustics, and epic photo angles.
                        </p>
                    </div>
                </div>
                <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>Grand Front Lawn</span>
                    <span className="text-gold-600 font-bold">Snow Peak Panorama</span>
                </div>
            </div>

            
            <div className="bg-white rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="h-52 relative overflow-hidden">
                        <img src="/assets/images/gallery_food_spread.jpg" alt="Wedding Gala Feast & Royal Dining Manali" className="w-full h-full object-cover" />
                        <div className="absolute top-3 left-3 bg-stone-950/70 backdrop-blur-md px-3 py-1 rounded-full text-gold-400 text-[10px] font-bold uppercase tracking-wider">
                            Day 2: Royal Reception
                        </div>
                    </div>
                    <div className="p-6">
                        <h3 className="font-serif text-xl text-stone-900 font-normal">Royal Gala Feast & Dham</h3>
                        <p className="text-stone-600 text-xs mt-2 leading-relaxed">
                            Celebrate your union with traditional Himachali Dham, royal North Indian curries, multi-tier wedding cakes, and pure Jain food counters.
                        </p>
                    </div>
                </div>
                <div className="p-6 pt-0 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>Dining Banquet</span>
                    <span className="text-gold-600 font-bold">96 Pax Capacity</span>
                </div>
            </div>
        </div>

    </div>
</section>


<section className="py-20 sm:py-24 bg-white border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Designed for Flawless Flow </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Versatile Wedding Spaces & Specs
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Explore the dedicated venues across the property, tailored for intimate ceremonies and vibrant parties.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-[#faf8f5] rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div className="h-48 overflow-hidden">
                    <img src="/assets/images/real/hotel_client_6.jpg" alt="The Snow-View Mandap Lawn" className="w-full h-full object-cover" />
                </div>
                <div className="p-6 space-y-3">
                    <div className="text-xs uppercase tracking-wider text-gold-600 font-bold font-sans">Outdoor Ceremony Space</div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal">The Snow-View Mandap Lawn</h3>
                    <p className="text-stone-600 text-xs leading-relaxed">
                        Unobstructed vistas of Pir Panjal mountain peaks, lush manicured grass, and natural floral borders. Perfect for day pheras and high-altitude photography.
                    </p>
                    <div className="border-t border-stone-200 pt-3 text-xs text-stone-700 font-sans space-y-1">
                        <div><strong>Capacity:</strong> Up to 120 Guests</div>
                        <div><strong>Best For:</strong> Vows, Mandap, Haldi & Photo Shoots</div>
                    </div>
                </div>
                <div className="p-6 pt-0">
                    <a href="#wedding-inquiry-top" className="text-xs text-gold-700 font-bold uppercase tracking-wider hover:text-gold-600 flex items-center gap-1.5">
                        Inquire For Dates <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>

            
            <div className="bg-[#faf8f5] rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div className="h-48 overflow-hidden">
                    <img src="/assets/images/night_gala.jpg" alt="The Starry Sangeet Terrace" className="w-full h-full object-cover" />
                </div>
                <div className="p-6 space-y-3">
                    <div className="text-xs uppercase tracking-wider text-gold-600 font-bold font-sans">Evening Party Deck</div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal">The Starry Sangeet Terrace</h3>
                    <p className="text-stone-600 text-xs leading-relaxed">
                        Elevated open terrace with bistro fairy lights, built-in acoustic sound infrastructure, crackling live bonfire hearth, and live barbecue counters.
                    </p>
                    <div className="border-t border-stone-200 pt-3 text-xs text-stone-700 font-sans space-y-1">
                        <div><strong>Capacity:</strong> Up to 100 Guests</div>
                        <div><strong>Best For:</strong> Sangeet, DJ Cocktails, Bonfire & Cake Cutting</div>
                    </div>
                </div>
                <div className="p-6 pt-0">
                    <a href="#wedding-inquiry-top" className="text-xs text-gold-700 font-bold uppercase tracking-wider hover:text-gold-600 flex items-center gap-1.5">
                        Inquire For Dates <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>

            
            <div className="bg-[#faf8f5] rounded-3xl overflow-hidden border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div className="h-48 overflow-hidden">
                    <img src="/assets/images/real/hotel_client_15.jpg" alt="The Royal Banquet & Dining Hall" className="w-full h-full object-cover" />
                </div>
                <div className="p-6 space-y-3">
                    <div className="text-xs uppercase tracking-wider text-gold-600 font-bold font-sans">Indoor Fine Dining</div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal">The Royal Banquet & Dining Hall</h3>
                    <p className="text-stone-600 text-xs leading-relaxed">
                        Warm wooden interiors with hill-view picture windows. Climate-controlled comfort for royal reception buffets, traditional sitting feasts, and family gatherings.
                    </p>
                    <div className="border-t border-stone-200 pt-3 text-xs text-stone-700 font-sans space-y-1">
                        <div><strong>Capacity:</strong> 96 Seated Dining Pax</div>
                        <div><strong>Best For:</strong> Himachali Dham, Gala Buffets & Late-Night Teas</div>
                    </div>
                </div>
                <div className="p-6 pt-0">
                    <a href="#wedding-inquiry-top" className="text-xs text-gold-700 font-bold uppercase tracking-wider hover:text-gold-600 flex items-center gap-1.5">
                        Inquire For Dates <i className="fa-solid fa-arrow-right text-[10px]"></i>
                    </a>
                </div>
            </div>
        </div>

    </div>
</section>


<section className="py-20 sm:py-24 bg-[#f8f6f0] border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Zero-Stress Destination Weddings </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Planning Across Miles Has Never Been This Seamless
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Planning a mountain wedding from another state can feel overwhelming. We eliminate the guesswork with on-ground mastery.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm hover-lift">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-xl mb-4">
                    <i className="fa-solid fa-user-tie"></i>
                </div>
                <h4 className="font-serif text-xl text-stone-900 font-normal mb-2">In-House Wedding Concierge</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                    A senior event liaison on-site coordinates timing, vendor deliveries, room keys, and ceremony decor so you can stay fully present.
                </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm hover-lift">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-xl mb-4">
                    <i className="fa-solid fa-utensils"></i>
                </div>
                <h4 className="font-serif text-xl text-stone-900 font-normal mb-2">Master Culinary Teams</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                    Custom menus including pure Jain dishes (no onion/garlic), traditional Himachali Dham, royal Mughlai curries, and multi-tier wedding cakes.
                </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm hover-lift">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-xl mb-4">
                    <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h4 className="font-serif text-xl text-stone-900 font-normal mb-2">24/7 Security & Privacy</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                    Complete campus monitoring, 24/7 CCTV, gated access, and security personnel ensuring total safety for jewelry and wedding belongings.
                </p>
            </div>

            <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm hover-lift">
                <div className="w-12 h-12 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-xl mb-4">
                    <i className="fa-solid fa-bus-simple"></i>
                </div>
                <h4 className="font-serif text-xl text-stone-900 font-normal mb-2">Volvo Bay & Driver Lodging</h4>
                <p className="text-stone-600 text-xs leading-relaxed">
                    Dedicated parking for full-sized 45-seater tourist coaches on Kanyal Road, along with driver dormitories and meals.
                </p>
            </div>
        </div>
    </div>
</section>


<section className="py-20 sm:py-24 bg-white border-t border-stone-200/80">
    <div className="max-w-6xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Transparent Process </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Your 3-Step Journey to Dale View
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Clear, high-touch support without pressure. We guide you from date selection to the wedding send-off.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 bg-[#faf8f5] rounded-3xl border border-stone-200/80 shadow-sm text-center relative hover-lift">
                <div className="w-12 h-12 rounded-full bg-gold-600 text-white font-serif text-xl font-bold flex items-center justify-center mx-auto mb-5">
                    1
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-2">Check Dates & Pricing</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Submit our brief inquiry form. Within 4 hours, our senior wedding specialist shares the customized pricing guide, package options, and open calendar dates.
                </p>
            </div>

            <div className="p-8 bg-[#faf8f5] rounded-3xl border border-stone-200/80 shadow-sm text-center relative hover-lift">
                <div className="w-12 h-12 rounded-full bg-gold-600 text-white font-serif text-xl font-bold flex items-center justify-center mx-auto mb-5">
                    2
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-2">Video or In-Person Tour</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Walk through the lawns, terraces, and suites via our live video walkthrough with the manager, or schedule an in-person tasting and site visit in Manali.
                </p>
            </div>

            <div className="p-8 bg-[#faf8f5] rounded-3xl border border-stone-200/80 shadow-sm text-center relative hover-lift">
                <div className="w-12 h-12 rounded-full bg-gold-600 text-white font-serif text-xl font-bold flex items-center justify-center mx-auto mb-5">
                    3
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-2">Hold Dates & Celebrate</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Lock your dream wedding dates with a simple, transparent contract. Our team begins curating menus, floor plans, and vendor setup schedules immediately.
                </p>
            </div>
        </div>
    </div>
</section>


<section className="py-20 bg-[#f8f6f0] border-t border-stone-200/80">
    <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Answers to Your Questions </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal uppercase">
                Destination Wedding FAQs
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm">Everything you need to know about planning your dream mountain wedding at Hotel Dale View.</p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>How many guests can stay at Hotel Dale View for a destination wedding?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Our hotel offers 32 spacious 330 sq. ft. suites. With comfortable triple-sharing options, we comfortably accommodate up to 96 residential wedding guests under one roof.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Can we book the entire hotel exclusively for our wedding party?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, we provide full resort buyout options so that you and your guests enjoy 100% private access to all suites, lawns, restaurant, and outdoor terraces without outside disturbance.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Do you provide pure vegetarian and Jain catering for weddings?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, our in-house master chefs have extensive experience curating specialized Jain food (no onion, no garlic), authentic Himachali Dham, North Indian, and multi-cuisine gala buffets.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is bus parking and driver lodging available at the venue?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, we have dedicated secure on-site parking for large tourist buses and traveler coaches on Kanyal Road, as well as driver rest facilities.
                </div>
            </details>
        </div>

    </div>
</section>


<section className="py-16 bg-[#181d22] text-white relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            2026 / 2027 Wedding Reservations </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal uppercase mt-2">
            Let’s Start Planning Your Destination Wedding
        </h3>
        <p className="text-stone-300 text-xs sm:text-sm max-w-xl mx-auto mt-3 leading-relaxed">
            Key wedding dates for 2026/2027 are booking up fast. Request our transparent wedding deck and secure your preferred dates today.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="#wedding-inquiry-top" className="px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-stone-950 font-sans text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all shadow-lg shadow-gold-500/25">
                Check Dates & Request Deck
            </a>
            <a href="tel:+916284106536" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs uppercase tracking-[0.2em] font-medium rounded-full transition-all">
                <i className="fa-solid fa-phone mr-1.5"></i> Call +91 62841 06536
            </a>
        </div>
    </div>
</section>


    </>
  );
}
