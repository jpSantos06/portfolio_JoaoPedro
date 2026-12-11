/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#111111",
        copper: {
          300: "#E69A61",
          400: "#D7834D",
          500: "#B76532",
          600: "#99502A",
        },
      },
      boxShadow: {
        glow: "0 0 35px rgba(183, 101, 50, 0.16)",
      },
    },
  },
  plugins: [],
};