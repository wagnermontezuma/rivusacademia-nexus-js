/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
      },
      colors: {
        'rivus-orange': '#FF4D00',
        'rivus-orange-hover': '#E64400',
        'rivus-dark': '#1A1A1A',
        'rivus-grey': '#2D2D2D',
        'rivus-text-light': '#F0F0F0',
        'rivus-text-muted': '#AAAAAA',
      }
    },
  },
  plugins: [
    require('tailwindcss-animate'),
  ],
}