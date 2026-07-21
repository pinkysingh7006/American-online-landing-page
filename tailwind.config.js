/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0b2c6b',
        blue: '#1a56db',
        green: '#0e9f6e',
        lightblue: '#eef4ff',
        borderc: '#d9e4f5',
      },
    },
  },
  plugins: [],
};
