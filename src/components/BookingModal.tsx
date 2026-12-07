'use client';

import React, { useEffect, useRef, useState } from 'react';
import { getDefaultDates, useSite } from './SiteContext';
import { TurnstileWidget } from './TurnstileWidget';

const ROOM_OPTIONS = [
  'Superior Mountain Room',
  'Apple Orchard View Premium',
  'Deluxe Luxury Room',
  'Group / Corporate Booking',
];

const ENQUIRY_TYPES = [
  { value: 'Ask for Tariff & Prices', label: 'Ask Room Tariff', shortLabel: 'Room Tariff' },
  { value: 'Book a Stay', label: 'Book Room', shortLabel: 'Book Room' },
  { value: 'Group / Corporate (Up to 96 Pax)', label: 'Group (96 Pax)', shortLabel: 'Group (96)' },
] as const;

const INPUT_CLASS =
  'w-full min-w-0 max-w-full bg-[#fbfaf8] border border-stone-300 rounded-lg sm:rounded-xl px-2.5 sm:px-3.5 py-2 text-xs sm:text-sm text-stone-900 placeholder-stone-400 focus:border-gold-500 focus:bg-white focus:outline-none transition-colors font-sans';

const LABEL_CLASS =
  'block text-[10px] sm:text-[11px] uppercase tracking-wider text-stone-700 font-sans font-bold mb-1 truncate';

export function BookingModal() {
  const {
    bookingModalOpen,
    bookingDefaults,
    closeBookingModal,
    handleReservationSubmit,
    sendViaWhatsApp,
  } = useSite();

  const formRef = useRef<HTMLFormElement>(null);
  const { today, tomorrow } = getDefaultDates();

  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_TYPES[0].value);
  const [checkin, setCheckin] = useState(bookingDefaults.checkin || today);
  const [checkout, setCheckout] = useState(bookingDefaults.checkout || tomorrow);
  const [roomType, setRoomType] = useState(bookingDefaults.roomType);
  const [guests, setGuests] = useState(bookingDefaults.guests);

  useEffect(() => {
    if (!bookingModalOpen) return;
    setEnquiryType(ENQUIRY_TYPES[0].value);
    setCheckin(bookingDefaults.checkin || today);
    setCheckout(bookingDefaults.checkout || tomorrow);
    setGuests(bookingDefaults.guests || '2 Adults, 1 Room');

    const matched = ROOM_OPTIONS.find(
      (opt) =>
        opt.toLowerCase().includes(bookingDefaults.roomType.toLowerCase()) ||
        bookingDefaults.roomType.toLowerCase().includes(opt.toLowerCase())
    );
    setRoomType(matched || ROOM_OPTIONS[0]);
  }, [bookingModalOpen, bookingDefaults, today, tomorrow]);

  useEffect(() => {
    if (!bookingModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookingModal();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [bookingModalOpen, closeBookingModal]);

  if (!bookingModalOpen) return null;

  return (
    <div
      id="booking-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) closeBookingModal();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-black/80 backdrop-blur-md overflow-x-hidden overflow-y-auto transition-opacity duration-300"
    >
      <div className="relative my-auto w-full max-w-2xl bg-white border border-stone-200 rounded-2xl sm:rounded-3xl shadow-2xl p-3.5 sm:p-6 overflow-hidden transform transition-all duration-300">
        <div className="absolute -top-24 -right-24 w-48 h-48 bg-gold-500/10 rounded-full blur-3xl pointer-events-none" />

        <button
          type="button"
          onClick={closeBookingModal}
          aria-label="Close Modal"
          className="absolute top-3 right-3 sm:top-4 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-stone-950 flex items-center justify-center transition-colors shadow-sm cursor-pointer z-10"
        >
          <i className="fa-solid fa-xmark text-sm sm:text-base" />
        </button>

        <div className="text-center mb-3 sm:mb-4 px-8 sm:px-10">
          <span className="text-gold-600 font-sans text-[10px] sm:text-xs uppercase tracking-[0.22em] font-bold block">
            Hotel Dale View Manali
          </span>
          <h3
            id="booking-modal-title"
            className="font-serif text-xl sm:text-2xl text-stone-900 font-normal mt-0.5 leading-tight"
          >
            Book or Ask About Prices
          </h3>
          <p className="text-stone-600 text-[11px] sm:text-xs mt-0.5 font-sans">
            Direct desk assistance for room tariffs, availability, and group quotes
          </p>
        </div>

        <form
          ref={formRef}
          id="reservation-form"
          onSubmit={handleReservationSubmit}
          className="space-y-2 sm:space-y-3"
        >
          <div className="hidden" aria-hidden="true">
            <input type="text" name="website_hp" tabIndex={-1} autoComplete="off" />
          </div>
          <input type="hidden" name="source" value="Website Booking Modal" />

          <div>
            <span className={LABEL_CLASS}>What Would You Like To Do? *</span>
            <div className="grid grid-cols-1 min-[340px]:grid-cols-3 gap-1.5 sm:gap-2">
              {ENQUIRY_TYPES.map((opt) => {
                const selected = enquiryType === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`min-w-0 flex items-center justify-center sm:justify-start gap-1.5 px-2.5 py-2 rounded-lg sm:rounded-xl border cursor-pointer text-[11px] sm:text-xs font-semibold transition-colors ${
                      selected
                        ? 'border-gold-500 bg-gold-50/90 text-stone-900 shadow-sm'
                        : 'border-stone-200 bg-stone-50/70 hover:bg-gold-50/40 text-stone-700'
                    }`}
                  >
                    <input
                      type="radio"
                      name="enquiry_type"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setEnquiryType(opt.value)}
                      className="text-gold-600 focus:ring-gold-500 shrink-0"
                    />
                    <span className="sm:hidden truncate">{opt.shortLabel}</span>
                    <span className="hidden sm:inline truncate">{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
            <div className="min-w-0">
              <label htmlFor="modal-name" className={LABEL_CLASS}>
                Your Full Name *
              </label>
              <input
                type="text"
                name="name"
                id="modal-name"
                required
                placeholder="e.g. Rahul Sharma"
                className={INPUT_CLASS}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="modal-phone" className={LABEL_CLASS}>
                Phone / WhatsApp *
              </label>
              <input
                type="tel"
                name="phone"
                id="modal-phone"
                required
                placeholder="+91 98765 43210"
                className={INPUT_CLASS}
              />
            </div>
            <div className="min-w-0 min-[360px]:col-span-2 sm:col-span-1">
              <label htmlFor="modal-email" className={LABEL_CLASS}>
                Email Address
              </label>
              <input
                type="email"
                name="email"
                id="modal-email"
                placeholder="name@example.com"
                className={INPUT_CLASS}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 min-[360px]:grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
            <div className="min-w-0">
              <label htmlFor="modal-checkin" className={LABEL_CLASS}>
                Check In Date *
              </label>
              <input
                type="date"
                name="checkin"
                id="modal-checkin"
                min={today}
                value={checkin}
                onChange={(e) => setCheckin(e.target.value)}
                required
                className={INPUT_CLASS}
              />
            </div>
            <div className="min-w-0">
              <label htmlFor="modal-checkout" className={LABEL_CLASS}>
                Check Out Date *
              </label>
              <input
                type="date"
                name="checkout"
                id="modal-checkout"
                min={checkin || tomorrow}
                value={checkout}
                onChange={(e) => setCheckout(e.target.value)}
                required
                className={INPUT_CLASS}
              />
            </div>
            <div className="min-w-0 min-[360px]:col-span-2 sm:col-span-1">
              <label htmlFor="modal-guests" className={LABEL_CLASS}>
                Guests &amp; Rooms
              </label>
              <select
                name="guests"
                id="modal-guests"
                value={guests}
                onChange={(e) => setGuests(e.target.value)}
                className={`${INPUT_CLASS} font-medium`}
              >
                <option value="1 Adult, 1 Room">1 Adult, 1 Room</option>
                <option value="2 Adults, 1 Room">2 Adults, 1 Room</option>
                <option value="3 Adults, 1 Room (Triple)">3 Adults, 1 Room (Triple)</option>
                <option value="4-6 Guests (2 Rooms)">4-6 Guests (2 Rooms)</option>
                <option value="Large Group (10+ Guests)">Large Group (10+ Guests)</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-2.5">
            <div className="min-w-0">
              <label htmlFor="modal-room" className={LABEL_CLASS}>
                Room Category *
              </label>
              <select
                name="room_type"
                id="modal-room"
                value={roomType}
                onChange={(e) => setRoomType(e.target.value)}
                className={`${INPUT_CLASS} font-medium`}
              >
                <option value="Superior Mountain Room">
                  Superior Mountain Room (18 Rooms • 330 sq. ft.)
                </option>
                <option value="Apple Orchard View Premium">
                  Apple Orchard View Premium (12 Rooms • 330 sq. ft.)
                </option>
                <option value="Deluxe Luxury Room">
                  Deluxe Luxury Room (Exclusive 2 Keys)
                </option>
                <option value="Group / Corporate Booking">
                  Group / Corporate Series (Up to 96 Pax)
                </option>
              </select>
            </div>
            <div className="min-w-0">
              <label htmlFor="modal-meal-plan" className={LABEL_CLASS}>
                Select Meal Plan / Package
              </label>
              <select
                name="meal_plan"
                id="modal-meal-plan"
                defaultValue="CP (Room + Breakfast)"
                className={`${INPUT_CLASS} font-medium`}
              >
                <option value="EP (Room Only)">EP — Room Only</option>
                <option value="CP (Room + Breakfast)">CP — Room + Breakfast</option>
                <option value="MAP (Room + Breakfast + Dinner)">
                  MAP — Room + Breakfast + Dinner
                </option>
                <option value="03 Nights & 04 Days Package">
                  03 Nights &amp; 04 Days All-Inclusive Package
                </option>
                <option value="Honeymoon Special Package">
                  Honeymoon Romantic Package (@ ₹3,500 Add-on)
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="modal-message" className={LABEL_CLASS}>
              Your Query / Special Requirements
            </label>
            <textarea
              name="message"
              id="modal-message"
              rows={1}
              placeholder="Room prices, meal packages, extra bed, cab pickup..."
              className={`${INPUT_CLASS} resize-none`}
            />
          </div>

          <TurnstileWidget />

          <div className="pt-0.5 grid grid-cols-1 min-[360px]:grid-cols-2 gap-2 sm:gap-2.5">
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-gold-500 to-gold-600 hover:from-gold-600 hover:to-gold-500 text-white font-sans font-bold text-[11px] sm:text-xs tracking-wider uppercase py-2.5 sm:py-3 px-4 rounded-xl shadow-md shadow-gold-500/25 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className="fa-regular fa-paper-plane" />
              <span>Submit Enquiry</span>
            </button>
            <button
              type="button"
              onClick={() => sendViaWhatsApp(formRef.current)}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-sans font-bold text-[11px] sm:text-xs tracking-wider uppercase py-2.5 sm:py-3 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <i className="fa-brands fa-whatsapp text-sm" />
              <span>WhatsApp Inquiry</span>
            </button>
          </div>
          <div id="modal-status" className="hidden text-center text-xs font-medium" />
        </form>
      </div>
    </div>
  );
}
