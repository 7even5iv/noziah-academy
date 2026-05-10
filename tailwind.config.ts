// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      // Breakpoints responsifs personnalisés
      screens: {
        'xs': '375px',
        'sm': '640px',
        'md': '768px',
        'lg': '1024px',
        'xl': '1280px',
        '2xl': '1536px',
        '3xl': '1920px',
      },
      
      // Couleurs prestige - Noir & Or
      colors: {
        prestige: {
          gold: '#C5A059',
          'gold-light': '#D4B06A',
          'gold-dark': '#A8894A',
          'gold-muted': '#8B7332',
          black: '#0A0A0A',
          'black-light': '#1A1A1A',
          'black-soft': '#111111',
          gray: '#1A1A1A',
          'gray-light': '#2A2A2A',
          'gray-muted': '#3A3A3A',
          cream: '#F5F5F7',
          'cream-dark': '#E5E5E7',
        },
        // Nuances d'or supplémentaires
        gold: {
          50: '#FDF8F0',
          100: '#FBF0E0',
          200: '#F7E1C1',
          300: '#F3D2A2',
          400: '#EFC383',
          500: '#C5A059',
          600: '#A8894A',
          700: '#8B7332',
          800: '#6E5A1F',
          900: '#51420F',
        },
        // Nuances de noir
        black: {
          50: '#E6E6E6',
          100: '#CCCCCC',
          200: '#999999',
          300: '#666666',
          400: '#333333',
          500: '#1A1A1A',
          600: '#111111',
          700: '#0A0A0A',
          800: '#050505',
          900: '#000000',
        },
      },
      
      // Polices de caractères
      fontFamily: {
        serif: ['var(--font-playfair)', 'Georgia', 'Cambria', 'Times New Roman', 'serif'],
        sans: ['var(--font-inter)', 'system-ui', '-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        display: ['var(--font-playfair)', 'Georgia', 'serif'],
        body: ['var(--font-inter)', 'system-ui', 'sans-serif'],
      },
      
      // Tailles de police responsives
      fontSize: {
        'xxs': ['0.625rem', { lineHeight: '0.75rem' }], // 10px
        'xs': ['0.75rem', { lineHeight: '1rem' }], // 12px
        'sm': ['0.875rem', { lineHeight: '1.25rem' }], // 14px
        'base': ['1rem', { lineHeight: '1.5rem' }], // 16px
        'lg': ['1.125rem', { lineHeight: '1.75rem' }], // 18px
        'xl': ['1.25rem', { lineHeight: '1.75rem' }], // 20px
        '2xl': ['1.5rem', { lineHeight: '2rem' }], // 24px
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }], // 30px
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }], // 36px
        '5xl': ['3rem', { lineHeight: '1.16' }], // 48px
        '6xl': ['3.75rem', { lineHeight: '1.12' }], // 60px
        '7xl': ['4.5rem', { lineHeight: '1.1' }], // 72px
        '8xl': ['6rem', { lineHeight: '1.05' }], // 96px
        '9xl': ['8rem', { lineHeight: '1' }], // 128px
      },
      
      // Espacements responsifs
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '26': '6.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '38': '9.5rem',
        '42': '10.5rem',
        '46': '11.5rem',
        '50': '12.5rem',
        '54': '13.5rem',
        '58': '14.5rem',
        '62': '15.5rem',
        '66': '16.5rem',
        '70': '17.5rem',
        '74': '18.5rem',
        '78': '19.5rem',
        '82': '20.5rem',
        '86': '21.5rem',
        '90': '22.5rem',
        '94': '23.5rem',
        '98': '24.5rem',
        '100': '25rem',
        '104': '26rem',
        '108': '27rem',
        '112': '28rem',
        '116': '29rem',
        '120': '30rem',
        '128': '32rem',
        '144': '36rem',
        '160': '40rem',
        '192': '48rem',
        '224': '56rem',
        '256': '64rem',
      },
      
      // Ombres personnalisées
      boxShadow: {
        'gold': '0 4px 14px 0 rgba(197, 160, 89, 0.2)',
        'gold-lg': '0 10px 25px -5px rgba(197, 160, 89, 0.3)',
        'gold-xl': '0 20px 35px -10px rgba(197, 160, 89, 0.4)',
        'gold-2xl': '0 25px 50px -12px rgba(197, 160, 89, 0.5)',
        'gold-inner': 'inset 0 2px 4px 0 rgba(197, 160, 89, 0.1)',
        'black': '0 4px 14px 0 rgba(0, 0, 0, 0.3)',
        'black-lg': '0 10px 25px -5px rgba(0, 0, 0, 0.4)',
        'black-xl': '0 20px 35px -10px rgba(0, 0, 0, 0.5)',
      },
      
      // Dégradés
      backgroundImage: {
        'gradient-gold': 'linear-gradient(135deg, #C5A059 0%, #A8894A 50%, #C5A059 100%)',
        'gradient-gold-horizontal': 'linear-gradient(90deg, #C5A059 0%, #D4B06A 50%, #C5A059 100%)',
        'gradient-black-gold': 'linear-gradient(135deg, #0A0A0A 0%, #1A1A1A 50%, #C5A059 100%)',
        'gradient-radial': 'radial-gradient(circle, var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
      },
      
      // Animations personnalisées
      animation: {
        'pulse-slow': 'pulse-slow 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'glow': 'glow 1.5s ease-in-out infinite',
        'spin-slow': 'spin-slow 20s linear infinite',
        'gradient-shift': 'gradient-shift 3s ease infinite',
        'blur-in': 'blurIn 0.6s ease-out forwards',
        'slide-up-bounce': 'slideUpBounce 0.8s ease-out forwards',
        'fade-in-scale': 'fadeInScale 0.5s ease-out forwards',
        'marquee': 'marquee 15s linear infinite',
        'badge-pulse': 'badge-pulse 2s infinite',
        'float': 'float 6s ease-in-out infinite',
        'float-reverse': 'float-reverse 6s ease-in-out infinite',
        'scale-pulse': 'scalePulse 2s ease-in-out infinite',
      },
      
      // Transitions personnalisées
      transitionTimingFunction: {
        'bounce-in': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'bounce-out': 'cubic-bezier(0.34, 1.56, 0.64, 1)',
        'smooth': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
      
      // Backdrop blur
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px',
      },
      
      // Opacité
      opacity: {
        '1': '0.01',
        '2': '0.02',
        '3': '0.03',
        '4': '0.04',
        '5': '0.05',
        '6': '0.06',
        '7': '0.07',
        '8': '0.08',
        '9': '0.09',
        '10': '0.1',
        '15': '0.15',
        '25': '0.25',
        '75': '0.75',
        '85': '0.85',
        '95': '0.95',
      },
      
      // Z-index
      zIndex: {
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
        '10': '10',
        '20': '20',
        '30': '30',
        '40': '40',
        '50': '50',
        '60': '60',
        '70': '70',
        '80': '80',
        '90': '90',
        '100': '100',
        'auto': 'auto',
      },
      
      // Largeur minimale
      minWidth: {
        '0': '0',
        '1/4': '25%',
        '1/2': '50%',
        '3/4': '75%',
        'full': '100%',
        'screen': '100vw',
      },
      
      // Hauteur minimale
      minHeight: {
        '0': '0',
        '1/4': '25vh',
        '1/2': '50vh',
        '3/4': '75vh',
        'full': '100%',
        'screen': '100vh',
      },
      
      // Touch target size (pour mobile)
      touchAction: {
        'pan-y': 'pan-y',
        'pinch-zoom': 'pinch-zoom',
      },
    },
  },
  plugins: [
    require('@tailwindcss/forms')({
      strategy: 'class',
    }),
    require('@tailwindcss/typography'),
    require('@tailwindcss/aspect-ratio'),
    require('tailwindcss-safe-area'),
  ],
  future: {
    hoverOnlyWhenSupported: true,
  },
  experimental: {
    optimizeUniversalDefaults: true,
  },
};

export default config;