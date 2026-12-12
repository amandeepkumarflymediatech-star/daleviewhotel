import type { Metadata, Viewport } from 'next';
import { headers } from 'next/headers';
import {
  Barlow,
  Barlow_Condensed,
  Gilda_Display,
  Plus_Jakarta_Sans,
} from 'next/font/google';
import '@fortawesome/fontawesome-free/css/all.min.css';
import 'aos/dist/aos.css';
import './globals.css';
import { SiteProvider } from '@/components/SiteContext';
import { SiteChrome } from '@/components/SiteChrome';
import {
  GlobalFooterScripts,
  GlobalHeaderScripts,
} from '@/components/GlobalScripts';
import { JsonLd } from '@/components/JsonLd';
import { getGlobalScripts } from '@/lib/settings';
import { getSiteBranding } from '@/lib/site-config';
import { listPublishedCustomPages } from '@/lib/custom-pages';
import { getHeadJsonLdForPath } from '@/lib/seo-db';

const gildaDisplay = Gilda_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-gilda',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['300', '400', '500', '600', '700', '800'],
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const barlow = Barlow({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow',
  display: 'swap',
});

const barlowCondensed = Barlow_Condensed({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-barlow-condensed',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://daleviewhotel.com'),
  title: {
    default: 'Best Hotel in Manali | Family Hotel at Affordable Rates',
    template: '%s',
  },
  description:
    'Looking for a hotel in Manali? Stay at Dale View on Kanyal Road with 32 spacious rooms, mountain and apple orchard views. Check tariffs and book directly.',
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/assets/images/favicon.svg', type: 'image/svg+xml' },
      { url: '/assets/images/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/assets/images/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon.ico', type: 'image/x-icon' },
    ],
    apple: [{ url: '/assets/images/apple-touch-icon.png', sizes: '180x180' }],
  },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#0e1114',
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  let pathname = '/';
  try {
    const h = await headers();
    pathname = h.get('x-pathname') || '/';
  } catch {
    pathname = '/';
  }

  const [scripts, branding, customPages, headJsonLd] = await Promise.all([
    getGlobalScripts(),
    getSiteBranding(),
    listPublishedCustomPages(),
    getHeadJsonLdForPath(pathname),
  ]);

  const customNavPages = customPages
    .filter((p) => p.showInNav)
    .map((p) => ({ slug: p.slug, navLabel: p.navLabel || p.title }));

  return (
    <html
      lang="en"
      className={`scroll-smooth ${gildaDisplay.variable} ${plusJakartaSans.variable} ${barlow.variable} ${barlowCondensed.variable}`}
    >
      <head>
        {headJsonLd.length > 0 && <JsonLd data={headJsonLd} />}
        <GlobalHeaderScripts html={scripts.headerScripts} />
      </head>
      <body className="bg-[#faf8f5] text-[#222222] font-sans antialiased selection:bg-gold-500 selection:text-white w-full max-w-full overflow-x-hidden relative m-0 p-0">
        <SiteProvider branding={branding} customNavPages={customNavPages}>
          <SiteChrome>{children}</SiteChrome>
        </SiteProvider>
        <GlobalFooterScripts html={scripts.footerScripts} />
      </body>
    </html>
  );
}
