import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        field: "#0f5f45",
        leaf: "#12805f",
        canal: "#2563eb",
        warning: "#d97706",
        fault: "#dc2626",
        slateInk: "#172033"
      },
      boxShadow: {
        panel: "0 20px 60px rgba(15, 35, 42, 0.08)"
      }
    }
  },
  plugins: []
};

export default config;
