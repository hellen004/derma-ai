/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        // Trust/calm anchor.
        sage: {
          50: '#F3F6F1',
          100: '#E4EBDF',
          200: '#C9D8BF',
          300: '#AAC29B',
          400: '#8AAA78',
          500: '#6D8F5C',
          600: '#557347',
          700: '#405838',
          800: '#2E3F28',
          900: '#1F2B1B',
        },
        // Sparing accent — dusty rose, deliberately muted (not AI-cliché terracotta/orange).
        rose: {
          50: '#FBF4F4',
          100: '#F3E1E2',
          200: '#E5C4C6',
          300: '#D3A5A9',
          400: '#BD8890',
          500: '#A56E77',
          600: '#88565F',
          700: '#69414A',
        },
        // Warm background, not clinical white.
        bone: {
          DEFAULT: '#FAF6F0',
          100: '#FFFFFF',
          200: '#F3ECE1',
          300: '#E7DCC9',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'ui-serif', 'Georgia', 'serif'],
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
