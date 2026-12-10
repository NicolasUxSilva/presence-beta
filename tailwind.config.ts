import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"],
  theme: { extend: { colors: { forest: "#263F39", sand: "#EAE4D9", ink: "#242424" } } },
  plugins: [],
};
export default config;
