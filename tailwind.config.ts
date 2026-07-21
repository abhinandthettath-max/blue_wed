import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
    "./hooks/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        royal: {
          950: "#071225",
          900: "#0b1730",
          800: "#10264f",
          700: "#193d76",
        },
        ivory: {
          50: "#fffaf0",
          100: "#f8efd9",
          200: "#eadbb8",
        },
        gold: {
          100: "#fff1b8",
          300: "#f1d77d",
          500: "#c99a35",
          700: "#8d6518",
        },
        rose: {
          100: "#f8d8d9",
          300: "#df9aa4",
          500: "#af6071",
        },
        sage: {
          200: "#c8d1bd",
          500: "#78906c",
        },
      },
      fontFamily: {
        display: [
          "Baskerville",
          "Cormorant Garamond",
          "Palatino Linotype",
          "Georgia",
          "serif",
        ],
        script: [
          "Snell Roundhand",
          "Apple Chancery",
          "Brush Script MT",
          "cursive",
        ],
        body: [
          "Inter",
          "Avenir Next",
          "Segoe UI",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        bloom: "0 0 64px rgba(241, 215, 125, 0.42)",
        paper: "0 34px 100px rgba(3, 7, 18, 0.42)",
      },
      screens: {
        xs: "420px",
      },
    },
  },
  plugins: [],
};

export default config;
