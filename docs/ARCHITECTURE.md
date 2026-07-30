# Architecture

Why the codebase is shaped the way it is. Read this before making structural
changes; most of the decisions below have a reason that is not obvious from the
file tree.

---

## The one rule

> **Content lives in `src/content/`. Components never hold copy.**

Every string a visitor reads comes from `site.json` or a markdown file in
`src/content/work/`. Components take props and render them.

This is what makes the template forkable. Someone who clones it can be looking
at their own site in twenty minutes without opening a single component, and
without a search-and-replace across forty files.

It also means the interesting question when adding a feature is always *"what
shape of content does this need?"* — which is the right question, and it is why
`schema.ts` exists.

---

## The data flow

```
site.json ───────┐
                 ├─► zod (build time) ─► typed objects ─► server components ─► HTML
work/*.md ───────┘                                             │
                                                               └─► out/  (static files)
```

There is no runtime data fetching anywhere. Everything resolves during
`next build`, which is why:

- there is no loading state to design,
- there is no error state to design,
- nothing can be slow for a visitor,
- and the whole site can be hosted on anything that serves files.

## Validation at the boundary

`src/content/schema.ts` defines zod schemas for the site config and for case
study frontmatter. `site.config.ts` is a five-line loader:

```ts
import raw from "./site.json";
export const site: SiteConfig = siteConfigSchema.parse(raw);
```

Content is JSON so that changing it needs no TypeScript. The cost of that is
losing compile-time checking and comments; `.parse()` buys back the checking —
a malformed email, a summary over its length budget, a date that is not
`YYYY-MM` — and `docs/CONTENT.md` carries what would have been comments.

Types disappear at runtime; schemas do not. The build failing with

```
· metrics.1.value: Too big: expected string to have <=12 characters
```

is the feature. Length limits are not arbitrary — they are the point at which
the design stops working, encoded where someone will actually hit them.

---

## Rendering

### Everything is a server component by default

Four files carry `"use client"`, and each one has a reason:

| File | Why |
| --- | --- |
| `layout/header.tsx` | scroll listener, mobile menu state, `usePathname` |
| `layout/theme-toggle.tsx` | reads and writes theme, needs a mount guard |
| `layout/local-time.tsx` | a clock is not a static value |
| `motion/reveal.tsx` | intersection-driven animation |

Everything else — every section, every panel, every metric — renders on the
server and ships as HTML.

### Markdown, not MDX

Case studies are prose: headings, paragraphs, tables, the occasional code
block. Nothing needs a React component embedded in it.

MDX would mean shipping a compiler, tracking a dependency against every Next.js
release, and accepting a class of build-time failures for a capability the
content does not use. `src/lib/markdown.ts` runs a plain
remark → rehype pipeline instead, once per file at build time:

```
remark-parse → remark-gfm → remark-rehype → rehype-slug → rehype-pretty-code → rehype-stringify
```

Syntax highlighting is Shiki, at build time, emitting both a light and a dark
theme. `globals.css` shows whichever matches the active mode. **Zero
highlighting JavaScript reaches the browser.**

If you genuinely need components inside content, swap `src/lib/markdown.ts` for
`@next/mdx`. Everything else goes through `renderMarkdown`, so nothing else has
to change.

### Static export

`next.config.ts` sets `output: "export"`. That single line is why this deploys
to GitHub Pages, Vercel, Netlify, Cloudflare Pages and S3 identically.

The constraints it imposes, and how they are handled:

| Constraint | Handling |
| --- | --- |
| No route handlers or server actions | Contact is a `mailto:` link, not a form |
| Dynamic routes need `generateStaticParams` | `work/[slug]` and its OG image both provide it |
| `sitemap.ts` / `robots.ts` must be static | Both export `dynamic = "force-static"` |
| No image optimiser | `images.unoptimized: true`; ship correctly-sized sources |
| OG images emit without a file extension | `scripts/fix-static-og.mjs` — see below |

---

## The design system

All of it is in `src/app/globals.css`. There is no `tailwind.config.js` —
Tailwind v4 is configured in CSS.

```css
@theme        { /* fonts, radii, easing → generate utilities */ }
:root, .dark  { /* colour, as HSL triples, one set per mode  */ }
@theme inline { /* bind those triples to Tailwind colour utilities */ }
```

Colours are declared as raw HSL triples (`14 100% 55%`) rather than complete
colours so the same token name resolves differently per mode, and so
`hsl(var(--c-accent) / 0.3)` works for opacity variants.

### Panel is the only container

There is no `Card`, `Box` and `Tile` all doing slightly different things.
Everything on the site — a metric, a case study, a skill group, the 404 — is a
`<Panel>`: a labelled rectangle with a hairline border.

That constraint is what makes the page read as one instrument rather than a
pile of unrelated components. Resist adding a second container primitive; add a
prop to `Panel` instead.

### Deliberate constraints

- **Radii are small** (`--radius-panel: 10px`). Large radii are the fastest way
  to look like every other template.
- **One accent, used only for emphasis.** Never for decoration, never for a
  gradient.
- **Monospace is structural.** Every label, unit, nav item and annotation.
- **One entrance animation.** `Reveal`, and nothing else. `prefers-reduced-motion`
  is honoured twice: in CSS, and in JS via `useReducedMotion` so nothing renders
  offset for a frame before the transition is cancelled.

---

## `scripts/fix-static-og.mjs`

The one piece of machinery that needs explaining.

Next's `opengraph-image.tsx` convention emits `out/opengraph-image` — no
extension — and references it as `/opengraph-image?<hash>`. On a Node host Next
sets the `Content-Type` header itself. On a static host the type is inferred
from the extension, so the file is served as `application/octet-stream`, and
LinkedIn, Slack, Facebook and X all reject that. The link preview silently
falls back to a blank card.

The `postbuild` script copies each generated image to a real `.png` path and
rewrites the references in the exported HTML. Both URLs remain valid, so moving
to a Node host later breaks nothing.

It is worth knowing about because it is invisible when it works and impossible
to debug when it is missing.

---

## Accessibility

Not a checklist item; a set of things the components do by default.

- Skip link, focus-visible rings on a 2px accent outline, semantic landmarks.
- Case study cards use one link with `after:absolute inset-0` to expand the hit
  area to the whole panel — one accessible link, one large target, no nested
  interactive elements.
- Brand marks are inline SVG with `aria-hidden`; the accessible name lives on
  the anchor.
- `prefers-reduced-motion` removes all animation.
- Colour is never the only signal: the availability dot is paired with text.

---

## What is deliberately absent

Worth stating, because their absence is a decision rather than an oversight.

- **No contact form.** On a static site it needs a third-party endpoint, which
  is a spam vector, a privacy question and something else to keep alive. A
  `mailto:` works everywhere and never breaks.
- **No analytics.** Add [Plausible](https://plausible.io) or
  [Umami](https://umami.is) in `layout.tsx` if you want it. Not shipping
  tracking by default is the right posture for a template.
- **No CMS.** The content is four files in the repository. Adding a CMS to a
  personal site means a second system to keep alive for something you edit
  four times a year.
- **No component library.** The `ui/` folder is six small files. Pulling in
  shadcn/ui would add forty files to customise instead of six to read.
- **No blog.** It would be a good addition — `src/lib/content.ts` is nearly
  generic enough to reuse — but a blog with two posts from two years ago is
  worse than no blog.
