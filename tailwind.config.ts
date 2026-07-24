import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/features/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#fffcf5",
        surface: "#fffdf8",
        border: "#141414",
        foreground: "#101010",
        muted: {
          DEFAULT: "#f0ebe1",
          foreground: "#343434",
        },
        purple: {
          DEFAULT: "#704bd7",
          dark: "#5532b8",
          light: "#a78bfa",
        },
        yellow: {
          DEFAULT: "#ffd75e",
          dark: "#e5bc3f",
        },
        sky: {
          DEFAULT: "#6ed0f5",
          dark: "#4ab8e0",
        },
        green: {
          DEFAULT: "#69d3a2",
          dark: "#4cb886",
        },
        orange: {
          DEFAULT: "#ff9f5c",
          dark: "#e07d3b",
        },
        card: {
          DEFAULT: "#fffdf8",
          foreground: "#101010",
        },
      },
      borderRadius: {
        sm: "9px",
        md: "14px",
        lg: "24px",
      },
      boxShadow: {
        hard: "0 4px 0 rgba(20, 20, 20, 0.14)",
        "hard-lg": "4px 4px 0px #141414",
        "hard-sm": "2px 2px 0px #141414",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
