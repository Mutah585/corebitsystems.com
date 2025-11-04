/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media', // авто переключение по системной теме
  content: [
    './src/**/*.{js,ts,jsx,tsx}',
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        corebit: {
          dark: '#0a0a0a',
          light: '#ededed',
          accent: '#00C2C2',
          muted: '#CCCCCC',
          overlay: '#000000', // и затем используй bg-corebit-overlay + bg-opacity-50
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
      zIndex: {
        '-10': '-10',
        '-1': '-1',
        0: '0',
        10: '10',
        20: '20',
        50: '50',
      },
      animation: {
        'fade-in': 'fadeIn 0.8s ease-out',
        'slide-up': 'slideUp 0.8s ease-out',
        bounce: 'bounce 1.5s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        slideUp: {
          '0%': { transform: 'translateY(30px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        bounce: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-8px)' },
        },
      },
    },
  },
  plugins: [],
}