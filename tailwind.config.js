/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.js"
  ],
  theme: {
    extend: {
      colors: {
        'brand-blue': '#0A1E3F',
        'brand-yellow': '#FFCC00',
        'brand-gray': '#808080',
        'brand-light': '#F8F9FA'
      },
      fontFamily: {
        'sans': ['Inter', 'sans-serif'],
        'heading': ['Outfit', 'sans-serif']
      }
    },
  },
  plugins: [],
}

