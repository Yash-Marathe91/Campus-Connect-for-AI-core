import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0A0A0B",
        foreground: "#E2E2E2",
        primary: {
          DEFAULT: "#8B5CF6",
          glow: "rgba(139, 92, 246, 0.5)",
        },
        secondary: {
          DEFAULT: "#06B6D4",
          glow: "rgba(6, 182, 212, 0.5)",
        },
        tertiary: "#EC4899",
        surface: {
          1: "#161618",
          2: "#27272A",
        },
      },
      fontFamily: {
        inter: ["var(--font-inter)", "sans-serif"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-conic": "conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))",
      },
    },
  },
  plugins: [],
};

export default config;
