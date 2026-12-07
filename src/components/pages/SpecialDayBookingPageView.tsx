'use client';

import React from 'react';
import { useSite } from '@/components/SiteContext';
import { TurnstileWidget } from '@/components/TurnstileWidget';

export function SpecialDayBookingPageView() {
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
        <img src="/assets/images/banner_dining.jpg" alt="Special Day Celebrations at Hotel Dale View Manali" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#111518] via-black/40 to-black/60"></div>
    </div>
    <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-8" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-3">
            Cherished Milestones & Alpine Romance </span>
        <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl text-white font-normal uppercase">
            Special Day Celebrations in Manali
        </h1>
        <p className="max-w-3xl mx-auto text-stone-300 text-xs sm:text-sm mt-4 leading-relaxed font-light">
            Celebrate life’s most precious moments high in the Himalayas. From private balcony candlelight anniversary dinners and fairy-lit birthday bashes to baby showers and romantic mountain proposals, Hotel Dale View curates unforgettable memories.
        </p>
    </div>
</div>


<section className="py-16 sm:py-20 bg-white border-b border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            
            
            <div className="lg:col-span-7 space-y-6" data-aos="fade-right">
                <div>
                    <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center gap-2 mb-2">
                        Moments That Last Forever </span>
                    <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                        Magical Milestones Above The Clouds
                    </h2>
                    <div className="w-16 h-0.5 bg-gold-500 mt-4 mb-5"></div>
                    <p className="text-stone-700 text-sm sm:text-base leading-relaxed font-sans">
                        Whether celebrating 25 years of marriage, surprising your partner with a secret romantic proposal, or marking a milestone birthday with loved ones, ordinary spaces cannot compare to the beauty of Manali. Our concierge coordinates fresh flowers, artisanal cakes, candlelight dinners on apple-orchard balconies, and evening bonfires with zero hassle for you.
                    </p>
                </div>

                
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-heart text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Candlelight</h4>
                        <span className="text-[10px] text-stone-500">Private Balcony Setup</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-cake-candles text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Fresh Cakes</h4>
                        <span className="text-[10px] text-stone-500">Artisanal Bakery</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-fire text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Live Bonfire</h4>
                        <span className="text-[10px] text-stone-500">Starry Terrace Lawn</span>
                    </div>
                    <div className="bg-[#faf8f5] p-4 rounded-2xl border border-stone-200/80 shadow-sm text-center hover-lift">
                        <i className="fa-solid fa-sparkles text-gold-600 text-xl mb-2"></i>
                        <h4 className="text-xs font-bold text-stone-900 font-sans">Floral Decor</h4>
                        <span className="text-[10px] text-stone-500">Rose Petal Styling</span>
                    </div>
                </div>

                
                <div className="bg-gold-50 border-l-4 border-gold-500 p-4 rounded-r-2xl">
                    <h4 className="text-gold-700 font-sans text-xs uppercase tracking-wider font-bold flex items-center gap-2">
                        <i className="fa-solid fa-user-secret"></i> 100% Secret Surprise Coordination
                    </h4>
                    <p className="text-xs text-stone-700 mt-1 leading-relaxed">
                        Planning a surprise proposal or secret midnight celebration? Call our surprise concierge directly at <a href="tel:+916284106536" className="font-bold text-stone-900 underline hover:text-gold-600">+91 62841 06536</a>. We arrange everything before you check in so your partner is truly amazed.
                    </p>
                </div>
            </div>

            
            <div className="lg:col-span-5 bg-white border border-stone-200/90 p-8 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)]" data-aos="fade-left">
                <div className="text-center mb-6">
                    <span className="text-gold-600 font-sans text-[11px] uppercase tracking-[0.2em] font-bold">Unforgettable Experiences</span>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mt-1">Reserve Special Celebration</h3>
                    <p className="text-stone-500 text-xs mt-1">Personalized surprise packages with cake & candlelight dinner</p>
                </div>

                <form id="specialDayBookingForm" className="space-y-4" onSubmit={(e) => handleSpecialFormSubmit(e, "special-day")}>
                    <input type="hidden" name="enquiry_type" defaultValue="Special Day Celebration Booking" />
                    <input type="hidden" name="source_page" defaultValue="Special Day Booking Page" />

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Your Full Name *</label>
                        <input type="text" name="name" required placeholder="e.g. Aman Kapoor" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Phone / WhatsApp *</label>
                            <input type="tel" name="phone" required placeholder="+91 98765 43210" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Email Address</label>
                            <input type="email" name="email" placeholder="aman@example.com" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Occasion Being Celebrated *</label>
                            <select name="occasion_type" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="Wedding Anniversary">
                                <option value="Wedding Anniversary">Wedding Anniversary</option>
                                <option value="Birthday Celebration">Birthday Celebration</option>
                                <option value="Honeymoon Special">Honeymoon Special</option>
                                <option value="Romantic Proposal">Romantic Proposal</option>
                                <option value="Family Milestone / Jubilee">Family Milestone / Jubilee</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Guest Count</label>
                            <select name="guests" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="2 Guests (Couple Special)">
                                <option value="2 Guests (Couple Special)">2 Guests (Couple Special)</option>
                                <option value="3-5 Guests (Small Family)">3 - 5 Guests (Family)</option>
                                <option value="6-15 Guests (Private Party)">6 - 15 Guests (Party)</option>
                                <option value="16+ Guests">16+ Guests (Group)</option>
                            </select>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Celebration Date *</label>
                            <input type="date" name="checkin_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                        <div>
                            <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Check-Out Date *</label>
                            <input type="date" name="checkout_date" required className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans focus:border-gold-500 focus:bg-white focus:outline-none" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Celebration Package & Add-Ons</label>
                        <select name="addon" className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2.5 text-sm text-stone-900 font-sans font-medium focus:border-gold-500 focus:bg-white focus:outline-none" defaultValue="Candlelight Dinner + Cake + Floral Bed Decor">
                            <option value="Candlelight Dinner + Cake + Floral Bed Decor">Balcony Candlelight Dinner + Cake + Rose Petals</option>
                            <option value="Terrace Bonfire + Cake + Barbecue Grill">Terrace Bonfire + Live Barbecue + Cake</option>
                            <option value="Full Celebration VIP Experience (All Inclusive)">Full VIP Experience (Candlelight, Bonfire, Cake & Photos)</option>
                            <option value="Custom Surprise Setup">Custom Surprise Setup</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs uppercase tracking-wider text-stone-700 font-sans font-bold mb-1">Surprise Instructions & Requests</label>
                        <textarea name="message" rows={2} placeholder="Secret surprise details, text on cake, favorite flowers, midnight cake cutting..." className="w-full bg-[#fbfaf8] border border-stone-300 rounded-xl px-4 py-2 text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none font-sans resize-none"></textarea>
                    </div>

                    <TurnstileWidget className="pt-1" />

                    <button type="submit" id="specialDaySubmitBtn" className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-white font-sans font-bold text-xs tracking-wider uppercase py-4 rounded-xl shadow-lg shadow-gold-500/25 transition-all cursor-pointer">
                        Reserve Special Day Experience
                    </button>

                    <div id="specialDayFormStatus" className="text-center text-xs mt-2 hidden"></div>
                </form>
            </div>

        </div>
    </div>
</section>


<section className="py-24 bg-[#f8f6f0]">
    <div className="max-w-7xl mx-auto px-6 space-y-16">
        
        <div className="text-center max-w-3xl mx-auto">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Tailored to Your Occasion </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Curated Celebration Experiences
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Whether you are celebrating an anniversary, a birthday bash, or a family jubilee, we tailor every detail to perfection.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-heart"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Anniversaries & Proposals</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Private candlelit dinner on your suite balcony with rose petals, ambient lighting, multi-course dining, and panoramic snow peaks.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Private Balcony Table Setup</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Heart-Shaped Designer Cakes</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Rose Petal Bed Styling</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Pure Alpine Romance
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-cake-candles"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Birthday Bashes & Galas</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Celebrate another year in style! Outdoor gazebo with fairy lights, midnight cake cutting surprises, live barbecue cookouts, and playlist music.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Fairy Light Gazebo Decor</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Live Terrace Barbecue Buffets</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Midnight Surprise Delivery</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Joyful Celebrations
                </div>
            </div>

            
            <div className="bg-white rounded-3xl p-8 border border-stone-200/80 shadow-sm hover-lift flex flex-col justify-between">
                <div>
                    <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mb-6">
                        <i className="fa-solid fa-champagne-glasses"></i>
                    </div>
                    <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Family Jubilees & Reunions</h3>
                    <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                        Gather generations together under one roof. 32 suites allow everyone privacy while meeting for grand Himachali Dham lunches and dinners.
                    </p>
                    <ul className="mt-4 space-y-2 text-xs text-stone-700 font-sans">
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Multi-Suite Family Wings</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Pure Vegetarian & Jain Feasts</li>
                        <li className="flex items-center gap-2"><i className="fa-solid fa-circle-check text-gold-600 text-[10px]"></i> Private Photography Assistance</li>
                    </ul>
                </div>
                <div className="border-t border-stone-100 pt-4 mt-6 text-xs text-gold-700 font-bold uppercase tracking-wider">
                    Cherished Togetherness
                </div>
            </div>
        </div>

    </div>
</section>


<section className="py-20 sm:py-24 bg-white border-t border-stone-200/80">
    <div className="max-w-7xl mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Hand-Crafted Hospitality </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl uppercase text-stone-900 font-normal leading-tight">
                Why Celebrate at Hotel Dale View
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-700 text-sm sm:text-base leading-relaxed">
                Everything required for breathtaking milestones, curated with personal warmth.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-wine-glass"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Private Balcony Dinners</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Dine privately under the starlit sky on your 330 sq. ft. suite's balcony with panoramic views of snow peaks and fragrant apple orchards.
                </p>
            </div>

            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-wand-magic-sparkles"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">Custom Surprises</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    From midnight cake cutting to customized flower bouquets and music playlist coordination, our team executes your surprise seamlessly.
                </p>
            </div>

            <div className="bg-[#faf8f5] p-8 rounded-3xl border border-stone-200/80 shadow-sm text-center hover-lift">
                <div className="w-14 h-14 rounded-2xl bg-gold-50 flex items-center justify-center text-gold-600 text-2xl mx-auto mb-5">
                    <i className="fa-solid fa-bell-concierge"></i>
                </div>
                <h3 className="font-serif text-2xl text-stone-900 font-normal mb-3">24/7 Concierge Care</h3>
                <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
                    Round-the-clock room service, attentive warm hospitality, and private car arrangements for local sightseeing to Solang and Rohtang.
                </p>
            </div>
        </div>
    </div>
</section>


<section className="py-20 bg-[#f8f6f0] border-t border-stone-200/80">
    <div className="max-w-4xl mx-auto px-6">
        
        <div className="text-center mb-14" data-aos="fade-up">
            <span className="text-[#8f6838] font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
                Celebration Guidance </span>
            <h2 className="font-serif text-3xl sm:text-4xl text-stone-900 font-normal uppercase">
                Special Day Celebration FAQs
            </h2>
            <div className="w-16 h-0.5 bg-gold-500 mx-auto mt-4 mb-4"></div>
            <p className="text-stone-600 text-xs sm:text-sm">Everything you need to know about celebrating birthdays, anniversaries, and surprise proposals.</p>
        </div>

        <div className="space-y-4" data-aos="fade-up">
            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50" open>
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Can you arrange a secret surprise for my spouse or partner?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Absolutely! Our concierge specializes in surprise coordination. We can prepare the room decor, chilled treats, floral arrangements, and cake beforehand so everything is ready the moment you walk into the suite.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Where is the candlelight dinner served?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    Candlelight dinners can be hosted either privately on your suite's scenic balcony overlooking the Pir Panjal mountains or at our open-air terrace under the starry Himalayan sky.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>What kind of celebration cakes can you provide?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    We bake fresh artisanal cakes in chocolate truffle, black forest, red velvet, butterscotch, and fruit flavors, complete with custom chocolate plaques and candle setups. Pure eggless options are standard.
                </div>
            </details>

            <details className="group bg-white border border-stone-200/90 rounded-2xl p-5 sm:p-6 transition-all duration-300 open:shadow-md open:border-gold-500/50">
                <summary className="flex items-center justify-between cursor-pointer list-none text-stone-900 font-serif text-lg sm:text-xl font-normal select-none">
                    <span>Is advance booking needed for celebration setups?</span>
                    <span className="w-8 h-8 rounded-full bg-stone-50 border border-stone-200 flex items-center justify-center text-xs text-stone-600 group-open:rotate-180 group-open:bg-gold-500 group-open:text-white transition-transform shrink-0 ml-4">
                        <i className="fa-solid fa-chevron-down"></i>
                    </span>
                </summary>
                <div className="mt-4 pt-4 border-t border-stone-200/70 text-stone-600 text-xs sm:text-sm leading-relaxed font-sans">
                    We recommend booking at least 24 to 48 hours in advance so our florist and culinary team can curate the freshest flowers and custom desserts to perfection.
                </div>
            </details>
        </div>

    </div>
</section>


<section className="py-16 bg-[#181d22] text-white relative overflow-hidden">
    <div className="max-w-4xl mx-auto px-6 text-center" data-aos="fade-up">
        <span className="text-gold-400 font-sans text-xs uppercase tracking-[0.25em] font-bold flex items-center justify-center gap-2 mb-2">
            Special Day Concierge </span>
        <h3 className="font-serif text-3xl sm:text-4xl text-white font-normal uppercase mt-2">
            Let Us Plan Your Unforgettable Milestone
        </h3>
        <p className="text-stone-300 text-xs sm:text-sm max-w-xl mx-auto mt-3 leading-relaxed">
            Connect directly with our surprise concierge to customize candlelight setups, custom cake messages, and floral arrangements.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a href="tel:+916284106536" className="px-8 py-3.5 bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 text-stone-950 font-sans text-xs uppercase tracking-[0.2em] font-bold rounded-full transition-all shadow-lg shadow-gold-500/25">
                <i className="fa-solid fa-phone mr-1.5"></i> Call +91 62841 06536
            </a>
            <a href="mailto:daleviewhotel@gmail.com" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 border border-white/20 text-white font-sans text-xs uppercase tracking-[0.2em] font-medium rounded-full transition-all">
                <i className="fa-regular fa-envelope mr-1.5"></i> Email Concierge Desk
            </a>
        </div>
    </div>
</section>
    </>
  );
}
