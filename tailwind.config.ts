import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#081C2D",
          50: "#F5F7FA",
          100: "#E7EBF0",
          800: "#0E2A40",
          900: "#081C2D",
          950: "#04101C",
        },
        alabaster: "#F5F7FA",
        mist: "#F5F7FA",
        ink: "#081C2D",
        coolGray: "#9AA3A8",
        // Emerald Green palette applied site-wide.
        teal: {
          deep: "#081C2D",
          DEFAULT: "#1F7A63",
          bright: "#1F7A63",
          navy: "#081C2D",
        },
        // Emerald accent scale used by every copper-* utility.
        copper: {
          DEFAULT: "#1F7A63",
          50: "#EAF4F0",
          100: "#D2E8DF",
          200: "#A6D0BF",
          300: "#79B69F",
          400: "#4B9A7F",
          500: "#1F7A63",
          600: "#196450",
          700: "#144F3F",
          800: "#0F3D31",
          900: "#0B2E25",
        },
        amber: {
          DEFAULT: "#1F7A63",
          signal: "#1F7A63",
        },
        signal: "#15803D",
        signalDark: "#116936",
        wash: "#FCFAF7",
        line: "#E2E8F0",
      },
      fontFamily: {
        serif: ["Noto Sans", "Poppins", "sans-serif"],
        sans: ["Poppins", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        editorial: "0 1px 2px rgba(11,25,44,.04), 0 12px 40px -18px rgba(11,25,44,.16)",
        card: "0 1px 2px rgba(11,25,44,.03)",
        copper: "0 10px 30px -12px rgba(200,109,37,.55)",
      },
      backgroundImage: {
        "copper-gradient": "linear-gradient(120deg, #1F7A63 0%, #0F3D31 100%)",
        "navy-gradient": "linear-gradient(155deg, #081C2D 0%, #0E2A40 100%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(.85)", opacity: ".7" },
          "70%": { transform: "scale(1.6)", opacity: "0" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
      },
      animation: {
        "fade-up": "fade-up .7s cubic-bezier(.22,1,.36,1) both",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(.22,1,.36,1) infinite",
      },
    },
  },
  plugins: [],
};

export default config;
