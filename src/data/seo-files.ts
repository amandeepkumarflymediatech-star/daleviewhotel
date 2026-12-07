export interface SeoFilesConfig {
  siteUrl: string;
  customRobotsTxt: string;
  llmsMode: 'auto' | 'custom';
  customLlmsTxt: string;
  llmsExtraNotes: string;
  extraSitemapUrls: string;
  updatedAt: string | null;
}

export const DEFAULT_SEO_FILES_CONFIG: SeoFilesConfig = {
  siteUrl: 'https://daleviewhotel.com',
  customRobotsTxt: '',
  llmsMode: 'auto',
  customLlmsTxt: '',
  llmsExtraNotes: '',
  extraSitemapUrls: '',
  updatedAt: null,
};
