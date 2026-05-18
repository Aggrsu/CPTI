/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        warm: {
          50: '#FFF5F0',
          100: '#FFEDE0',
          200: '#FFD4C4',
        },
        coral: {
          300: '#FCA5A5',
          400: '#F97373',
          500: '#F85C5C',
        },
        honey: '#FBBF6B',
        cocoa: '#4A3535',
        rose: '#9E7B7B',
      },
      fontFamily: {
        sans: ['"PingFang SC"', '"Hiragino Sans GB"', '"Microsoft YaHei"', 'sans-serif'],
      },
      animation: {
        'float-up': 'floatUp 8s ease-in-out infinite',
        'float-up-delayed': 'floatUp 10s ease-in-out 2s infinite',
        'float-up-slow': 'floatUp 12s ease-in-out 4s infinite',
        'pulse-glow': 'pulseGlow 2.5s ease-in-out infinite',
        'fade-in-up': 'fadeInUp 0.6s ease-out forwards',
        'spin-slow': 'spin 20s linear infinite',
        'spin-slower': 'spin 30s linear infinite reverse',
        'shimmer': 'shimmer 2s ease-in-out infinite',
        'float-particle': 'floatParticle 6s ease-in-out infinite',
      },
      keyframes: {
        floatUp: {
          '0%': { transform: 'translateY(0) rotate(0deg)', opacity: '0.3' },
          '50%': { transform: 'translateY(-40px) rotate(10deg)', opacity: '0.6' },
          '100%': { transform: 'translateY(-80px) rotate(0deg)', opacity: '0' },
        },
        pulseGlow: {
          '0%, 100%': { boxShadow: '0 0 8px rgba(249, 115, 115, 0.3)' },
          '50%': { boxShadow: '0 0 24px rgba(249, 115, 115, 0.6)' },
        },
        fadeInUp: {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        floatParticle: {
          '0%, 100%': { transform: 'translateY(0) translateX(0)', opacity: '0.4' },
          '50%':      { transform: 'translateY(-12px) translateX(6px)', opacity: '0.8' },
        },
      },
    },
  },
  plugins: [],
}
