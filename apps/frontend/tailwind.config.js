/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        midnight: "#070809",
        carbon: "#101214",
        graphite: "#1a1d20",
        platinum: "#f4efe7",
        zincglass: "rgba(255,255,255,0.08)",
        zodiac: {
          mint: "#7cf5d4",
          amber: "#ffb84d",
          teal: "#4fbfc8",
          ink: "#0b0d0f",
        },
      },
      boxShadow: {
        luxe: "0 18px 56px rgba(0,0,0,0.34)",
        glow: "0 0 28px rgba(124,245,212,0.1)",
        "gold-glow": "0 0 34px rgba(255,184,77,0.08)",
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif",
        ],
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "slow-drift": {
          "0%, 100%": { transform: "translate3d(0, 0, 0)" },
          "50%": { transform: "translate3d(0, -6px, 0)" },
        },
        "marquee": {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 900ms cubic-bezier(0.16, 1, 0.3, 1) both",
        "slow-drift": "slow-drift 12s ease-in-out infinite",
        marquee: "marquee 42s linear infinite",
      },
    },
  },
  plugins: [],
};
