import type { MetadataRoute } from "next";
import { site } from "@/content/site.config";
import { getCaseStudies } from "@/lib/content";

/**
 * Emits `sitemap.xml` at build time.
 *
 * `dynamic = "force-static"` is required under static export — without it Next
 * treats the route as dynamic and refuses to build.
 */
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const studies = await getCaseStudies();
  const lastModified = new Date();

  return [
    {
      url: site.url,
      lastModified,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...studies.map((study) => ({
      url: `${site.url}/work/${study.slug}`,
      lastModified,
      changeFrequency: "yearly" as const,
      priority: study.featured ? 0.8 : 0.5,
    })),
  ];
}
