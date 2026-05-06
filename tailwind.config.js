/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        forest: "#14211a",
        moss: "#53624a",
        sage: "#a8b59b",
        clay: "#b77955",
        cream: "#f3eee4",
        linen: "#fbf8f1",
        dusk: "#28352e"
      },
      fontFamily: {
        display: ["Cormorant Garamond", "Georgia", "serif"],
        body: ["Inter", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 16px 42px rgba(20, 33, 26, 0.18)",
        soft: "0 12px 34px rgba(20, 33, 26, 0.11)"
      }
    }
  },
  plugins: []
};
