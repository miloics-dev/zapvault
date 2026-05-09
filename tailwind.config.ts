import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        br: {
          black: "#05070A",
          graphite: "#0B1118",
          navy: "#07111F",
          cyan: "#00D4FF",
          blue: "#008CFF",
          silver: "#C7D0D9",
          white: "#F2F7FA",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "Orbitron", "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"],
      },
      boxShadow: {
        cyan: "0 0 28px rgba(0, 212, 255, 0.18)",
        panel: "0 18px 60px rgba(0, 0, 0, 0.36)",
      },
      backgroundImage: {
        "cyan-line": "linear-gradient(90deg, rgba(0, 212, 255, 0), rgba(0, 212, 255, 0.72), rgba(0, 212, 255, 0))",
      },
    },
  },
  plugins: [],
} satisfies Config;
