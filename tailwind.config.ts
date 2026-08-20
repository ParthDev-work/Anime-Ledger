import type { Config } from "tailwindcss";

/**
 * Design tokens extracted by hand from Anime_design/Anime Location Scout.dc.html.
 * This file is the single source of truth — no color / font / spacing value in the
 * app should be invented outside of what is defined here.
 */
const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
    "./lib/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Paper cream page background (body background)
        paper: "#efe7d6",
        // Warm secondary paper tones
        "paper-2": "#e9e0cd", // notes textarea background
        // Ink / primary text
        ink: "#1c1815",
        // Vermillion accent (links, hanko stamps, active states)
        vermillion: {
          DEFAULT: "#c33a2b",
          hover: "#9e2c20",
        },
        // Muted label text
        stone: "#6c6156",
        // Body copy on paper (slightly warmer than ink)
        umber: "#43392f",
        // Placeholder / faint text
        clay: "#8a7f70",
        // Nautical blue — match figures, station names, secondary data
        indigo: "#24415c",
        // Image-slot / empty media fill
        "slot-bg": "#e2d9c6",
        "slot-fg": "#a89c86",
        // Map / blueprint surface
        map: "#e6ddca",
      },
      fontFamily: {
        // Headings, place names, buttons
        mincho: ["var(--font-mincho)", "'Shippori Mincho'", "serif"],
        // Body copy
        gothic: ["var(--font-gothic)", "'Zen Kaku Gothic New'", "system-ui", "sans-serif"],
        // Mono labels, coordinates, metadata
        mono: ["var(--font-mono)", "'DM Mono'", "ui-monospace", "monospace"],
      },
      borderColor: {
        // Hairline dividers used across the layout at varying opacities
        "ink/16": "rgba(28,24,21,.16)",
        "ink/18": "rgba(28,24,21,.18)",
        "ink/20": "rgba(28,24,21,.2)",
        "ink/22": "rgba(28,24,21,.22)",
        "ink/35": "rgba(28,24,21,.35)",
      },
      maxWidth: {
        shell: "1280px", // site max content width
        slip: "820px", // narrow submission-slip column
      },
      letterSpacing: {
        label: "2px",
        wide: "2.5px",
        cap: "1px",
      },
      boxShadow: {
        // Hard-edged offset shadow (no blur) — the archive/print aesthetic
        stamp: "3px 3px 0 #1c1815",
      },
      borderWidth: {
        3: "3px",
      },
      keyframes: {
        settle: {
          "0%": { opacity: "0", transform: "translateY(6px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        settle: "settle .4s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
