import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: { pink: "#F4A7B9", soft: "#FCE5EA", cream: "#FFF9F1", berry: "#E85D75", matcha: "#A7B88A", choco: "#604437", ink: "#292323" },
      fontFamily: { heading: ["var(--font-heading)", "sans-serif"], body: ["var(--font-body)", "sans-serif"] },
    },
  },
  plugins: [],
};
export default config;
