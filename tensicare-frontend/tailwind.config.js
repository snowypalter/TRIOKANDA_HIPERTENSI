/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['"DM Sans"', 'system-ui', 'sans-serif'],
        heading: ['"Plus Jakarta Sans"', '"DM Sans"', 'system-ui', 'sans-serif'],
        mono: ['"DM Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      colors: {
        tealBrand: {
          DEFAULT: '#2A7B76',
          deep: '#1B4D4A',
          soft: '#DCECE5',
          mint: '#EAF5F0',
        },
        ivory: '#FAF8F5',
        darkText: '#24353B',
        neutralGray: '#6B7476',
        softBorder: '#E4E9E5',
        sage: {
          DEFAULT: '#2A7B76',
          dark: '#1B4D4A',
          deep: '#1B4D4A',
          light: '#EAF5F0',
          soft: '#DCECE5',
          border: '#E4E9E5',
        },
      },
    },
  },
  plugins: [],
};
