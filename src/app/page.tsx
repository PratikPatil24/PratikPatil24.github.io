import { Approach } from "@/components/sections/approach";
import { Contact } from "@/components/sections/contact";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Stack } from "@/components/sections/stack";
import { Work } from "@/components/sections/work";
import { getArchivedCaseStudies, getFeaturedCaseStudies } from "@/lib/content";

/**
 * The home page is a single scroll in the order a stranger needs it:
 *
 *   who + proof  →  the work  →  how I think  →  history  →  tools  →  contact
 *
 * Everything is a server component and the case studies are read from disk at
 * build time, so the page ships as HTML with no data fetching at runtime.
 */
export default async function HomePage() {
  const [featured, archived] = await Promise.all([
    getFeaturedCaseStudies(),
    getArchivedCaseStudies(),
  ]);

  return (
    <>
      <Hero />
      <Work featured={featured} archived={archived} />
      <Approach />
      <Experience />
      <Stack />
      <Contact />
    </>
  );
}
