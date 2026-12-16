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
        display: ['Poppins', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
      },
      boxShadow: { glow: '0 0 40px -8px rgba(181,255,87,0.45)' },
    },
  },
  plugins: [],
};
