import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        ember: "#FF6D29",
        canvas: "#161316",
        panel: "#1E1A1D",
        elevated: "#241F23",
      },
      borderRadius: { "4xl": "2rem" },
      fontFamily: { sans: ["Neue Montreal", "Inter", "SF Pro Display", "sans-serif"] },
    },
  },
  plugins: [],
};

export default config;
