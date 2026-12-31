import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ink: "#17253A",
        navy: "#1E3048",
        gold: "#B79A62",
        paper: "#F6F4EF",
        line: "#E7E4DC"
      },
      boxShadow: {
        soft: "0 10px 30px rgba(25, 38, 56, 0.06)"
      }
    }
  },
  plugins: []
};
export default config;
