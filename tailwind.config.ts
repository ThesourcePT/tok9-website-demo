import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: "#00FFA0",
        brandSoft: "rgb(0 255 160 / 0.1)",
        gray001: "var(--gray-001)",
        gray002: "var(--gray-002)",
        textPrimary: "var(--text-color-primary)",
        textSecondary: "var(--text-color-secondary)",
        secondary: "#101428",
        section: "var(--section-bg)",
        lightGray: "var(--gray-002)",
        ink: "#101428",
        stone: "#101428",
        haze: "var(--gray-002)",
        ember: "#ff7a59",
        gold: "#f3c969"
      },
      boxShadow: {
        glow: "0 0 40px rgba(0, 255, 160, 0.25)"
      }
    }
  },
  plugins: []
};

export default config;



