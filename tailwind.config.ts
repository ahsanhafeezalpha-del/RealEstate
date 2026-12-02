import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        surface: "var(--surface)",
        "surface-elevated": "var(--surface-elevated)",
        muted: "var(--muted-foreground)",
        "muted-foreground": "var(--muted-foreground)",
        "muted-bg": "var(--muted)",
        gold: {
          DEFAULT: "#C9A96E",
          soft: "#D8BE8A",
          deep: "#A98A52",
        },
        border: "var(--border)",
        navy: {
          DEFAULT: "#0A192F",
          950: "#061225",
          900: "#0A192F",
          800: "#0B1B36",
          700: "#112240",
          600: "#17325C",
        },
        accent: {
          DEFAULT: "#FF6B00",
          600: "#F26522",
          700: "#D95412",
        },
        hairline: "rgba(255, 255, 255, 0.15)",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        display: ["var(--font-serif)", "Georgia", "serif"],
        marker: ["var(--font-serif)", "Georgia", "serif"],
      },
      boxShadow: {
        luxe: "0 24px 60px -30px rgba(0,0,0,0.35)",
        "luxe-soft": "0 16px 40px -28px rgba(0,0,0,0.25)",
        glow: "0 0 0 1px rgba(255,107,0,0.35), 0 18px 45px -20px rgba(255,107,0,0.35)",
        card: "0 20px 45px -30px rgba(0,0,0,0.9)",
      },
      letterSpacing: {
        luxe: "0.18em",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "slide-in": {
          from: { transform: "translateX(100%)" },
          to: { transform: "translateX(0)" },
        },
        "modal-in": {
          from: { opacity: "0", transform: "translateY(12px) scale(0.98)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        "scroll-pulse": {
          "0%, 100%": { transform: "translateY(0)", opacity: "0.45" },
          "50%": { transform: "translateY(8px)", opacity: "1" },
        },
      },
      animation: {
        "fade-up": "fade-up 700ms cubic-bezier(0.22,1,0.36,1) both",
        "fade-in": "fade-in 500ms ease-out both",
        "slide-in": "slide-in 260ms cubic-bezier(0.22,1,0.36,1)",
        "modal-in": "modal-in 220ms cubic-bezier(0.22,1,0.36,1)",
        "scroll-pulse": "scroll-pulse 2.2s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
