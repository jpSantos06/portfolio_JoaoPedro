/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#0a0f1c",
        electric: "#06b6d4",
      },
      boxShadow: {
        glow: "0 0 35px rgba(6, 182, 212, 0.12)",
      },
    },
  },
  plugins: [],
};