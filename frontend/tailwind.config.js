/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        teal: {
          DEFAULT: '#0D5C63',
          50: '#E8F4F5',
          100: '#C5E4E7',
          200: '#8FC9CF',
          300: '#59ADB7',
          400: '#2D8A94',
          500: '#0D5C63',
          600: '#0A4A50',
          700: '#08393E',
          800: '#05282C',
          900: '#03171A',
        },
        coral: {
          DEFAULT: '#FF6B6B',
          50: '#FFF0F0',
          100: '#FFD6D6',
          200: '#FFADAD',
          300: '#FF8585',
          400: '#FF6B6B',
          500: '#FF4444',
          600: '#E62E2E',
        },
        bone: {
          DEFAULT: '#F9F6F0',
          50: '#FDFCFA',
          100: '#F9F6F0',
          200: '#F0EBE0',
          300: '#E5DDD0',
        },
      },
      fontFamily: {
        display: ['"Space Grotesk"', 'system-ui', 'sans-serif'],
        body: ['Inter', 'system-ui', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      boxShadow: {
        soft: '0 8px 30px rgb(0 0 0 / 0.04)',
        lift: '0 12px 40px rgb(0 0 0 / 0.08)',
        glow: '0 0 40px rgb(13 92 99 / 0.15)',
      },
      borderRadius: {
        xl: '12px',
        '2xl': '16px',
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'pulse-soft': 'pulseSoft 2s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(12px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.7' },
        },
      },
    },
  },
  plugins: [],
};
