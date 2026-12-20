/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        paper: "#f7f7f4",
        ink: "#202923",
        forest: "#254d3b",
        "forest-dark": "#173629",
        muted: "#6c766e",
        line: "#e4e7df",
        sage: "#dce6d9",
        amber: "#f2dfb8",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Georgia", "serif"],
      },
      boxShadow: {
        soft: "0 12px 40px rgba(27, 38, 32, 0.07)",
      },
    },
  },
  plugins: [],
};