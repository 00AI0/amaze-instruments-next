import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eff6ff",
          700: "#1459b8",
          900: "#10233f",
        },
      },
    },
  },
  plugins: [],
};

export default config;
