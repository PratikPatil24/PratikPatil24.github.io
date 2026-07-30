import type { Metric } from "@/content/schema";

/**
 * The shared Open Graph card layout.
 *
 * Used by both `app/opengraph-image.tsx` (the home page) and
 * `app/work/[slug]/opengraph-image.tsx` (each case study), so a link to any
 * page on this site renders the same way — and there is only one place to
 * change the design.
 *
 * `next/og` renders with Satori, which supports a deliberate subset of CSS:
 *   · flexbox only — no grid, no float
 *   · every element with more than one child needs an explicit `display: flex`
 *   · no external stylesheets, so all styling is inline
 * The code below looks verbose for those reasons, not by preference.
 */

export const OG_SIZE = { width: 1200, height: 630 } as const;

const INK = "#0A0A0C";
const PAPER = "#F2EFE9";
const ACCENT = "#FF4D1C";
const MUTED = "#8A8A98";
const GRID = "#17171C";

export function OgCard({
  eyebrow,
  headline,
  metrics,
  footer,
}: {
  /** Small uppercase line at the top — role, or org and period. */
  eyebrow: string;
  /** The big claim or the case study title. */
  headline: string;
  /** Up to three numbers along the bottom. */
  metrics: readonly Metric[];
  /** Bottom-right signature, normally the person's name. */
  footer: string;
}) {
  // Long case-study titles need to step down or they overflow the card.
  const headlineSize = headline.length > 58 ? 54 : headline.length > 38 ? 64 : 76;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: INK,
        color: PAPER,
        padding: 72,
        fontFamily: "sans-serif",
        // The same schematic grid the site is drawn on.
        backgroundImage: `linear-gradient(to right, ${GRID} 1px, transparent 1px), linear-gradient(to bottom, ${GRID} 1px, transparent 1px)`,
        backgroundSize: "64px 64px",
      }}
    >
      <div
        style={{
          display: "flex",
          fontSize: 20,
          letterSpacing: 3,
          color: MUTED,
          textTransform: "uppercase",
        }}
      >
        {eyebrow}
      </div>

      <div style={{ display: "flex", flexDirection: "column" }}>
        <div
          style={{
            display: "flex",
            width: 64,
            height: 5,
            background: ACCENT,
            marginBottom: 32,
          }}
        />
        <div
          style={{
            display: "flex",
            fontSize: headlineSize,
            fontWeight: 700,
            letterSpacing: -3,
            lineHeight: 1.05,
            maxWidth: 980,
          }}
        >
          {headline}
        </div>
      </div>

      <div
        style={{
          display: "flex",
          alignItems: "flex-end",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", gap: 56 }}>
          {metrics.slice(0, 3).map((metric) => (
            <div
              key={metric.label}
              style={{ display: "flex", flexDirection: "column", gap: 8 }}
            >
              <span
                style={{
                  display: "flex",
                  fontSize: 15,
                  letterSpacing: 2,
                  color: MUTED,
                  textTransform: "uppercase",
                }}
              >
                {metric.label}
              </span>
              <span style={{ display: "flex", fontSize: 42, fontWeight: 700 }}>
                {metric.value}
                {metric.unit ? (
                  <span style={{ fontSize: 20, color: MUTED, marginLeft: 6 }}>
                    {metric.unit}
                  </span>
                ) : null}
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: "flex", fontSize: 26, fontWeight: 600, color: ACCENT }}>
          {footer}
        </div>
      </div>
    </div>
  );
}
