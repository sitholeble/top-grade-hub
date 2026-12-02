import type { Config } from "tailwindcss";

export default {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#16382c",
        mist: "#eef7f2",
        leaf: "#1f6b4f",
        moss: "#4f7463",
        gold: "#c7a45a",
        cream: "#f7fbf8",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "ui-sans-serif", "sans-serif"],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(12px,-10px,0) scale(1.04)" },
        },
        "ledger-slide": {
          "0%": { backgroundPosition: "0 0" },
          "100%": { backgroundPosition: "40px 40px" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.8s ease-out both",
        "fade-up-delay": "fade-up 0.9s ease-out 0.15s both",
        "fade-up-late": "fade-up 1s ease-out 0.3s both",
        drift: "drift 16s ease-in-out infinite",
        "ledger-slide": "ledger-slide 28s linear infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
