import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/lib/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        mise: {
          navy: '#fdfbf7', // Primary Light Background
          'navy-light': '#ffffff', // Secondary Light Background
          'navy-mid': '#f3f4f6', // Light Gray Border/Highlight
          gold: '#c9a84c', 
          'gold-light': '#ebd699', // Brighter gold
          'gold-dark': '#a68a3a',
          pearl: '#0f172a', // Primary Dark Text
          'pearl-dark': '#1e293b', // Secondary Dark Text
          slate: '#475569', // Muted Text
          'slate-dark': '#334155', // Darker text
          charcoal: '#f8fafc', // Light card background
          accent: '#d4af37',
        },
      },
      fontFamily: {
        display: ['Playfair Display', 'Georgia', 'serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        'hero': ['clamp(3rem, 6vw, 7rem)', { lineHeight: '1.05', letterSpacing: '-0.02em' }],
        'section-title': ['clamp(2rem, 4vw, 3.5rem)', { lineHeight: '1.1', letterSpacing: '-0.01em' }],
        'section-subtitle': ['clamp(1.125rem, 2vw, 1.5rem)', { lineHeight: '1.5' }],
      },
      spacing: {
        '18': '4.5rem',
        '22': '5.5rem',
        '30': '7.5rem',
        '34': '8.5rem',
        '128': '32rem',
      },
      animation: {
        'marquee': 'marquee 40s linear infinite',
        'marquee-reverse': 'marquee-reverse 40s linear infinite',
        'shimmer': 'shimmer 2.5s ease-in-out infinite',
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'float': 'float 6s ease-in-out infinite',
        'fade-in': 'fadeIn 0.8s ease-out forwards',
        'slide-up': 'slideUp 0.8s ease-out forwards',
        'counter-glow': 'counterGlow 1.5s ease-out forwards',
      },
      keyframes: {
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        'marquee-reverse': {
          '0%': { transform: 'translateX(-50%)' },
          '100%': { transform: 'translateX(0%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        'pulse-glow': {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201, 168, 76, 0.3)' },
          '50%': { boxShadow: '0 0 40px rgba(201, 168, 76, 0.6)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-10px)' },
        },
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(40px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        counterGlow: {
          '0%': { textShadow: '0 0 0px rgba(201, 168, 76, 0)' },
          '50%': { textShadow: '0 0 20px rgba(201, 168, 76, 0.5)' },
          '100%': { textShadow: '0 0 0px rgba(201, 168, 76, 0)' },
        },
      },
      backgroundImage: {
        'gradient-luxury': 'linear-gradient(135deg, #fdfbf7 0%, #f3f4f6 50%, #ffffff 100%)',
        'gradient-gold': 'linear-gradient(135deg, #c9a84c 0%, #e0c97f 50%, #c9a84c 100%)',
        'gradient-radial': 'radial-gradient(circle at center, var(--tw-gradient-stops))',
      },
      backdropBlur: {
        xs: '2px',
      },
    },
  },
  plugins: [],
};

export default config;
