/** @type {import('tailwindcss').Config} */
export default {
  content: [
    './index.html',
    './src/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        // Brand colors
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c3d66',
        },
        // Medical/Emergency colors
        danger: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        success: {
          50: '#f0fdf4',
          100: '#dcfce7',
          200: '#bbf7d0',
          300: '#86efac',
          400: '#4ade80',
          500: '#22c55e',
          600: '#16a34a',
          700: '#15803d',
          800: '#166534',
          900: '#145231',
        }
      },
      fontSize: {
        // Accessible font sizes (starting from 16px for legibility)
        xs: ['14px', { lineHeight: '1.5' }],
        sm: ['16px', { lineHeight: '1.5' }],
        base: ['18px', { lineHeight: '1.6' }],
        lg: ['20px', { lineHeight: '1.6' }],
        xl: ['24px', { lineHeight: '1.6' }],
        '2xl': ['28px', { lineHeight: '1.7' }],
        '3xl': ['32px', { lineHeight: '1.7' }],
        '4xl': ['36px', { lineHeight: '1.8' }],
      },
      minHeight: {
        // Touch target minimum size (WCAG AA: 44x44px)
        touch: '44px',
      },
      minWidth: {
        // Touch target minimum size (WCAG AA: 44x44px)
        touch: '44px',
      },
      spacing: {
        touch: '44px', // 44px for touch targets
      }
    }
  },
  plugins: []
}
