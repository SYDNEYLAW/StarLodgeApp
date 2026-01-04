/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'star-blue': '#1e3a8a', // Example brand color
        'star-gold': '#fbbf24', // Example accent
      }
    },
  },
  plugins: [],
}
