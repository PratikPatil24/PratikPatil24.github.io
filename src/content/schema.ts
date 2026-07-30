import { z } from "zod";

/**
 * The shape of every piece of content on this site.
 *
 * Why a schema and not just TypeScript types? Because types vanish at runtime.
 * These schemas run during the build, so a typo in `site.json` or a case
 * study's frontmatter fails the build with a precise message ("metrics.1.value
 * is required") instead of rendering an empty panel that nobody notices for
 * three months.
 *
 * If you forked this: you never edit this file. You edit `site.json`, and
 * this file tells you when you got it wrong.
 */

const isoMonth = z.string().regex(/^\d{4}-\d{2}$/, "Use YYYY-MM, e.g. 2025-04");

const url = z.url("Must be a full URL including https://");

/* -------------------------------------------------------------------------
   Small building blocks
   ------------------------------------------------------------------------- */

/**
 * A single number worth putting on a wall.
 *
 * `value` is the number; `unit` is what it counts. Keeping them separate lets
 * the UI typeset them differently — big value, small unit — which is what
 * makes the panels read like instruments instead of bullet points.
 */
export const metricSchema = z.object({
  /** Short label, rendered uppercase. Keep it under ~24 characters. */
  label: z.string().min(1).max(28),
  /** The headline figure, e.g. "95M" or "0.5s". */
  value: z.string().min(1).max(12),
  /** Optional unit or qualifier rendered small beside the value. */
  unit: z.string().max(16).optional(),
  /** One line of context. Optional — omit rather than pad it. */
  note: z.string().max(90).optional(),
  /**
   * For before/after figures. When present the panel draws a comparison bar.
   * `from` is the old value, `to` the new one, both as display strings.
   */
  delta: z.object({ from: z.string().max(12), to: z.string().max(12) }).optional(),
  /**
   * Inverts this panel to the accent colour. Use it on exactly one metric —
   * the eye needs a single place to land, and two highlights is none.
   */
  accent: z.boolean().default(false),
});
export type Metric = z.infer<typeof metricSchema>;

export const linkSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  /** Renders an outbound arrow and sets rel/target. */
  external: z.boolean().default(false),
});
export type Link = z.infer<typeof linkSchema>;

export const socialSchema = z.object({
  label: z.string().min(1),
  href: z.string().min(1),
  /** Key from src/components/ui/icon.tsx — add new ones there. */
  icon: z.enum(["github", "linkedin", "mail", "x", "resume"]),
});
export type Social = z.infer<typeof socialSchema>;

/* -------------------------------------------------------------------------
   Experience
   ------------------------------------------------------------------------- */

export const roleSchema = z.object({
  title: z.string().min(1),
  start: isoMonth,
  /** Omit for the role you're in now. */
  end: isoMonth.nullable().default(null),
});

export const experienceSchema = z.object({
  company: z.string().min(1),
  href: url.optional(),
  location: z.string().min(1),
  /**
   * One company can hold several titles. List them newest first; the UI shows
   * the latest as the heading and the rest as a promotion trail.
   */
  roles: z.array(roleSchema).min(1),
  /** Two sentences at most. What the job actually was. */
  summary: z.string().min(1).max(320),
  /** Achievements, strongest first. Lead with a number wherever one exists. */
  highlights: z.array(z.string().min(1)).min(1).max(8),
  stack: z.array(z.string().min(1)).min(1),
  /**
   * `focus` decides emphasis. "primary" roles get full treatment; "earlier"
   * roles collapse into a compact list so the narrative stays pointed at what
   * you do now rather than what you used to do.
   */
  focus: z.enum(["primary", "earlier"]).default("primary"),
});
export type Experience = z.infer<typeof experienceSchema>;

/* -------------------------------------------------------------------------
   Skills
   ------------------------------------------------------------------------- */

export const skillGroupSchema = z.object({
  label: z.string().min(1),
  items: z.array(z.string().min(1)).min(1),
  /** Pulls the group to the top and tints it. Use on at most three groups. */
  emphasis: z.boolean().default(false),
});
export type SkillGroup = z.infer<typeof skillGroupSchema>;

/* -------------------------------------------------------------------------
   Case studies — frontmatter for files in src/content/work/*.md
   ------------------------------------------------------------------------- */

export const caseStudyFrontmatterSchema = z.object({
  title: z.string().min(1).max(90),
  /** Sentence that earns the click. Shown on the card and in search results. */
  summary: z.string().min(1).max(200),
  /** Where the work happened. */
  org: z.string().min(1),
  /** Year or range, free text: "2025 — now". */
  period: z.string().min(1),
  /** Display order on the home page. Lower is higher. */
  order: z.number().int(),
  /** Featured studies get a full card; others appear in a compact list. */
  featured: z.boolean().default(true),
  /** Up to four. These are the numbers on the card. */
  metrics: z.array(metricSchema).max(4).default([]),
  tags: z.array(z.string().min(1)).min(1).max(8),
  /** Optional live link. Most production work has none — that's fine. */
  href: url.optional(),
  /** Overrides the auto-generated description in <head>. */
  seoDescription: z.string().max(200).optional(),
});
export type CaseStudyFrontmatter = z.infer<typeof caseStudyFrontmatterSchema>;

export type CaseStudy = CaseStudyFrontmatter & {
  slug: string;
  /** Rough reading time in minutes, computed at build. */
  readingMinutes: number;
};

/* -------------------------------------------------------------------------
   Site configuration
   ------------------------------------------------------------------------- */

export const siteConfigSchema = z.object({
  /* --- Who --- */
  name: z.string().min(1),
  /** Job title. One line, no pipes, no emoji. */
  role: z.string().min(1).max(80),
  location: z.string().min(1),
  /** IANA timezone, used by the live clock in the status bar. */
  timezone: z.string().min(1),
  email: z.email(),
  avatar: z.string().min(1),

  /* --- Deployment --- */
  /** Canonical origin, no trailing slash. Drives OG tags and the sitemap. */
  url: url,

  /* --- The pitch --- */
  hero: z.object({
    /**
     * The claim. Written as `lines` so the break points are a design decision
     * rather than whatever the viewport happens to do.
     * A segment marked `accent` is set in the accent colour.
     */
    lines: z.array(
      z.object({ text: z.string().min(1), accent: z.boolean().default(false) }),
    ),
    /** Two sentences. What you do, at what scale, for whom. */
    blurb: z.string().min(1).max(400),
    ctas: z.array(linkSchema).min(1).max(2),
  }),

  /** Status bar + hero pill. Set `available: false` and it goes quiet. */
  availability: z.object({
    available: z.boolean(),
    label: z.string().min(1),
    /** What you're working on right now. Update it when it changes. */
    current: z.string().min(1),
  }),

  /** The four to six numbers that go in the hero bento. */
  headlineMetrics: z.array(metricSchema).min(3).max(6),

  /** Short, opinionated statements about how you work. Three or four. */
  principles: z
    .array(
      z.object({
        title: z.string().min(1).max(48),
        body: z.string().min(1).max(280),
      }),
    )
    .min(2)
    .max(4),

  experience: z.array(experienceSchema).min(1),
  skills: z.array(skillGroupSchema).min(1),

  education: z
    .array(
      z.object({
        school: z.string().min(1),
        credential: z.string().min(1),
        period: z.string().min(1),
        note: z.string().optional(),
      }),
    )
    .default([]),

  awards: z
    .array(
      z.object({
        title: z.string().min(1),
        issuer: z.string().min(1),
        year: z.string().min(1),
        note: z.string().optional(),
      }),
    )
    .default([]),

  socials: z.array(socialSchema).min(1),
  nav: z.array(linkSchema).min(1),

  seo: z.object({
    /** Falls back to `${name} — ${role}` if omitted. */
    title: z.string().optional(),
    description: z.string().min(1).max(200),
    keywords: z.array(z.string()).default([]),
  }),
});
export type SiteConfig = z.infer<typeof siteConfigSchema>;
