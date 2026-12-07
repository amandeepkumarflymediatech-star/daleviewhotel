'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Header } from './Header';
import { SlideDrawer } from './SlideDrawer';
import { Footer } from './Footer';
import { FloatingActions } from './FloatingActions';
import { BookingModal } from './BookingModal';
import { MediaModals } from './MediaModals';

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAdmin = pathname === '/admin' || pathname.startsWith('/admin/');

  if (isAdmin) {
    return <main>{children}</main>;
  }

  return (
    <>
      <Header />
      <SlideDrawer />
      <main>{children}</main>
      <Footer />
      <FloatingActions />
      <BookingModal />
      <MediaModals />
    </>
  );
}
