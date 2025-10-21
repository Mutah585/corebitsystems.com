/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'media',  // авто переключение по теме системы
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
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)', 'sans-serif'],
        mono: ['var(--font-geist-mono)', 'monospace'],
      },
    },
  },
  plugins: [],
}