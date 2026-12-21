import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        forest: "#123C32",
        "forest-dark": "#0B2923",
        sand: "#F5F1E8",
        gold: "#C69B52",
        ink: "#18231F"
      },
      fontFamily: {
        sans: ["Arial", "Helvetica", "sans-serif"]
      },
      boxShadow: {
        soft: "0 18px 50px rgba(18, 60, 50, 0.10)"
      }
    }
  },
  plugins: []
};
export default config;
