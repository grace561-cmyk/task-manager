/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        paper: '#FAF6EF',
        ink: '#21262B',
        'ink-soft': '#5B6470',
        amber: '#C68A1F',
        terracotta: '#C1502E',
        sage: '#5C7A5E',
        hairline: '#DDD5C5'
      },
      fontFamily: {
        display: ['Fraunces', 'serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"IBM Plex Mono"', 'monospace']
      }
    }
  },
  plugins: []
};
