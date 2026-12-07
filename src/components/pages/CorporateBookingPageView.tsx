'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function CorporateBookingPageView() {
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
        <img src="/assets/images/partnership_b2b.jpg" alt="Corporate Offsite & Team Retreat at Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Executive Offsites & Strategic Conclaves </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            Corporate Bookings in Manali
        </h1>
        <p className="max-w-3xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Energize your teams with productive meetings, strategic discussions, and rejuvenating Himalayan vistas. Hotel Dale View accommodates up to 96 delegates across 32 expansive suites in quiet Simsa Village with reliable Wi-Fi, team bonfires, gala dinners, and 100% GST-compliant billing.
        </p>
    </div>
</div>


<section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            
            <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
                <div>
                    <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2 mb-2">
                        Inspired Productivity </span>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                        Elevate Strategy In Alpine Serenity
                    </h2>
                    <div className="w-16 h-0.5 bg-gold-500 mt-4 mb-5"></div>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
                        Replace boardroom fatigue with fresh Himalayan pine air and mountain clarity. Located 5.2 km from Mall Road along scenic Kanyal Road, Dale View eliminates city distractions while providing executive comfort, high-speed connectivity, break-out zones, and dedicated corporate event management.
                    </p>
                </div>

                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-users-rectangle text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">96 Pax</h4>
                        <span className="text-[10px] text-stone-500">32 Suites Capacity</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-file-invoice-dollar text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">GST ITC</h4>
                        <span className="text-[10px] text-stone-500">100% Tax Invoices</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-wifi text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Fast Wi-Fi</h4>
                        <span className="text-[10px] text-stone-500">Seamless Offsites</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-bus text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Coach Bay</h4>
                        <span className="text-[10px] text-stone-500">Bus Parking & Drivers</span>
                    </div>
                </div>

                
                <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-2xl">
                    <h4 className="text-gold-700 font-sans text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                        <i className="fa-solid fa-briefcase"></i> Dedicated B2B & Corporate Desk
                    </h4>
                    <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                        Need an immediate formal proposal for your finance or leadership team? Call our corporate sales head directly at <a href="tel:+916284106536" className="font-bold text-stone-900 underline hover:text-gold-600">+91 62841 06536</a> or submit the form for guaranteed turnaround in under 4 hours.
                    </p>
                </div>
            </div>

            
            <div className="lg:col-span-5 bg-white border border-stone-200/90 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)]" data-aos="fade-left">
                <div className="text-center mb-6">
                    <span className="text-gold-600 font-sans text-[11px] uppercase tracking-[0.2em] font-bold">Fast B2B Contracting</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Request Corporate Tariff</h3>
                    <p className="text-stone-500 text-xs mt-1">Direct connect with our corporate sales team</p>
                </div>

                <form id="corporateBookingForm" className="space-y-4" onSubmit={(e) => handleSpecialFormSubmit(e, "corporate")}>
                    <input type="hidden" name="enquiry_type" defaultValue="Corporate Offsite Booking" />
                    <input type="hidden" name="source_page" defaultValue="Corporate Booking Page" />

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Company / Organization *</label>
                        <input type="text" name="company_name" required placeholder="e.g. Infosys / Google / Tech Startup Ltd." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">HR / Coordinator Name *</label>
                            <input type="text" name="name" required placeholder="e.g. Sandeep Khurana" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Official Email *</label>
                            <input type="email" name="email" required placeholder="sandeep@company.com" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Delegation Size</label>
                            <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="25-50 Pax (Mid-Size Offsite)">
                                <option value="15-25 Pax (Executive Team)">15 - 25 Pax (Executive Team)</option>
                                <option value="25-50 Pax (Mid-Size Offsite)">25 - 50 Pax (Mid-Size Offsite)</option>
                                <option value="50-75 Pax (Large Offsite)">50 - 75 Pax (Large Offsite)</option>
                                <option value="75-96 Pax (Full Hotel Buyout)">75 - 96 Pax (Full Buyout)</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Tentative Check-In *</label>
                            <input type="date" name="checkin_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Tentative Check-Out *</label>
                            <input type="date" name="checkout_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Meal Plan</label>
                            <select name="room_type" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="MAP Plan (Breakfast + Gala Dinner)">
                                <option value="MAP Plan (Breakfast + Gala Dinner)">MAP (Breakfast + Gala Dinner)</option>
                                <option value="AP Plan (All Meals - B, L, D)">AP (All Meals - B, L, D)</option>
                                <option value="CP Plan (Breakfast Only)">CP (Breakfast Only)</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">GST Invoice?</label>
                            <select name="gst_required" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="Yes - GST Invoice Required">
                                <option value="Yes - GST Invoice Required">Yes, GST Invoice Required</option>
                                <option value="No">No</option>
                            </select>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Meeting Notes & Special Inclusions</label>
                        <textarea name="message" rows={2} placeholder="Projector, meeting room hours, team bonfire date, Volvo coach count..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans resize-none"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" id="corporateSubmitBtn" className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-gold-500/25 transition-all cursor-pointer">
                        Get Custom Corporate Proposal
                    </button>

                    <div id="corporateFormStatus" className="text-center text-xs mt-2 hidden"></div>
                </form>
            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Designed for Executive Offsites </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                The Complete Corporate Offsite Suite
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                We handle the operational heavy lifting so your management and HR team can focus entirely on your people and offsite agenda.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-laptop-code"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Focus & Meeting Facilities</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Dedicated meeting arrangements, projector display systems, presentation whiteboards, and high-speed Wi-Fi connectivity throughout the property.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> High-Speed Enterprise Wi-Fi</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Projector & Audio Setup</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Continuous Tea, Coffee & Snacks</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Work Uninterrupted
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-fire-burner"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Team Bonding & Gala Dinners</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Transform evening gatherings into unforgettable memories. Crackling terrace bonfires, live barbecue cookouts, acoustic sound setup, and gala dinners.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Starry Terrace Live Bonfire</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Multi-Cuisine Barbecue & Galas</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Apple Orchard Walking Trails</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Unwind & Connect
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-file-invoice-dollar"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Turnkey Logistics & GST</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Full GST invoices with your company’s GSTIN for seamless tax reconciliation. Dedicated Volvo bus parking bay, driver food/stay, and express check-in.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> 100% Tax Compliant GST Invoicing</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Volvo Coach Parking on Kanyal Rd</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Single Point of Contact (SPOC)</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Zero Administrative Friction
                </div>
            </div>
        </div>

    </div>
</section>


<section className="py-20 sm:py-24 bg-white border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Unmatched Corporate Value </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Why Companies Choose Dale View
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Everything required for high-impact corporate retreats, handled reliably under one roof.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-bed"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Large 330 Sq. Ft. Suites</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Spacious double or triple occupancy suites with private balconies overlooking snow-capped peaks. Space to unwind and rest between intense sessions.
                </p>
            </div>

            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-shield-halved"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Dedicated Account SPOC</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    A dedicated corporate relationship manager assigned to your offsite from planning to check-out, ensuring zero delays or miscommunication.
                </p>
            </div>

            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-receipt"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Seamless GST Billing</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Clear corporate invoices compliant with state and central GST frameworks, facilitating hassle-free input tax credit (ITC) claims for finance desks.
                </p>
            </div>
        </div>
    </div>
</section>


<section className="py-20 bg-[#f8f6f0] border-t border-stone-200/80">
    <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Corporate Clarity </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal uppercase">
                Corporate Booking FAQs
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm">Answers to key questions asked by People Ops, HR teams, and corporate travel desks.</p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Can you handle large corporate groups of up to 100 employees?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes. Hotel Dale View features 32 spacious suites (330 sq. ft. each). Under double or triple sharing configurations, we comfortably host corporate delegations of up to 96 delegates with dedicated dining and event management.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Do you provide GST invoices for corporate tax deductions?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, we provide 100% compliant GST invoices mentioning your company’s legal name and GSTIN to facilitate seamless corporate expense claims and input tax credit (ITC).
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is high-speed Wi-Fi available throughout the hotel?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, high-speed Wi-Fi connectivity is available across all guest suites, dining rooms, lobbies, and open terrace areas to support video conferences and remote work sessions.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Can you organize local sightseeing to Solang Valley and Rohtang?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Yes, our travel desk arranges private tempo travelers, SUVs, and coaches for excursion trips to Solang Valley, Rohtang Pass permits, Atal Tunnel, and Old Manali.
                </div>
            </details>
        </div>

    </div>
</section>


<section className="py-16 bg-[#181d22] text-white relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Corporate Reservations </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal uppercase mt-2">
            Plan Your Company's Next Alpine Conclave
        </h3>
        <p className="text-stone-300 text-xs sm:text-sm max-w-xl mx-auto mt-3 leading-relaxed">
            Connect directly with our corporate relations desk for group holding, tailored meal packages, and custom conference setup.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+916284106536" className="px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-stone-950 font-sans text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all shadow-lg shadow-gold-500/25">
                <i className="fa-solid fa-phone mr-1.5"></i> Call +91 62841 06536
            </a>
            <a href="mailto:daleviewhotel@gmail.com" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs uppercase tracking-[0.2em] font-medium rounded-full transition-all">
                <i className="fa-regular fa-envelope mr-1.5"></i> Email Corporate Desk
            </a>
        </div>
    </div>
</section>
    </>
  );
}
