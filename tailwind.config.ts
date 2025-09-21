import type { Config } from "tailwindcss";
const colors = require('tailwindcss/colors')

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ...colors,
        primary: "#3B82F6",
        dark: {
          50: "#192841",
          100: "#1A2A47", 
          200: "#1B2C4D",
          300: "#1C2E53",
          400: "#1D3059",
          500: "#192841",
          600: "#1A2A47",
          700: "#1B2C4D",
          800: "#192841",
          900: "#1A2A47",
        },
        "dark-2": "#192841",
        "dark-3": "#1A2A47",
        "dark-6": "#E5E7EB",
      },
    },
  },
  plugins: [require("tailgrids/plugin")],
};
export default config;
