/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: "#064e3b",
        gold: "#10b981",
        cream: "#ffffff",
        "cream-dark": "#f9f9f9",
      },
      keyframes: {
        "float-slow": {
          "0%":   { transform: "translateY(0px) rotate(0deg)" },
          "50%":  { transform: "translateY(-8px) rotate(1deg)" },
          "100%": { transform: "translateY(4px) rotate(-1deg)" },
        },
        "glow-soft": {
          "0%":   { boxShadow: "0 0 0px rgba(16,185,129,0)" },
          "50%":  { boxShadow: "0 0 24px rgba(16,185,129,0.35)" },
          "100%": { boxShadow: "0 0 0px rgba(16,185,129,0)" },
        },
        shimmer: {
          "0%":   { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        "underline-grow": {
          "0%":   { scaleX: 0, transformOrigin: "left" },
          "100%": { scaleX: 1, transformOrigin: "left" },
        },
        "fade-in-up": {
          "0%":   { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "scale-in": {
          "0%":   { opacity: "0", transform: "scale(0.98)" },
          "100%": { opacity: "1", transform: "scale(1)" },
        },
        "slide-up": {
          "0%":   { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "bounce-subtle": {
          "0%, 100%": { transform: "translateY(0)" },
          "50%":      { transform: "translateY(-3px)" },
        },
      },
      animation: {
        "float-slow":     "float-slow 16s ease-in-out infinite alternate",
        "glow-soft":      "glow-soft 1.2s ease-out 1",
        "shimmer":        "shimmer 1.8s linear infinite",
        "fade-in-up":     "fade-in-up 0.32s cubic-bezier(0.22,1,0.36,1) both",
        "scale-in":       "scale-in 0.24s cubic-bezier(0.22,1,0.36,1) both",
        "slide-up":       "slide-up 0.24s cubic-bezier(0.22,1,0.36,1) both",
        "bounce-subtle":  "bounce-subtle 1s ease-in-out 3",
      },
      transitionTimingFunction: {
        premium: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      boxShadow: {
        "soft":    "0 4px 24px rgba(6,78,59,0.08)",
        "soft-lg": "0 8px 40px rgba(6,78,59,0.14)",
        "gold":    "0 8px 30px rgba(16,185,129,0.25)",
        "gold-lg": "0 16px 48px rgba(16,185,129,0.30)",
      },
    },
  },
  plugins: [],
};
