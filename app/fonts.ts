import { Shippori_Mincho, Zen_Kaku_Gothic_New, DM_Mono } from "next/font/google";

/**
 * Type families ported from the design export's Google Fonts import.
 * Exposed as CSS variables consumed by tailwind.config.ts fontFamily tokens.
 * Japanese families are not preloaded (large glyph sets); they swap in on load.
 */

export const mincho = Shippori_Mincho({
  weight: ["500", "600", "700", "800"],
  display: "swap",
  preload: false,
  variable: "--font-mincho",
});

export const gothic = Zen_Kaku_Gothic_New({
  weight: ["400", "500", "700"],
  display: "swap",
  preload: false,
  variable: "--font-gothic",
});

export const mono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mono",
});
