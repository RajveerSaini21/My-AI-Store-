/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}", // include all your React components
  ],
  theme: {
    extend: {},
  },
  darkMode: 'class', // use 'class' for ThemeProvider dark/light toggle
  plugins: [],
};
