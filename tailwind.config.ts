import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        star: {
          black: "#000000",
          wine: "#7A0008",
          gold: "#D4AF37",
          white: "#F5F5F5",
          charcoal: "#100E0E",
          nude: "#E6D0B8",
          champagne: "#F3D987",
        },
        cortex: {
          bg: "#000000",
          secondary: "#120305",
          text: "#F5F5F5",
          muted: "#B8AAA0",
          blue: "#D4AF37",
          purple: "#7A0008",
          cyan: "#D4AF37",
        },
      },
      fontFamily: {
        display: ["Didot", "Bodoni 72", "Bodoni MT", "Georgia", "serif"],
        sans: ["Century Gothic", "Montserrat", "Avenir Next", "Arial", "sans-serif"],
      },
      boxShadow: {
        gold: "0 0 42px rgba(212, 175, 55, 0.22)",
        wine: "0 34px 120px rgba(122, 0, 8, 0.35)",
      },
    },
  },
  plugins: [],
} satisfies Config;
