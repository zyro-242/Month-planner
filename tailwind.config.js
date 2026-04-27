/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        kawaii: {
          bg: '#FDF5E6',
          progressHigh: '#EDC161',
          progressMid: '#E69F73',
          priority: '#F1A3A3',
          regular: '#A6D5EC',
          text: '#3D3D3D',
          white: '#FFFFFF',
          border: '#D9C8B5',
          completedGreen: '#85C1A2',
        }
      },
      fontFamily: {
        bubblegum: ['"Bubblegum Sans"', 'cursive'],
        sans: ['"Inter"', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
