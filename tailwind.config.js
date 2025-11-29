/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'weather-blue': '#E3F2FD',
        'weather-yellow': '#FFD700',
        'weather-pink': '#FF69B4',
      },
    },
  },
  plugins: [],
}

