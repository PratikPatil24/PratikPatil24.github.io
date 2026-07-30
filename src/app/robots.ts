import type { MetadataRoute } from "next";
import { site } from "@/content/site.config";

export const dynamic = "force-static";

/**
 * Everything is public and indexable — that is the entire point of a
 * portfolio. AI crawlers included: being quotable by an assistant is now part
 * of being findable.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
