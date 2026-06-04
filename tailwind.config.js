/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "sans-serif"],
        mono: ["'DM Mono'", "monospace"],
      },
      colors: {
        cream: {
          50: "#fdfcf7",
          100: "#f9f6ed",
          200: "#f2ead6",
        },
        ink: {
          900: "#1a1410",
          800: "#2d2420",
          700: "#433830",
          600: "#5c4d42",
        },
        accent: {
          DEFAULT: "#c8622a",
          light: "#e07840",
          dark: "#a04e20",
        },
        sage: {
          DEFAULT: "#5a7a5a",
          light: "#7a9a7a",
        },
      },
      boxShadow: {
        card: "4px 4px 0px #1a1410",
        "card-hover": "6px 6px 0px #c8622a",
        "card-sm": "2px 2px 0px #1a1410",
      },
    },
  },
  plugins: [],
};
