/** @type {import('tailwindcss').Config} */
export default {
  content: [
    // This tells Tailwind to scan all files in the src folder for classes
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [],
}
