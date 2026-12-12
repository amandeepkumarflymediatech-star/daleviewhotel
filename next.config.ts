import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  // Force Next.js 15 blocking metadata rendering so all <title>, <meta>,
  // OpenGraph, Twitter, and <link rel="canonical"> tags appear directly
  // inside <head> in View Page Source on every page.
  htmlLimitedBots: /.*/,
};

export default nextConfig;
