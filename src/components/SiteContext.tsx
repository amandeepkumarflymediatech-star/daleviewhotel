'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import AOS from 'aos';
import {
  DEFAULT_SITE_BRANDING,
  type CustomNavItem,
  type SiteBrandingConfig,
} from '@/data/branding';

export interface QuickBookingDefaults {
  roomType: string;
  checkin: string;
  checkout: string;
  guests: string;
}

interface SiteContextValue {
  branding: SiteBrandingConfig;
  customNavPages: CustomNavItem[];

  bookingModalOpen: boolean;
  bookingDefaults: QuickBookingDefaults;
  openBookingModal: (roomType?: string, overrides?: Partial<QuickBookingDefaults>) => void;
  closeBookingModal: () => void;

  videoModalSrc: string | null;
  openVideoModal: (src: string) => void;
  closeVideoModal: () => void;

  imageModal: { src: string; title: string } | null;
  openLightbox: (src: string, title?: string) => void;
  closeImageModal: () => void;

  slideDrawerOpen: boolean;
  openSlideDrawer: () => void;
  closeSlideDrawer: () => void;

  mobileMenuOpen: boolean;
  toggleMobileMenu: () => void;
  closeMobileMenu: () => void;

  triggerQuickBooking: (barForm?: HTMLFormElement | null) => void;
  scrollRoomsCarousel: (direction: 'prev' | 'next') => void;
  toggleInlineVideo: (videoId: string, overlayId: string) => void;
  toggleReelAudio: (
    event: React.MouseEvent,
    videoId: string,
    btnId: string
  ) => void;
  handleReservationSubmit: (
    e: React.FormEvent<HTMLFormElement>
  ) => Promise<void>;
  sendViaWhatsApp: (form?: HTMLFormElement | null) => void;
}

const SiteContext = createContext<SiteContextValue | null>(null);

function formatDate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDefaultDates(): { today: string; tomorrow: string } {
  const today = new Date();
  const tomorrow = new Date();
  tomorrow.setDate(today.getDate() + 1);
  return { today: formatDate(today), tomorrow: formatDate(tomorrow) };
}

export function SiteProvider({
  children,
  branding = DEFAULT_SITE_BRANDING,
  customNavPages = [],
}: {
  children: React.ReactNode;
  branding?: SiteBrandingConfig;
  customNavPages?: CustomNavItem[];
}) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingDefaults, setBookingDefaults] = useState<QuickBookingDefaults>(() => {
    const { today, tomorrow } = getDefaultDates();
    return {
      roomType: 'Superior Mountain Room',
      checkin: today,
      checkout: tomorrow,
      guests: '2 Adults, 1 Room',
    };
  });

  const [videoModalSrc, setVideoModalSrc] = useState<string | null>(null);
  const [imageModal, setImageModal] = useState<{ src: string; title: string } | null>(null);
  const [slideDrawerOpen, setSlideDrawerOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initialize AOS + date inputs on quick check bars + inline video IntersectionObserver
  useEffect(() => {
    AOS.init({
      duration: 650,
      easing: 'ease-out-cubic',
      once: true,
      offset: 20,
      disable: () => window.innerWidth < 768,
    });
  }, []);

  // Body scroll lock when any overlay is open
  useEffect(() => {
    const locked =
      bookingModalOpen || Boolean(videoModalSrc) || Boolean(imageModal) || slideDrawerOpen;
    document.body.style.overflow = locked ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [bookingModalOpen, videoModalSrc, imageModal, slideDrawerOpen]);

  // Escape key closes active overlays
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBookingModalOpen(false);
        setVideoModalSrc(null);
        setImageModal(null);
        setSlideDrawerOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const normalizeAssetSrc = (src: string) =>
    src.startsWith('http') || src.startsWith('/') ? src : `/${src}`;

  const openBookingModal = useCallback(
    (roomType = 'General', overrides?: Partial<QuickBookingDefaults>) => {
      const barRoom = (document.getElementById('bar-room') as HTMLSelectElement | null)?.value;
      const barCheckin = (document.getElementById('bar-checkin') as HTMLInputElement | null)?.value;
      const barCheckout = (document.getElementById('bar-checkout') as HTMLInputElement | null)?.value;
      const barGuests = (document.getElementById('bar-guests') as HTMLSelectElement | null)?.value;

      const skipSpecificRoom = ['General', 'Direct', 'Footer', 'Mobile Bottom', 'Mobile Menu', 'Menu Direct', 'B2B Inquiry'].includes(roomType);

      setBookingDefaults((prev) => ({
        roomType:
          overrides?.roomType ||
          (!skipSpecificRoom && roomType ? roomType : barRoom || prev.roomType),
        checkin: overrides?.checkin || barCheckin || prev.checkin,
        checkout: overrides?.checkout || barCheckout || prev.checkout,
        guests: overrides?.guests || barGuests || prev.guests,
      }));
      setBookingModalOpen(true);
    },
    []
  );

  const closeBookingModal = useCallback(() => setBookingModalOpen(false), []);

  const openVideoModal = useCallback((src: string) => {
    setVideoModalSrc(normalizeAssetSrc(src));
  }, []);

  const closeVideoModal = useCallback(() => setVideoModalSrc(null), []);

  const openLightbox = useCallback(
    (src: string, title = 'Hotel Dale View Manali') => {
      const normalized = normalizeAssetSrc(src);
      if (normalized.endsWith('.mp4')) {
        setVideoModalSrc(normalized);
        return;
      }
      setImageModal({ src: normalized, title });
    },
    []
  );

  const closeImageModal = useCallback(() => setImageModal(null), []);
  const openSlideDrawer = useCallback(() => setSlideDrawerOpen(true), []);
  const closeSlideDrawer = useCallback(() => setSlideDrawerOpen(false), []);
  const toggleMobileMenu = useCallback(() => setMobileMenuOpen((v) => !v), []);
  const closeMobileMenu = useCallback(() => setMobileMenuOpen(false), []);

  const triggerQuickBooking = useCallback(
    (barForm?: HTMLFormElement | null) => {
      const room =
        (barForm?.querySelector('#bar-room') as HTMLSelectElement | null)?.value ||
        (document.getElementById('bar-room') as HTMLSelectElement | null)?.value ||
        'Superior Room';
      const checkin =
        (barForm?.querySelector('#bar-checkin') as HTMLInputElement | null)?.value ||
        (document.getElementById('bar-checkin') as HTMLInputElement | null)?.value;
      const checkout =
        (barForm?.querySelector('#bar-checkout') as HTMLInputElement | null)?.value ||
        (document.getElementById('bar-checkout') as HTMLInputElement | null)?.value;
      const guests =
        (barForm?.querySelector('#bar-guests') as HTMLSelectElement | null)?.value ||
        (document.getElementById('bar-guests') as HTMLSelectElement | null)?.value;

      openBookingModal(room, {
        ...(checkin ? { checkin } : {}),
        ...(checkout ? { checkout } : {}),
        ...(guests ? { guests } : {}),
      });
    },
    [openBookingModal]
  );

  const scrollRoomsCarousel = useCallback((direction: 'prev' | 'next') => {
    const container = document.getElementById('rooms-carousel-container');
    if (!container) return;
    const cards = container.children;
    if (!cards || cards.length === 0) return;
    const scrollDistance = (cards[0] as HTMLElement).offsetWidth + 28;
    container.scrollBy({
      left: direction === 'prev' ? -scrollDistance : scrollDistance,
      behavior: 'smooth',
    });
  }, []);

  const toggleInlineVideo = useCallback((videoId: string, overlayId: string) => {
    const video = document.getElementById(videoId) as HTMLVideoElement | null;
    const overlay = document.getElementById(overlayId);
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => {
          overlay?.classList.add('opacity-0', 'pointer-events-none');
        })
        .catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
    } else {
      video.pause();
      overlay?.classList.remove('opacity-0', 'pointer-events-none');
    }
  }, []);

  const toggleReelAudio = useCallback(
    (event: React.MouseEvent, videoId: string, btnId: string) => {
      event.stopPropagation();
      event.preventDefault();
      const video = document.getElementById(videoId) as HTMLVideoElement | null;
      const btn = document.getElementById(btnId);
      if (!video || !btn) return;
      video.muted = !video.muted;
      const icon = btn.querySelector('i');
      if (icon) {
        if (video.muted) {
          icon.className = 'fa-solid fa-volume-xmark text-xs';
          btn.setAttribute('title', 'Unmute Audio');
        } else {
          icon.className = 'fa-solid fa-volume-high text-xs text-gold-400';
          btn.setAttribute('title', 'Mute Audio');
        }
      }
    },
    []
  );

  const sendViaWhatsApp = useCallback((form?: HTMLFormElement | null) => {
    const target = form || (document.getElementById('reservation-form') as HTMLFormElement | null);
    const getVal = (selector: string, fallback = '') =>
      (target?.querySelector(selector) as HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null)?.value || fallback;

    const enquiryType =
      (target?.querySelector('input[name="enquiry_type"]:checked') as HTMLInputElement | null)?.value ||
      getVal('input[name="enquiry_type"]', 'Price & Booking Enquiry');
    const name = getVal('input[name="name"]', 'Guest');
    const phone = getVal('input[name="phone"]', 'Not provided');
    const checkin = getVal('input[name="checkin"]', '') || getVal('input[name="checkin_date"]', '');
    const checkout = getVal('input[name="checkout"]', '') || getVal('input[name="checkout_date"]', '');
    const room =
      getVal('select[name="room_type"]', '') ||
      getVal('input[name="room_type"]', 'Superior Mountain Room');
    const mealPlan = getVal('select[name="meal_plan"]', 'CP (Room + Breakfast)');
    const guests =
      getVal('select[name="guests"]', '') || getVal('input[name="guests"]', '2 Adults');
    const msg =
      getVal('textarea[name="message"]', '') ||
      getVal('input[name="message"]', 'Please share room availability and tariff.');

    const hotelNumber = branding.whatsappNumber || '916284106536';
    const text = encodeURIComponent(
      `*New Inquiry - Hotel Dale View by Carlton Suites*\n\n` +
        `📌 *Purpose:* ${enquiryType}\n` +
        `👤 *Name:* ${name}\n` +
        `📞 *Contact:* ${phone}\n` +
        `🛏 *Room Category:* ${room}\n` +
        `🍽 *Meal Plan / Package:* ${mealPlan}\n` +
        `📅 *Check-In:* ${checkin || 'Upcoming'}\n` +
        `📅 *Check-Out:* ${checkout || 'Upcoming'}\n` +
        `👥 *Guests:* ${guests}\n` +
        `📝 *Note / Request:* ${msg}\n\n` +
        `Please confirm current tariff & availability.`
    );

    window.open(`https://wa.me/${hotelNumber}?text=${text}`, '_blank', 'noopener,noreferrer');
  }, []);

  const handleReservationSubmit = useCallback(
    async (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();
      const form = e.currentTarget;
      const statusDiv =
        form.querySelector('.form-status') ||
        form.querySelector('#modal-status') ||
        document.getElementById('modal-status');
      const submitBtn = form.querySelector('button[type="submit"]') as HTMLButtonElement | null;

      const turnstileInput = form.querySelector<HTMLInputElement>(
        'input[name="cf-turnstile-response"]'
      );
      if (turnstileInput && !turnstileInput.value.trim()) {
        if (statusDiv) {
          statusDiv.classList.remove('hidden');
          statusDiv.innerHTML =
            '<span class="text-rose-600 font-medium"><i class="fa-solid fa-circle-xmark"></i> Please complete the Cloudflare Turnstile security check first.</span>';
        }
        return;
      }

      if (statusDiv) {
        statusDiv.classList.remove('hidden');
        statusDiv.innerHTML =
          '<span class="text-gold-500 font-medium"><i class="fa-solid fa-spinner fa-spin"></i> Processing reservation request...</span>';
      }
      if (submitBtn) submitBtn.disabled = true;

      try {
        const res = await fetch('/api/enquiry', {
          method: 'POST',
          body: new FormData(form),
        });
        const data = (await res.json()) as { status: string; message: string };
        if (data.status === 'success') {
          if (statusDiv) {
            statusDiv.innerHTML = `<span class="text-emerald-600 font-medium"><i class="fa-solid fa-circle-check"></i> ${data.message}</span>`;
          }
          setTimeout(() => {
            sendViaWhatsApp(form);
            form.reset();
            setTimeout(() => {
              setBookingModalOpen(false);
              statusDiv?.classList.add('hidden');
            }, 1800);
          }, 700);
        } else {
          form.dispatchEvent(new Event('turnstile-reset'));
          if (statusDiv) {
            statusDiv.innerHTML = `<span class="text-rose-600 font-medium"><i class="fa-solid fa-circle-xmark"></i> ${data.message}</span>`;
          }
        }
      } catch {
        if (statusDiv) {
          statusDiv.innerHTML =
            '<span class="text-emerald-600 font-medium"><i class="fa-solid fa-circle-check"></i> Redirecting to WhatsApp...</span>';
        }
        setTimeout(() => {
          sendViaWhatsApp(form);
          setBookingModalOpen(false);
        }, 700);
      } finally {
        if (submitBtn) submitBtn.disabled = false;
      }
    },
    [sendViaWhatsApp]
  );

  return (
    <SiteContext.Provider
      value={{
        branding,
        customNavPages,
        bookingModalOpen,
        bookingDefaults,
        openBookingModal,
        closeBookingModal,
        videoModalSrc,
        openVideoModal,
        closeVideoModal,
        imageModal,
        openLightbox,
        closeImageModal,
        slideDrawerOpen,
        openSlideDrawer,
        closeSlideDrawer,
        mobileMenuOpen,
        toggleMobileMenu,
        closeMobileMenu,
        triggerQuickBooking,
        scrollRoomsCarousel,
        toggleInlineVideo,
        toggleReelAudio,
        handleReservationSubmit,
        sendViaWhatsApp,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) throw new Error('useSite must be used within SiteProvider');
  return ctx;
}
