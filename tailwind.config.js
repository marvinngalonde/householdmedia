/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'jet-black': '#0f0f0f',
        'safety-yellow': '#FACC15',
        'construction-orange': '#F97316',
      },
      fontFamily: {
        header: ['Oswald', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      backgroundImage: {
        'hazard-tape': "repeating-linear-gradient(45deg, #FACC15, #FACC15 10px, #0f0f0f 10px, #0f0f0f 20px)",
      }
    },
  },
  plugins: [],
}
