/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        charcoal: {
          DEFAULT: "#0d0d0d",
          light: "#1a1a1a",
          muted: "#2a2a2a",
        },
        cream: {
          DEFAULT: "#f5f0e8",
          soft: "#e8e0d4",
          muted: "#c4b8a8",
        },
        accent: {
          DEFAULT: "#8b7355",
          glow: "#a89070",
        },
      },
      fontFamily: {
        serif: ['"Cormorant Garamond"', "Georgia", "serif"],
        display: ['"Playfair Display"', "Georgia", "serif"],
      },
      animation: {
        "fade-in": "fadeIn 1.2s ease-out forwards",
        "grain": "grain 8s steps(10) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        grain: {
          "0%, 100%": { transform: "translate(0, 0)" },
          "10%": { transform: "translate(-2%, -3%)" },
          "30%": { transform: "translate(1%, -1%)" },
          "50%": { transform: "translate(-1%, 2%)" },
          "70%": { transform: "translate(2%, 1%)" },
          "90%": { transform: "translate(-1%, -2%)" },
        },
      },
    },
  },
  plugins: [],
};
