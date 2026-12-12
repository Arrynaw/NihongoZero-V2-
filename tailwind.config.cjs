/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./index.html', './js/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', '"SF Pro Display"', 'Inter', 'sans-serif'],
        jp: ['"Noto Sans JP"', 'sans-serif'],
        mincho: ['"Shippori Mincho"', 'serif']
      },
      colors: {
        ios: {
          bg: '#FAF8F5', card: '#FFFFFF', blue: '#2E5A44', indigo: '#2E5A44',
          gold: '#B83B2A', green: '#2E5A44', orange: '#B83B2A', slate: '#1C1917',
          gray: '#78716C', sep: '#E7E2D8'
        }
      }
    }
  },
  safelist: [
    'hidden', 'block', 'flex', 'grid', 'opacity-0', 'opacity-100',
    'translate-y-0', '-translate-y-2', 'pointer-events-none'
  ],
  plugins: []
};
