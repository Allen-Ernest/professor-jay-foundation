/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './index.html',
    './app.js'
  ],
  theme: {
    extend: {
      colors: {
        canvas: '#f7f4ee',
        paper: '#fcfbf8',
        sand: '#efeae0',
        forest: '#112420',
        forestSoft: '#18322c',
        tealBrand: '#0f5247',
        ochre: '#d9821e',
        clay: '#b85134',
        ink: '#161c1a',
        muted: '#525d59',
        rule: '#dcd6ca'
      },
      fontFamily: {
        serif: ['Fraunces', 'Georgia', 'serif'],
        sans: ['DM Sans', 'system-ui', 'sans-serif'],
        mono: ['Space Mono', 'ui-monospace', 'monospace']
      }
    }
  },
  plugins: []
};
