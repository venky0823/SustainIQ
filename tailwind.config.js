/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        grass: '#5DA130',
        'grass-dark': '#437A20',
        dirt: '#8B5A2B',
        'dirt-dark': '#5E3B1A',
        stone: '#7F7F7F',
        'stone-light': '#A3A3A3',
        deepslate: '#3C3C3C',
        'deepslate-dark': '#1F1F1F',
        diamond: '#2DD4D4',
        gold: '#FCDB05',
        redstone: '#B91C1C',
        tooltip: '#100010',
        'tooltip-border': '#5000FF',
      },
      fontFamily: {
        pixel: ['"Press Start 2P"', 'monospace'],
        vt: ['"VT323"', 'monospace'],
      },
      boxShadow: {
        pixel: '4px 4px 0px #1A1A1A',
        'pixel-sm': '2px 2px 0px #1A1A1A',
        'pixel-lg': '6px 6px 0px #111111',
      },
    },
  },
  plugins: [],
};
