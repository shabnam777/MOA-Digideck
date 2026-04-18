/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        gold: { 400:'#E8C35A', 500:'#C9A84C', 600:'#A8893A' },
        dark: { 900:'#030303', 800:'#080808', 700:'#0f0f0f', 600:'#161616' },
      },
      fontFamily: {
        display: ['"Cormorant Garamond"','Georgia','serif'],
        sans: ['"Inter"','system-ui','sans-serif'],
      },
    },
  },
  plugins: [],
};
