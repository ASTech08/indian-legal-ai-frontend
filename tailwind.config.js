/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#fef6ee',
          100: '#fdebd6',
          200: '#f9d3ad',
          300: '#f5b479',
          400: '#f08943',
          500: '#ec671e',
          600: '#dd4d14',
          700: '#b73813',
          800: '#922e17',
          900: '#762815',
        },
      },
    },
  },
  plugins: [],
}
