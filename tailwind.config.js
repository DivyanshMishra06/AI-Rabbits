/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'sans-serif'],
        body:    ['"Inter"', 'sans-serif'],
        mono:    ['"JetBrains Mono"', 'monospace'],
      },
      colors: {
        // Red — primary brand (Birlasoft-style)
        brand: {
          50:  '#fff0f2',
          100: '#ffdde2',
          200: '#ffb3be',
          300: '#ff7a90',
          400: '#ff3355',
          500: '#E31837',
          600: '#c0142e',
          700: '#9e1126',
          800: '#7d0e1e',
          900: '#5c0915',
        },
        // Orange — secondary accent
        accent: {
          300: '#fdba74',
          400: '#fb923c',
          500: '#f97316',
          600: '#ea580c',
          700: '#c2410c',
        },
        // Surface tokens — light-first
        surface: {
          900: 'rgb(var(--surface-900) / <alpha-value>)',
          800: 'rgb(var(--surface-800) / <alpha-value>)',
          700: 'rgb(var(--surface-700) / <alpha-value>)',
          600: 'rgb(var(--surface-600) / <alpha-value>)',
          500: 'rgb(var(--surface-500) / <alpha-value>)',
          400: 'rgb(var(--surface-400) / <alpha-value>)',
        },
        // Corp colors for explicit usage
        corp: {
          dark:  '#0A0A0F',
          navy:  '#0F1117',
          white: '#FFFFFF',
          light: '#F4F6F9',
          gray:  '#E5E7EB',
        },
      },
backgroundSize: {
        '300%': '300%',
        '400%': '400%',
      },
    },
  },
  plugins: [],
}
