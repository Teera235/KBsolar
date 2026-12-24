/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      fontFamily: {
        'sans': ['IBM Plex Sans Thai', 'system-ui', 'sans-serif'],
        'heading': ['Bai Jamjuree', 'IBM Plex Sans Thai', 'system-ui', 'sans-serif'],
      },
      colors: {
        'kb-orange': '#F97316',
        'kb-orange-dark': '#C2410C',
        'kb-dark': '#0D1B2E',
        'kb-gray': '#5B6675',
        'kb-light': '#F2F5F8',
      },
    },
  },
  plugins: [],
}
