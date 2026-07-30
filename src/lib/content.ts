import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";
import {
  type CaseStudy,
  type CaseStudyFrontmatter,
  caseStudyFrontmatterSchema,
} from "@/content/schema";
import { renderMarkdown } from "./markdown";

/**
 * Reads the case studies in `src/content/work/*.md`.
 *
 * Every function here runs at build time only — the site is statically
 * exported, so there is no request path that touches the filesystem. That is
 * why plain `fs` is fine and no caching layer is needed beyond the module-level
 * memo below, which exists purely to avoid re-reading the same files once per
 * page during a build.
 *
 * Each file is frontmatter (validated against `caseStudyFrontmatterSchema`)
 * plus a markdown body, compiled to HTML by `renderMarkdown`.
 */

const WORK_DIR = path.join(process.cwd(), "src", "content", "work");
const EXTENSION = ".md";

/** Rough but honest: 220 words a minute, minimum one. */
function readingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).length;
  return Math.max(1, Math.round(words / 220));
}

/** A case study plus its body, already compiled to HTML. */
export type LoadedCaseStudy = CaseStudy & { html: string };

async function readCaseStudyFile(filename: string): Promise<LoadedCaseStudy> {
  const slug = filename.slice(0, -EXTENSION.length);
  const raw = await readFile(path.join(WORK_DIR, filename), "utf8");
  const { data, content } = matter(raw);

  const parsed = caseStudyFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    // Fail the build loudly and point at the exact file and field. A case
    // study that renders with a missing title is worse than one that refuses
    // to build.
    throw new Error(
      `Invalid frontmatter in src/content/work/${filename}:\n${parsed.error.issues
        .map((issue) => `  · ${issue.path.join(".") || "(root)"}: ${issue.message}`)
        .join("\n")}`,
    );
  }

  return {
    ...(parsed.data satisfies CaseStudyFrontmatter),
    slug,
    readingMinutes: readingMinutes(content),
    html: await renderMarkdown(content),
  };
}

let cache: LoadedCaseStudy[] | null = null;

async function loadAll(): Promise<LoadedCaseStudy[]> {
  if (!cache) {
    const files = (await readdir(WORK_DIR)).filter((file) => file.endsWith(EXTENSION));
    const studies = await Promise.all(files.map(readCaseStudyFile));
    cache = studies.sort((a, b) => a.order - b.order);
  }
  return cache;
}

/** Every case study, sorted by the `order` field in its frontmatter. */
export async function getCaseStudies(): Promise<CaseStudy[]> {
  // Strip the compiled body: listings never need it, and leaving it out keeps
  // the serialised payload of the home page small.
  return (await loadAll()).map(({ html: _html, ...meta }) => meta);
}

/** The ones that get a full card on the home page. */
export async function getFeaturedCaseStudies(): Promise<CaseStudy[]> {
  return (await getCaseStudies()).filter((s) => s.featured);
}

/** Everything else — rendered as a compact list. */
export async function getArchivedCaseStudies(): Promise<CaseStudy[]> {
  return (await getCaseStudies()).filter((s) => !s.featured);
}

/** One case study with its compiled HTML, or `null` if the slug is unknown. */
export async function getCaseStudy(slug: string): Promise<LoadedCaseStudy | null> {
  const all = await loadAll();
  return all.find((study) => study.slug === slug) ?? null;
}

/**
 * The previous and next study in display order, for the footer of a case study
 * page. Wraps around, so there is always somewhere to go.
 */
export async function getCaseStudyNeighbours(slug: string): Promise<{
  previous: CaseStudy | null;
  next: CaseStudy | null;
}> {
  const all = await getCaseStudies();
  const index = all.findIndex((s) => s.slug === slug);
  if (index === -1) return { previous: null, next: null };
  return {
    previous: all[(index - 1 + all.length) % all.length] ?? null,
    next: all[(index + 1) % all.length] ?? null,
  };
}
