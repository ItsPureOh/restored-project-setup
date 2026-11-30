/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: '#F1EDE3',
        parchment: '#E4DCCB',
        stone: '#C8BEAD',
        gold: '#A88D60',
        ink: '#302A24',
        burgundy: '#542B36',
        gallery: '#353C32',
        powder: '#A9C0CE',
        blush: '#D8B7B4',
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'Times New Roman', 'serif'],
        display: ['"Bodoni Moda"', '"Cormorant Garamond"', 'Georgia', 'serif'],
        sans: ['Jost', 'Inter', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        label: '0.34em',
      },
      boxShadow: {
        plate: '0 30px 70px -40px rgba(48,42,36,0.45)',
        frame: '0 40px 90px -50px rgba(48,42,36,0.55)',
      },
      transitionTimingFunction: {
        exhibition: 'cubic-bezier(0.16, 1, 0.3, 1)',
      },
    },
  },
  plugins: [],
}
