/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        spaceBg: '#050A1A',
        neonBlue: '#00D4FF',
        neonPurple: '#7B2FFF',
      },
    },
  },
  plugins: [],
}
