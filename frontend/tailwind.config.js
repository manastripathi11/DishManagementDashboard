/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      },
      colors: {
        ink: "#101828",
        muted: "#667085",
        ocean: "#0E7490",
        herb: "#15803D",
        saffron: "#CA8A04",
        ember: "#DC2626"
      },
      boxShadow: {
        soft: "0 18px 45px rgba(16, 24, 40, 0.10)"
      }
    }
  },
  plugins: []
};
