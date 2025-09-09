/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        burgundy: '#800020',
        'burgundy-dark': '#600018',
      },
    },
  },
  plugins: [],
};