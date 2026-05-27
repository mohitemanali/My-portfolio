/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bgDark: "#05050a",
        surfaceDark: "#0b0b12",
        surfaceDark2: "#12121e",
        accentViolet: "#7c6aff",
        accentFuchsia: "#d946ef",
        accentCyan: "#06b6d4",
        accentGold: "#e8c97a",
        textLight: "#e8e6f0",
        textMuted: "#8e8ba2",
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        poppins: ["Poppins", "sans-serif"],
        syne: ["Syne", "sans-serif"],
        cormorant: ["Cormorant Garamond", "serif"],
        mono: ["DM Mono", "monospace"],
      },
      animation: {
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 20s linear infinite",
        "spin-reverse": "spin-reverse 15s linear infinite",
        "float-slow": "float 6s ease-in-out infinite",
        "float-medium": "float 4.5s ease-in-out infinite",
        "float-fast": "float 3s ease-in-out infinite",
        "glow-pulse": "glow-pulse 2s ease-in-out infinite",
      },
      keyframes: {
        "spin-reverse": {
          from: { transform: "rotate(360deg)" },
          to: { transform: "rotate(0deg)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        "glow-pulse": {
          "0%, 100%": { opacity: 1, filter: "brightness(100%)" },
          "50%": { opacity: 0.7, filter: "brightness(130%)" },
        },
      },
      boxShadow: {
        "neon-violet": "0 0 20px rgba(124, 106, 255, 0.3)",
        "neon-cyan": "0 0 20px rgba(6, 182, 212, 0.3)",
        "neon-fuchsia": "0 0 20px rgba(217, 70, 239, 0.3)",
        "neon-gold": "0 0 20px rgba(232, 201, 122, 0.3)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.37)",
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
}
