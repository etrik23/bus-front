import { nextui } from '@nextui-org/react'
import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './node_modules/@nextui-org/theme/dist/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Azul tinta: hero, sidebar y textos fuertes
        ink: {
          DEFAULT: '#0F172A',
          800: '#1B2437',
          700: '#273149',
          600: '#3A4660',
          500: '#5B6784',
        },
        // Arena: fondos cálidos
        sand: {
          50: '#FDFBF7',
          100: '#FAF6F0',
          200: '#F1E9DC',
          300: '#E4D8C4',
        },
        // Terracota: color de marca
        brand: {
          50: '#FFF4ED',
          100: '#FFE6D5',
          200: '#FEC9A8',
          300: '#FDA470',
          400: '#FB7A3A',
          500: '#F25A16',
          600: '#D9480F',
          700: '#B3380D',
          800: '#8F2F12',
          900: '#742A12',
        },
      },
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
        display: ['var(--font-display)', 'var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 12px 32px -14px rgba(15, 23, 42, 0.22)',
        lift: '0 20px 40px -18px rgba(15, 23, 42, 0.35)',
      },
      keyframes: {
        'fade-up': {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
      },
      animation: {
        'fade-up': 'fade-up 0.5s ease-out both',
      },
    },
  },
  darkMode: 'class',
  plugins: [
    nextui({
      defaultTheme: 'light',
      themes: {
        light: {
          colors: {
            background: '#FAF6F0',
            foreground: '#0F172A',
            primary: { DEFAULT: '#D9480F', foreground: '#FFFFFF' },
            secondary: { DEFAULT: '#0F766E', foreground: '#FFFFFF' },
            success: { DEFAULT: '#15803D', foreground: '#FFFFFF' },
            warning: { DEFAULT: '#B45309', foreground: '#FFFFFF' },
            danger: { DEFAULT: '#B91C1C', foreground: '#FFFFFF' },
          },
        },
      },
    }),
  ],
}
export default config
