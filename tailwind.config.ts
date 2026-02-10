import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        paper: {
          bg: "#FAF8F5",
          fg: "#1A1A1A",
          muted: "#8C8578",
          accent: "#C4A35A",
          border: "#E8E4DE",
          surface: "#F2EFE9",
        },
        night: {
          bg: "#0A0E1A",
          fg: "#F0ECE2",
          muted: "#8B8475",
          accent: "#C4A35A",
          border: "#1E2436",
          surface: "#111628",
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', "Georgia", "serif"],
        sans: ['"Inter"', "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["clamp(2.5rem, 6vw, 5rem)", { lineHeight: "1.05", letterSpacing: "-0.02em" }],
        "display-sm": ["clamp(1.5rem, 3vw, 2.5rem)", { lineHeight: "1.15", letterSpacing: "-0.01em" }],
      },
      animation: {
        "ticker-fade": "tickerFade 0.6s ease-in-out",
        "drift": "drift 20s ease-in-out infinite",
      },
      keyframes: {
        tickerFade: {
          "0%": { opacity: "0", transform: "translateY(8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        drift: {
          "0%, 100%": { transform: "translateX(0)" },
          "50%": { transform: "translateX(4px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
