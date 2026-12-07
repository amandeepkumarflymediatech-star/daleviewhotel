import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        gold: {
          50: '#faf7f2',
          100: '#f4ede2',
          200: '#e8dbc5',
          300: '#d7c09e',
          400: '#c5a374',
          500: '#aa8453',
          600: '#997344',
          700: '#7f5c35',
          800: '#674a2d',
          900: '#543d26',
        },
        dark: {
          800: '#1c2025',
          850: '#171b1f',
          900: '#121518',
          950: '#0d1012',
        },
      },
      fontFamily: {
        serif: ['var(--font-gilda)', 'Georgia', 'serif'],
        condensed: ['var(--font-barlow-condensed)', 'sans-serif'],
        sans: ['var(--font-jakarta)', 'var(--font-barlow)', 'system-ui', 'sans-serif'],
      },
      transitionDuration: {
        400: '400ms',
      },
    },
  },
  plugins: [],
};

export default config;
