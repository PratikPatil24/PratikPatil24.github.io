# Making it yours

Roughly an hour if you already know what you want to say. The writing takes
longer than the code — that is by design.

---

## 1. The one file that matters

Open **`src/content/site.json`**. Everything the site says about a person lives
there, as plain JSON. No component holds copy, so there is nothing to hunt for —
and you do not need to know TypeScript to change a word.

Every field is listed in **[CONTENT.md](./CONTENT.md)**.

It is validated against `src/content/schema.ts` when you build. If you get
something wrong, the build stops and names the field:

```
Invalid frontmatter in src/content/work/onchain-insurance.md:
  · metrics.1.value: Too big: expected string to have <=12 characters
```

That is intentional. A portfolio that silently renders an empty panel is worse
than one that refuses to build.

### Identity

```json
{
  "name": "Your Name",
  "role": "What you actually are",
  "location": "City, Country",
  "timezone": "Asia/Kolkata",
  "email": "you@example.com",
  "avatar": "/you.png",
  "url": "https://you.github.io"
}
```

`role` is one line — no pipes, no emoji. `timezone` is an IANA name and drives
the live clock. `avatar` is a path inside `public/`.

`url` matters more than it looks: it is what makes Open Graph tags, canonical
links and the sitemap resolve. Get it wrong and shared links break.

### The claim

```json
"hero": {
  "lines": [
    { "text": "I build AI platforms", "accent": false },
    { "text": "that hold under load.", "accent": true }
  ],
  "blurb": "Two sentences. What you do, at what scale, for whom.",
  "ctas": [{ "label": "See the work", "href": "#work", "external": false }]
}
```

`lines` is an array because **where the headline breaks is a design decision**,
not something to leave to the viewport. Keep it to two or three lines and put
the accent on the half that carries the meaning.

Write the blurb last. It should contain at least one number and the name of
somewhere real.

### Metrics — the part that makes this template work

```json
"headlineMetrics": [
  { "label": "Documents indexed", "value": "95M", "accent": true, "note": "…" },
  {
    "label": "Retrieval latency",
    "value": "0.5s",
    "unit": "p95",
    "delta": { "from": "10s", "to": "0.5s" }
  }
]
```

`delta` renders a before/after comparison bar. `accent` inverts the tile to the
accent colour — set it on exactly one metric.

Between three and six. Rules that keep it honest:

- **Every number must be defensible in an interview.** If you cannot explain
  how it was measured, cut it. This is the whole reason the design gives them
  so much space.
- `value` is the figure, `unit` is what it counts. They are separate fields so
  the UI can typeset them differently — that is what makes them read as
  instrument readouts.
- `delta` is for before/after. Use it for the single best improvement you have.
- `note` is one line of context. Omit it rather than padding it.

**No numbers yet?** The design still works with softer facts — `"6 yrs"`,
`"4 products"`, `"200k+ users"` — but this is the wrong template for someone
with nothing measurable to show. Prefer honest small numbers to invented big
ones; the interview happens either way.

### Principles

Two to four short, opinionated statements in `principles`. This is the only
section of a portfolio that cannot be faked by someone with a similar CV.

The test: **could this sentence appear on any other engineer's site?** If yes,
rewrite it until it could not.

### Experience

```json
{
  "company": "HighLevel",
  "href": "https://…",
  "location": "Remote — Texas, USA",
  "focus": "primary",
  "roles": [
    { "title": "Lead Engineer", "start": "2026-06", "end": null },
    { "title": "SDE 3", "start": "2025-04", "end": "2026-06" }
  ],
  "summary": "Two sentences at most.",
  "highlights": ["Strongest first. Lead with a number."],
  "stack": ["TypeScript", "OpenSearch"]
}
```

List `roles` newest first — promotions render as a trail under the current
title. `end: null` means current.

`focus: "earlier"` is the important one. It collapses a role into a compact row
at the bottom of the section. Use it for anything that is true but no longer
the story you are telling — six years of history should not bury the last two.

Dates are `YYYY-MM`. `end: null` means current.

### Skills

Grouped by **the kind of work**, not by "languages / frameworks / tools". Up to
three groups get `"emphasis": true`; they render first, tinted, as panels.

The ordering is the message. An AI engineer who writes TypeScript should not
lead with a languages list.

### Availability

```json
"availability": {
  "available": true,
  "label": "Open to Lead / Staff AI engineering roles",
  "current": "What you are working on this week"
}
```

Drives the hero pill and the status bar. Set `available: false` and both go
quiet without breaking the layout. **Update `current` when it changes** — a
"now" line that is six months stale is worse than none.

---

## 2. Case studies

One markdown file per study in `src/content/work/`. The filename is the URL:
`ai-knowledge-base.md` → `/work/ai-knowledge-base`.

```markdown
---
title: "Something specific, not 'Project One'"
summary: "The sentence that earns the click."
org: "Where it happened"
period: "2025 — now"
order: 1              # display order; lower is higher
featured: true        # false → compact row under "Earlier"
tags: [Retrieval, OpenSearch]
metrics:
  - label: "Documents indexed"
    value: "95M"
---

## The problem
…
```

Write in six beats: **problem → constraints → what I built → the hard part →
where it landed → what I'd do differently**. 600–900 words. The last section is
the one that separates a senior engineer from a gallery of screenshots, and
almost nobody writes it.

Supported: GitHub-flavoured markdown, tables, and fenced code blocks with
Shiki highlighting in both themes. Highlighting happens at build time, so it
costs nothing at runtime.

To delete the examples: remove the four `.md` files and add your own. Nothing
else references them by name.

---

## 3. Colour

All of it is in `src/app/globals.css`, as HSL triples so light and dark can
share token names:

```css
:root { --c-accent: 14 100% 55%; }   /* light */
.dark { --c-accent: 14 100% 58%; }   /* dark  */
```

Change `--c-accent` in both and the entire site follows — buttons, corner
ticks, list markers, the accent panel, link underlines, the OG card.

Some accents that hold up against the ink background:

| | Light | Dark |
| --- | --- | --- |
| Vermilion (default) | `14 100% 55%` | `14 100% 58%` |
| Acid lime | `74 85% 45%` | `74 90% 58%` |
| Electric blue | `220 95% 55%` | `220 100% 65%` |
| Signal yellow | `45 100% 47%` | `45 100% 58%` |

Avoid violet. Every AI product on the internet is violet right now, and looking
like the default is the one thing this design is trying to avoid.

The OG card has its own copy of the palette in `src/lib/og-card.tsx` — Satori
cannot read CSS variables, so change it there too.

---

## 4. Typography

`src/lib/fonts.ts`. Three faces, three jobs:

- **Space Grotesk** — headlines. Swap it for another grotesque with character
  (Bricolage Grotesque, Archivo, Instrument Sans). Do not swap it for Inter;
  that is what makes a site look like a default.
- **Inter** — body. Boring on purpose.
- **JetBrains Mono** — labels, units, nav. Carries a lot of the identity here,
  so pick a good one if you change it (Berkeley Mono, Geist Mono, IBM Plex Mono).

Any [Google Font](https://fonts.google.com) works; `next/font` self-hosts it at
build time, so there is no external request and no layout shift.

---

## 5. Sections

`src/app/page.tsx` composes them. Reorder or delete freely:

```tsx
<Hero />
<Work featured={featured} archived={archived} />
<Approach />
<Experience />
<Stack />
<Contact />
```

Section numbers (`01`, `02`, …) are passed as props in each section component,
so renumber if you drop one. Keep the `nav` array in `site.json` in sync — the
header links to section `id`s.

To add a section: copy `src/components/sections/approach.tsx`, it is the
simplest one and shows the whole pattern.

---

## 6. Things worth doing before you publish

- [ ] Replace `public/pratik.png`, and delete the file.
- [ ] Add a favicon — drop `icon.png` (or `.ico`) into `src/app/`.
- [ ] Add your CV: put `resume.pdf` in `public/`, then add a
      `{ label: "Résumé", href: "/resume.pdf", icon: "resume" }` entry to
      `socials`.
- [ ] Check the OG card at `/opengraph-image.png` after a build.
- [ ] Run `npm run check` — it is what CI runs.
- [ ] Open it on a phone. The status bar hides below `lg`; everything else
      should still read.
- [ ] Read it logged-out and time yourself. In 90 seconds, can a stranger say
      what you build, who for, whether you are available, and how to reach you?
