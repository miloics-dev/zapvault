import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        br: {
          black: "#05070A",
          graphite: "#0B1118",
          vault: "#07110C",
          green: "#62EC4D",
          supportGreen: "#1B5E20",
          deepGreen: "#123D18",
          silver: "#AAB7AA",
          white: "#EAF7EA",
        },
      },
      fontFamily: {
        display: ["Space Grotesk", "Orbitron", "Inter", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
        mono: ["JetBrains Mono", "Consolas", "monospace"],
      },
      boxShadow: {
        green: "0 0 28px rgba(98, 236, 77, 0.18)",
        panel: "0 18px 60px rgba(0, 0, 0, 0.36)",
      },
      backgroundImage: {
        "green-line": "linear-gradient(90deg, rgba(98, 236, 77, 0), rgba(98, 236, 77, 0.72), rgba(98, 236, 77, 0))",
      },
    },
  },
  plugins: [],
} satisfies Config;
