import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        night: "#07090d",
        ink: "#0d1218",
        stone: "#23201c",
        dune: "#b9824a",
        sand: "#d8b178",
        ember: "#e68b4a",
        cactus: "#7d9b7a",
        salt: "#f4eadb"
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        display: ["var(--font-cormorant)", "Georgia", "serif"]
      },
      boxShadow: {
        glow: "0 0 70px rgba(230,139,74,0.2)"
      }
    }
  },
  plugins: []
};

export default config;
