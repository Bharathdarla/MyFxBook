import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#0f1419",
        foreground: "#ffffff",
        card: "#1a1f2e",
        "card-border": "#2a3142",
        primary: "#0066ff",
        "primary-dark": "#0052cc",
        success: "#00c853",
        danger: "#ff3333",
        warning: "#ff9800",
        muted: "#6b7280",
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
};
export default config;
