/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        navy: { 900: '#0B1120', 800: '#0F1629', 700: '#131D35', 600: '#1A2540', 500: '#1E2B47' },
        blue: { 600: '#2563EB', 500: '#3B82F6', 400: '#60A5FA' },
      },
      fontFamily: { sans: ['Inter', 'sans-serif'] },
    },
  },
  plugins: [],
}
