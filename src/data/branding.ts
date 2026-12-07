export interface SiteBrandingConfig {
  brandName: string;
  brandSub: string;
  phoneDisplay: string;
  phoneRaw: string;
  whatsappNumber: string;
  email: string;
  address: string;
  footerBio: string;
  copyrightText: string;
  instagramUrl: string;
  facebookUrl: string;
  youtubeUrl: string;
  announcementBanner: string;
}

export interface CustomNavItem {
  slug: string;
  navLabel: string;
}

export const DEFAULT_SITE_BRANDING: SiteBrandingConfig = {
  brandName: 'DALE VIEW',
  brandSub: 'BY CARLTON SUITES',
  phoneDisplay: '+91 62841 06536',
  phoneRaw: '+916284106536',
  whatsappNumber: '916284106536',
  email: 'daleviewhotel@gmail.com',
  address: '07 Mile, Kanyal Road, Simsa Village, Manali, HP 175131',
  footerBio:
    "Boutique mountain sanctuary set amidst Simsa Village's apple orchards. 32 spacious balcony rooms, panoramic Himalayan vistas, and round-the-clock warm hospitality.",
  copyrightText: '© 2026 Hotel Dale View by Carlton Suites. All rights reserved.',
  instagramUrl: 'https://www.instagram.com/daleviewhotel',
  facebookUrl: 'https://www.facebook.com/profile.php?id=61596289169932',
  youtubeUrl: 'https://www.youtube.com/channel/UClibVbiXwsbS1fbMBzbx-VA',
  announcementBanner: '',
};
