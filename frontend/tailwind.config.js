/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'dynasty': {
          gold: '#D4AF37',
          red: '#8B0000',
          jade: '#00A86B',
          ink: '#1a1a2e',
          paper: '#F5F5DC',
          bronze: '#CD7F32'
        }
      },
      fontFamily: {
        'chinese': ['Noto Serif SC', 'serif'],
      }
    },
  },
  plugins: [],
}
