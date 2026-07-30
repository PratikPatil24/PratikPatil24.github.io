import { ImageResponse } from "next/og";
import { site } from "@/content/site.config";
import { OG_SIZE, OgCard } from "@/lib/og-card";

/**
 * The card people see when the home page is pasted into LinkedIn, Slack or
 * WhatsApp. Generated once during `next build`, so there is no runtime image
 * service to keep alive.
 *
 * Deliberately typographic — no photo. OG cards are usually rendered at
 * postage-stamp size, where a face communicates nothing that a name does not,
 * and three real numbers communicate a great deal.
 */
export const alt = `${site.name} — ${site.role}`;
export const size = OG_SIZE;
export const contentType = "image/png";

/** Required under `output: "export"` — renders the PNG once, at build time. */
export const dynamic = "force-static";

export default function OpengraphImage() {
  return new ImageResponse(
    <OgCard
      eyebrow={`${site.role} · ${site.location}`}
      headline={site.hero.lines.map((line) => line.text).join(" ")}
      metrics={site.headlineMetrics}
      footer={site.name}
    />,
    size,
  );
}
