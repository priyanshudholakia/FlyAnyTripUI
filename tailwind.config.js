/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          red: '#E61E2A',
          black: '#000000',
          white: '#FFFFFF',
          ink: '#111111',
          'off-white': '#F8F9FA',
          onyx: '#0A0A0A',
        }
      },
      fontFamily: {
        inter: ['Plus Jakarta Sans', 'sans-serif'],
        serif: ['Playfair Display', 'serif'],
        fun: ['Playfair Display', 'serif'],
      },
      borderRadius: {
        bento: '20px',
        card: '24px',
      },
      boxShadow: {
        premium: '0 20px 40px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.02)',
        silk:    '0 20px 40px rgba(0,0,0,0.06), 0 1px 2px rgba(0,0,0,0.04)',
        float:   '0 24px 48px rgba(0,0,0,0.10), 0 2px 6px rgba(0,0,0,0.04)',
        bento:   '0 4px 20px rgba(0,0,0,0.04), 0 1px 3px rgba(0,0,0,0.03)',
        cinematic: '0 40px 80px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)',
      }
    },
  },
  plugins: [],
}
