import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0b1121",
        slateDeep: "#0f172a",
        cyan: {
          DEFAULT: "#06b6d4",
          glow: "#22d3ee",
        },
        lime: {
          DEFAULT: "#84cc16",
          glow: "#a3e635",
        },
      },
      boxShadow: {
        glow: "0 0 35px rgba(6, 182, 212, 0.35)",
        lime: "0 0 35px rgba(132, 204, 22, 0.28)",
      },
      backgroundImage: {
        "radial-ink": "radial-gradient(1200px 600px at 10% -10%, rgba(6,182,212,0.22), transparent 60%), radial-gradient(1200px 600px at 90% -20%, rgba(132,204,22,0.18), transparent 55%)",
        "grid-lines": "linear-gradient(rgba(148,163,184,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,0.1) 1px, transparent 1px)",
      },
      fontFamily: {
        display: ["var(--font-display)", "system-ui", "sans-serif"],
        body: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "SFMono-Regular"],
      },
    },
  },
  plugins: [],
};

export default config;
