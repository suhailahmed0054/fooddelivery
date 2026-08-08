import type { Config } from 'tailwindcss';

const config: Config = {
  content: ['./app/**/*.{js,ts,jsx,tsx}', './components/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#131817',
        canvas: '#F4F1EA',
        stone: '#D9D2C5',
        bronze: '#B18F54',
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Iowan Old Style', 'Baskerville', 'Times New Roman', 'serif'],
      },
      boxShadow: {
        elevated: '0 24px 70px rgba(19, 24, 23, 0.14)',
      },
    },
  },
  plugins: [],
};

export default config;
