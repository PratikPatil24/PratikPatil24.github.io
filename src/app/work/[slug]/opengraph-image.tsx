import { ImageResponse } from "next/og";
import { site } from "@/content/site.config";
import { getCaseStudies, getCaseStudy } from "@/lib/content";
import { OG_SIZE, OgCard } from "@/lib/og-card";

/**
 * A per-case-study OG card, so sharing a link to one piece of work previews
 * *that* work — its title and its numbers — rather than the generic site card.
 *
 * `generateStaticParams` is needed here as well as on `page.tsx`: under static
 * export each image is its own route and has to know which slugs exist.
 */
export const size = OG_SIZE;
export const contentType = "image/png";
export const dynamic = "force-static";

export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export default async function CaseStudyOgImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  // The route only exists for known slugs, but the type is nullable, so fall
  // back to the site-level card rather than throwing during the build.
  if (!study) {
    return new ImageResponse(
      <OgCard
        eyebrow={site.role}
        headline={site.hero.lines.map((line) => line.text).join(" ")}
        metrics={site.headlineMetrics}
        footer={site.name}
      />,
      size,
    );
  }

  return new ImageResponse(
    <OgCard
      eyebrow={`${study.org} · ${study.period}`}
      headline={study.title}
      metrics={study.metrics}
      footer={site.name}
    />,
    size,
  );
}
