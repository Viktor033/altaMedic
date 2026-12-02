import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{ts,tsx}',
    './src/components/**/*.{ts,tsx}',
    './src/data/**/*.{ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand Cobalt Blue (#0047AB) for B2B industrial authority & primary CTAs
        brand: {
          50: '#EEF5FF',
          100: '#DBEAFE',
          200: '#BDD8FF',
          300: '#8AB8FF',
          400: '#4E8EFF',
          500: '#1A65D6',
          600: '#0047AB',
          700: '#003A8C',
          800: '#002E70',
          900: '#002254',
        },
        // Medical Emerald / Teal (#008C72) for clinical quality & manufacturing badges
        clinical: {
          50: '#ECFDF9',
          100: '#D1FAF0',
          200: '#A3F3E0',
          300: '#65E5C9',
          400: '#27CBA9',
          500: '#00A88A',
          600: '#008C72',
          700: '#00735E',
          800: '#005A4A',
        },
        // Bright Cyan Accent (#00A8E8) for modern technical highlights & gradients
        cyanbrand: {
          50: '#ECFAFF',
          100: '#D4F3FF',
          200: '#A8E7FF',
          300: '#6AD7FF',
          400: '#28C0F8',
          500: '#00A8E8',
          600: '#0089C2',
          700: '#006C9B',
        },
        // Slate-900 aligned deep surfaces for high-contrast B2B authority blocks
        navy: {
          700: '#1E293B',
          800: '#132036',
          900: '#0F172A',
          950: '#09101E',
        },
        // Crisp medical surfaces
        surface: {
          canvas: '#F8FAFC',
          subtle: '#F1F5F9',
          pure: '#FFFFFF',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'sans-serif'],
        display: [
          'var(--font-jakarta)',
          'var(--font-inter)',
          'system-ui',
          'sans-serif',
        ],
      },
      boxShadow: {
        clinical:
          '0 1px 2px rgba(15, 23, 42, 0.05), 0 8px 24px -6px rgba(0, 71, 171, 0.09)',
        'clinical-lg':
          '0 4px 12px rgba(15, 23, 42, 0.06), 0 22px 42px -12px rgba(0, 71, 171, 0.14)',
      },
      borderRadius: {
        '2xl': '1rem',
        '3xl': '1.25rem',
      },
    },
  },
  plugins: [],
};

export default config;
