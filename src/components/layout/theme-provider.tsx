"use client";

import { ThemeProvider as NextThemes } from "next-themes";
import type { ReactNode } from "react";

/**
 * Thin wrapper so `layout.tsx` can stay a server component.
 *
 * `attribute="class"` puts `.dark` on <html>, which is what `globals.css`
 * keys the colour tokens off. `disableTransitionOnChange` stops every panel on
 * the page animating its border colour when you flip the switch.
 */
export function ThemeProvider({ children }: { children: ReactNode }) {
  return (
    <NextThemes
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      {children}
    </NextThemes>
  );
}
