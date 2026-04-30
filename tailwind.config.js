/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: '#FDF6EE',
          100: '#FAE8D0',
          200: '#F5D1A1',
          300: '#E8B06A',
          400: '#D4913A',
          500: '#B8751F',
          600: '#9A5F18',
          700: '#7A4B13',
          800: '#5C380E',
          900: '#3D250A',
          gray: '#6B5D50',
        },
        cream: {
          50: '#FFFDF9',
          100: '#FDF6EE',
          200: '#F9EDE0',
          300: '#F3E0CC',
        },
        warm: {
          50: '#FFF9F2',
          100: '#FFF3E6',
          200: '#FFE8CC',
          300: '#FFD9AD',
          gray: '#8B7E74',
        },
      },
      fontFamily: {
        poppins: ['Poppins', 'system-ui', 'sans-serif'],
        inter: ['Inter', 'system-ui', 'sans-serif'],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.5rem',
      },
      boxShadow: {
        'warm': '0 4px 20px rgba(184, 117, 31, 0.08)',
        'warm-lg': '0 10px 40px rgba(184, 117, 31, 0.12)',
        'card': '0 2px 12px rgba(0, 0, 0, 0.04)',
        'card-hover': '0 8px 30px rgba(0, 0, 0, 0.08)',
      },
    },
  },
  plugins: [],
}
