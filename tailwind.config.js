/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        noche: 'var(--noche)',
        carbon: 'var(--carbon)',
        agave: 'var(--agave)',
        cobalto: 'var(--cobalto)',
        brasa: 'var(--brasa)',
        barro: 'var(--barro)',
        cal: 'var(--cal)',
        limon: 'var(--limon)',
        muted: 'var(--cal-muted)',
      },
      fontFamily: {
        display: ['var(--font-display)'],
        serif: ['var(--font-serif)'],
        neon: ['var(--font-neon)'],
        body: ['var(--font-body)'],
      },
    },
  },
  plugins: [],
};
