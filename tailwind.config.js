/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: "#ffffff",
        secondary: "#4f46e5",
        tertiary: "#1e293b",
        "black-100": "#1e293b",
        "black-200": "#0f172a",
        "white-100": "#f8fafc",
      },
      boxShadow: {
        card: "0px 35px 120px -15px rgba(0, 0, 0, 0.1)",
      },
      screens: {
        xs: "450px",
      },
    },
  },
  plugins: [],
} 