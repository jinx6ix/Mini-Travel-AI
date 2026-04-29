import type { Config } from "tailwindcss";
const config: Config = {
  content: ["./pages/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./app/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        savanna: { 50:"#fdf8f0",100:"#f8eddb",200:"#f0d9b0",300:"#e5c07e",400:"#d4a048",500:"#c4882a",600:"#a96d1e",700:"#8a541a",800:"#71431a",900:"#5d3818" },
        earth: { 50:"#f5f0eb",100:"#e8ddd3",200:"#d4bea9",300:"#bc9878",400:"#a6774f",500:"#8d5f36",600:"#734c2b",700:"#5d3c23",800:"#4d3020",900:"#40271b" },
        mist: { 50:"#f0f4f0",100:"#dde7dd",200:"#bed0be",300:"#94b094",400:"#6b8f6b",500:"#4d724d",600:"#3b5a3b",700:"#2f482f",800:"#263a26",900:"#1e2e1e" },
        dust: "#f7f2ec",
        charcoal: "#1c1a17",
      },
      fontFamily: {
        display: ["'Playfair Display'", "Georgia", "serif"],
        body: ["'DM Sans'", "system-ui", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      keyframes: {
        fadeUp: { "0%": { opacity:"0", transform:"translateY(20px)" }, "100%": { opacity:"1", transform:"translateY(0)" } },
        fadeIn: { "0%": { opacity:"0" }, "100%": { opacity:"1" } },
        shimmer: { "0%": { backgroundPosition:"-200% 0" }, "100%": { backgroundPosition:"200% 0" } },
      },
      animation: {
        "fade-up": "fadeUp 0.5s ease forwards",
        "fade-in": "fadeIn 0.4s ease forwards",
        shimmer: "shimmer 1.8s infinite",
      },
    },
  },
  plugins: [],
};
export default config;
