/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
      },
      colors: {
        'sage': {
          DEFAULT: '#2E5A44',
          dark: '#234534',
          light: '#ECFDF5',
          border: '#D1FAE5',
        },
        'alabaster': '#F7F7F4',
        'charcoal': '#27272A',
        // Earthy color palette inspired by Juniper Finch design
        'teal': {
          900: '#2d5a52',
          800: '#3d7066',
          700: '#4d867a',
          600: '#5d9c8e',
          500: '#6db2a2',
          400: '#7dc8b6',
          300: '#8ddeca',
          200: '#aee8de',
          100: '#cef2ee',
          50: '#e8f9f6',
        },
        'orange': {
          600: '#c97e4d',
          500: '#d97e4d',
          400: '#e39c73',
          300: '#ecb89a',
          200: '#f5d4c1',
          100: '#fae8e0',
        },
        'brown': {
          900: '#5c4a3d',
          800: '#6d5a4d',
          700: '#7e6a5d',
          600: '#8f7a6d',
          500: '#a0906d',
          400: '#b1a08d',
          300: '#c2b0ad',
          200: '#d3c0cd',
          100: '#e4d0dd',
        },
        'cream': {
          50: '#faf7f2',
          100: '#f5ede4',
          200: '#ebe3d6',
          300: '#ddd4c0',
          400: '#cfc5aa',
          500: '#c1b694',
          600: '#b3a77e',
          700: '#a59868',
          800: '#978952',
          900: '#89783c',
        },
      },
    },
  },
  plugins: [],
}
