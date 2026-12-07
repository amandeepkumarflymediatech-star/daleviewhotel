'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function CollegeBookingPageView() {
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

<section className="relative bg-[#111518] text-white pt-28 pb-16 lg:pt-36 lg:pb-24 overflow-hidden border-b border-stone-800">
    <div className="absolute inset-0 z-0">
        <img src="/assets/images/gallery_mountain_snow.jpg" alt="College Trips and Student Group Tours at Hotel Dale View Manali" className="w-full h-full object-cover opacity-35" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111518] via-[#111518]/90 to-[#111518]/70"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-transparent to-black/50"></div>
    </div>

    <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            
            
            <div className="lg:col-span-7 space-y-6 pt-2">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/30 text-gold-400 font-sans text-xs uppercase tracking-[0.22em] font-semibold">
                    College Trips, Industrial Visits & Youth Tours </div>
                
                <h1 className="font-serif text-3xl sm:text-5xl xl:text-6xl text-white font-normal leading-[1.15] tracking-wide">
                    Epic Adventures, High Energy DJ Nights & Safe Student Stays
                </h1>

                <p className="text-stone-300 text-sm sm:text-base leading-relaxed font-light max-w-2xl">
                    Give your college batch an unforgettable Himalayan experience at student-friendly budget rates. Featuring 32 spacious suites (up to 96 students on triple sharing), dedicated Volvo bus coach parking on Kanyal Road, 24/7 CCTV surveillance, energetic terrace DJ nights, and hearty unlimited buffets.
                </p>

                
                <div className="grid grid-cols-3 gap-3 pt-2 max-w-xl">
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 text-center">
                        <div className="font-serif text-2xl text-gold-400 font-normal">96 Students</div>
                        <div className="text-[11px] text-stone-300 uppercase tracking-wider font-sans mt-0.5">Capacity (32 Suites)</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 text-center">
                        <div className="font-serif text-2xl text-gold-400 font-normal">DJ & Fire</div>
                        <div className="text-[11px] text-stone-300 uppercase tracking-wider font-sans mt-0.5">Complimentary Gala</div>
                    </div>
                    <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-3.5 text-center">
                        <div className="font-serif text-2xl text-gold-400 font-normal">24/7 CCTV</div>
                        <div className="text-[11px] text-stone-300 uppercase tracking-wider font-sans mt-0.5">Full Campus Safety</div>
                    </div>
                </div>

                
                <div className="pt-2 flex items-center gap-4 text-xs font-sans text-stone-300">
                    <span className="flex items-center gap-2"><i className="fa-solid fa-graduation-cap text-gold-400"></i> Student Group Coordinator:</span>
                    <a href="tel:+916284106536" className="text-white font-bold hover:text-gold-400 transition-colors text-sm underline underline-offset-4 decoration-gold-500/50">+91 62841 06536</a>
                    <span className="text-stone-500 hidden sm:inline">•</span>
                    <span className="text-stone-400 hidden sm:inline">Affordable B2B Rates</span>
                </div>
            </div>

            
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_rgba(0,0,0,0.45)] border border-stone-200">
                <div className="text-center mb-5 border-b border-stone-100 pb-4">
                    <span className="text-gold-600 font-sans text-[11px] uppercase tracking-[0.2em] font-bold">Best Group Rates</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Get Student Group Tariff</h3>
                    <p className="text-stone-600 text-xs mt-1">Direct quote for college batches & faculty organizers</p>
                </div>

                <form id="collegeBookingForm" className="space-y-4" onSubmit={(e) => handleSpecialFormSubmit(e, "college")}>
                    <input type="hidden" name="enquiry_type" defaultValue="College Group Tour Booking" />
                    <input type="hidden" name="source_page" defaultValue="College Booking Page" />

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">College / University Name *</label>
                        <input type="text" name="college_name" required placeholder="e.g. Delhi University / IIT / Chandigarh Univ." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-900 placeholder-stone-500 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Organizer / Faculty Name *</label>
                            <input type="text" name="name" required placeholder="e.g. Prof. Sharma / Student Head" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-900 placeholder-stone-500 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-900 placeholder-stone-500 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Email Address</label>
                            <input type="email" name="email" placeholder="coordinator@college.edu" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3.5 py-2.5 text-stone-900 placeholder-stone-500 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Total Students (Pax)</label>
                            <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-stone-900 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all font-medium" defaultValue="40-60 Students">
                                <option value="20-40 Students">20 - 40 Students (Mini Bus)</option>
                                <option value="40-60 Students">40 - 60 Students (1-2 Volvo Coaches)</option>
                                <option value="60-96 Students (Full Resort Buyout)">60 - 96 Students (Full Resort)</option>
                                <option value="100+ Students">100+ Students (Series)</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Arrival Date *</label>
                            <input type="date" name="checkin_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-stone-900 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Departure Date *</label>
                            <input type="date" name="checkout_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-stone-900 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Meal Preference</label>
                            <select name="room_type" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-stone-900 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all font-medium" defaultValue="MAP Plan (Breakfast + Dinner Buffets)">
                                <option value="MAP Plan (Breakfast + Dinner Buffets)">MAP (Breakfast + Dinner Buffets)</option>
                                <option value="AP Plan (All Meals - B, L, D)">AP (All Meals - B, L, D)</option>
                                <option value="CP Plan (Breakfast Only)">CP (Breakfast Only)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Bus Parking Count</label>
                            <select name="bus_count" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3 py-2 text-stone-900 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all font-medium" defaultValue="1 Coach / Volvo Bus">
                                <option value="1 Coach / Volvo Bus">1 Coach / Volvo Bus</option>
                                <option value="2 Volvo Buses">2 Volvo Buses</option>
                                <option value="3+ Buses / Tempo Travelers">3+ Buses / Travelers</option>
                                <option value="No Bus Parking Needed">No Bus Parking Needed</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-bold mb-1">Activity Requests & Special Notes</label>
                        <textarea name="message" rows={2} placeholder="DJ night timing, bonfire, Solang Valley trips, faculty rooms, girl/boy wing segregation..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-3.5 py-2 text-stone-900 placeholder-stone-500 text-sm focus:border-gold-500 focus:bg-white focus:outline-none transition-all resize-none"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" id="collegeSubmitBtn" className="w-full py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-700 text-stone-950 font-sans text-xs uppercase tracking-[0.2em] font-bold rounded-xl shadow-lg shadow-gold-500/25 transition-all cursor-pointer">
                        Get Student Package Quote
                    </button>

                    <div id="collegeFormStatus" className="hidden text-center text-xs p-3 rounded-xl"></div>
                </form>
            </div>

        </div>
    </div>
</section>


<section className="py-20 sm:py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-gold-600 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Unmatched Energy & Unforgettable Memories </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-stone-900 font-normal uppercase">
                Why Students & Colleges Love Dale View
            </h2>
            <div className="w-20 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                Budget comfort without compromising quality. We give college batches huge rooms, safe premises, incredible music, and delicious unlimited food.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-md hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-compact-disc"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Terrace DJ & Live Bonfire</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                        Dance under open Himalayan skies to high-bass DJ playlists, followed by cozy acoustic bonfire circles with marshmallows and music.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> High-Power Terrace DJ Setup</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Crackling Mountain Bonfires</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Sizzling Barbecue Snacks</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    High Voltage Evenings
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-md hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-people-roof"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Spacious 330 Sq. Ft. Suites</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                        Unlike small dorm rooms, our 32 suites easily accommodate 3 students per room in supreme comfort, with private balconies and 24/7 hot water.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Triple & Quad Sharing Layouts</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Segregated Boys/Girls Wings</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Dedicated Faculty Rooms</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Maximum Room Comfort
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/90 shadow-md hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Safety & Volvo Bus Parking</h3>
                    <p className="text-stone-600 text-sm leading-relaxed">
                        Complete peace of mind for faculty and parents. 24/7 CCTV surveillance, vigilant security guards, on-site Volvo bus parking, and driver dorms.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> 24-Hour CCTV Surveillance</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Secure Coach Bay on Kanyal Rd</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-500 text-[10px]"></i> Driver Stay & Meals Arranged</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    100% Student Security
                </div>
            </div>
        </div>

    </div>
</section>


<section className="py-20 bg-white border-t border-stone-200">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
                <span className="text-gold-600 font-sans text-xs uppercase tracking-[0.25em] font-bold">Fueling Student Adventures</span>
                <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal leading-tight">
                    Hearty Unlimited Buffets & Solang Valley Adventure Support
                </h2>
                <div className="w-16 h-0.5 bg-gold-500"></div>
                <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                    Students return hungry after paragliding in Solang Valley or trekking the snow points. Our master chefs prepare fresh, unlimited North Indian, Chinese, and regional dishes that satisfy hungry student batches without delays.
                </p>

                <div className="grid grid-cols-2 gap-4 text-xs font-sans text-stone-700 pt-2">
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gold-500"></span> Unlimited Breakfast & Dinner Buffets</div>
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gold-500"></span> Rohtang Pass & Atal Tunnel Assistance</div>
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gold-500"></span> Packed Lunches For Outdoor Treks</div>
                    <div className="flex items-center gap-2"><span className="w-2 h-2 rounded-full bg-gold-500"></span> First Aid & Doctor On-Call Support</div>
                </div>
            </div>

            <div className="lg:col-span-6 grid grid-cols-2 gap-4">
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4]">
                    <img src="/assets/images/night_gala.jpg" alt="Student DJ Night Celebration Manali" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] mt-8">
                    <img src="/assets/images/room_apple_orchard.jpg" alt="Student Triple Sharing Suites Manali" className="w-full h-full object-cover" />
                </div>
            </div>

        </div>
    </div>
</section>


<section className="py-20 bg-[#f8f6f0] border-t border-stone-200">
    <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-12">
            <span className="text-gold-600 font-sans text-xs uppercase tracking-[0.25em] font-bold">Frequently Asked Questions</span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal mt-2">College Tours at Dale View</h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4"></div>
        </div>

        <div className="space-y-4">
            <div className="border border-stone-200/90 rounded-2xl p-6 bg-white shadow-sm">
                <h3 className="font-serif text-lg text-stone-900 mb-2 font-normal">Are female and male students given segregated wings or floors?</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Yes, we organize room allocations so that female and male student rooms are on separate floors or dedicated wings, with faculty suites positioned centrally for supervision.
                </p>
            </div>
            <div className="border border-stone-200/90 rounded-2xl p-6 bg-white shadow-sm">
                <h3 className="font-serif text-lg text-stone-900 mb-2 font-normal">Is the property safe for college students?</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Hotel Dale View is protected with 24/7 CCTV surveillance across all corridors, entry gates, and public areas, supported by round-the-clock security personnel and a front desk team on active duty.
                </p>
            </div>
            <div className="border border-stone-200/90 rounded-2xl p-6 bg-white shadow-sm">
                <h3 className="font-serif text-lg text-stone-900 mb-2 font-normal">Can our tour buses reach and park comfortably at the hotel?</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Yes, Hotel Dale View is located along Kanyal Road above Simsa Village, accessible by full-sized luxury tourist buses and coaches, with dedicated parking and driver facilities on premises.
                </p>
            </div>
            <div className="border border-stone-200/90 rounded-2xl p-6 bg-white shadow-sm">
                <h3 className="font-serif text-lg text-stone-900 mb-2 font-normal">Are DJ night and bonfire included in student packages?</h3>
                <p className="text-stone-600 text-sm leading-relaxed">
                    Yes, complimentary or subsidized DJ music nights and outdoor evening bonfires are included for large college groups booking the MAP or AP meal plans.
                </p>
            </div>
        </div>
    </div>
</section>
    </>
  );
}
