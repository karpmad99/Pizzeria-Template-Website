/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#B23A2E',
        secondary: '#7A2A22',
        lightbg: '#FBF1E1',
        text: '#2B2B2B',
        accent: '#4F6F32',
      },
      fontFamily: {
        sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['Poppins', 'Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      boxShadow: { card: '0 10px 25px -10px rgba(122, 42, 34, 0.25)' },
    },
  },
};
