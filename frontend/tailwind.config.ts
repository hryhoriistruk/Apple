import type { Config } from "tailwindcss";

// Colors are CSS variables holding RGB channels so opacity modifiers work (bg-ink/60).
const c = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  darkMode: ["class", '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        porcelain: c("porcelain"), // page background
        paper: c("paper"),         // cards, inputs
        graphite: c("graphite"),   // primary text, dark surfaces
        ink: c("ink"),             // deepest black
        slate: c("slate"),         // secondary text
        hairline: c("hairline"),   // borders
        steel: { DEFAULT: c("steel"), soft: c("steel-soft"), glow: c("steel-glow") },
        sale: c("sale"),
        ok: c("ok"),
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
      },
      borderRadius: { sm: "4px", DEFAULT: "6px", md: "8px", lg: "10px" },
      fontSize: {
        "display-xl": ["clamp(2.75rem, 6vw, 5.25rem)", { lineHeight: "1.02", letterSpacing: "-0.03em" }],
        "display-lg": ["clamp(2.25rem, 4.2vw, 3.5rem)", { lineHeight: "1.06", letterSpacing: "-0.025em" }],
        "display-md": ["clamp(1.75rem, 3vw, 2.5rem)", { lineHeight: "1.12", letterSpacing: "-0.02em" }],
      },
      maxWidth: { shell: "1360px" },
      transitionTimingFunction: { crisp: "cubic-bezier(0.2, 0.7, 0.2, 1)" },
    },
  },
  plugins: [],
};
export default config;
