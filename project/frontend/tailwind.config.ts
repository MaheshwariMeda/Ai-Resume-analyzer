import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#12131A",
        canvas: "#F6F7FB",
        surface: "#FFFFFF",
        line: "#E4E6EF",
        muted: "#6B6E85",
        primary: {
          DEFAULT: "#5B5FEF",
          dark: "#4347C4",
          light: "#EEEEFE",
        },
        signal: {
          good: "#0FA968",
          goodBg: "#E7F8F0",
          warn: "#D97706",
          warnBg: "#FDF3E3",
          bad: "#DC4545",
          badBg: "#FCEAEA",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        card: "0 1px 2px rgba(18,19,26,0.04), 0 8px 24px -12px rgba(18,19,26,0.08)",
        pop: "0 4px 12px rgba(91,95,239,0.25)",
      },
      keyframes: {
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        scan: "scan 2.2s ease-in-out infinite",
        fadeUp: "fadeUp 0.4s ease-out both",
      },
    },
  },
  plugins: [],
};
export default config;
