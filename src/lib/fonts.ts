import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";

/**
 * Three typefaces, three jobs. Loaded through `next/font` so they are
 * self-hosted at build time: no request to Google, no layout shift, no
 * third-party cookie.
 *
 *  · Space Grotesk — headlines. A grotesque with enough character to not read
 *    as "default sans", which is most of the reason this site does not look
 *    like every other portfolio.
 *  · Inter — body copy. Boring on purpose; it is the most readable option at
 *    small sizes and should not compete with the display face.
 *  · JetBrains Mono — labels, units, metrics, nav. Carries a lot of the visual
 *    identity here, so it needs to be a good one.
 */

export const fontDisplay = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-space-grotesk",
  display: "swap",
});

export const fontSans = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const fontMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

/** Convenience: every font variable, ready to drop on `<html>`. */
export const fontVariables = [
  fontDisplay.variable,
  fontSans.variable,
  fontMono.variable,
].join(" ");
