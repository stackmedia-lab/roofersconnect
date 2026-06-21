import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx}", "./components/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0F1117",
        card: "#1E2330",
        border: "#2A3144",
        amber: { DEFAULT: "#F59E0B", light: "#FCD34D", dark: "#D97706" },
        muted: "#6B7280",
        subtle: "#374151",
      },
      fontFamily: { sans: ["Inter", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
