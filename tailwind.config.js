/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        heading: ['Sora', 'sans-serif'],
        drama: ['Instrument Serif', 'serif'],
        mono: ['Fira Code', 'monospace'],
      },
      colors: {
        primary: '#0A0A14',
        accent: '#7B61FF',
        soft: '#F0EFF4',
        dark: '#18181B',
      },
      boxShadow: {
        glow: '0 20px 80px rgba(123, 97, 255, 0.28)',
      },
    },
  },
  plugins: [],
}
