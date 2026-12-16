/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#080808', deep: '#111111', card: '#161616',
        volt: '#B5FF57', violet: '#A78BFA', snow: '#F5F5F5', mute: '#929292',
      },
      fontFamily: {
        display: ['Syne', 'Inter', 'system-ui', 'sans-serif'],
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glow: '0 0 40px -8px rgba(181,255,87,0.45)' },
    },
  },
  plugins: [],
};
