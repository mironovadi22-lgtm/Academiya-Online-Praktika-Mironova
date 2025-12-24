export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        'pacifico': ['Pacifico', 'cursive'],
        'manrope': ['Manrope', 'sans-serif'],
      },
      colors: {
        'accent-red': '#E75B54',
        'accent-blue': '#4269A7',
        'light-blue': '#91B3FA',
        'dark-blue': '#09005D',
        'purple': '#1A0F91',
        'pink': '#FF928E',
      },
      boxShadow: {
        'custom': '0px 1px 20px rgba(0, 0, 0, 0.25)',
        'course': '0px 4px 4px rgba(0, 0, 0, 0.25)',
      }
    },
  },
  plugins: [],
}