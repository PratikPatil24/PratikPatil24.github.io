<div align="center">

# Instrument

**A developer portfolio that reads like a systems console, not a landing page.**

Built for engineers whose best argument is a number.

[![Next.js](https://img.shields.io/badge/Next.js-16-000?logo=next.js&logoColor=white)](https://nextjs.org)
[![React](https://img.shields.io/badge/React-19-087ea4?logo=react&logoColor=white)](https://react.dev)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-0ea5e9?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-FF4D1C)](./LICENSE)

[**Live site**](https://pratikpatil24.github.io) · [Customising](./docs/CUSTOMIZING.md) · [Architecture](./docs/ARCHITECTURE.md) · [Deployment](./docs/DEPLOYMENT.md)

![Instrument portfolio — dark](./docs/preview-dark.png)

<sub>Light mode is designed, not inverted → [preview](./docs/preview-light.png)</sub>

</div>

---

## Why this exists

Most portfolio templates are a hero image, a grid of identical cards, and a
contact form. They look like every other portfolio because they are shaped like
every other portfolio.

This one is shaped around **evidence**. If you have shipped something with
numbers attached — throughput, latency, cost, scale — the design puts those
numbers where a face usually goes, and treats them as the argument.

The visual language is borrowed from instrument panels and technical
specifications rather than from marketing sites:

- **Hairline panels on a schematic grid.** Small radii, 1px rules, no
  gradients used as decoration.
- **Monospace carries the interface.** Labels, units, nav and metrics are all
  set in mono — it is the identity, not an accent.
- **A live status bar.** Availability, what you are working on, and your local
  time, pinned to the viewport like an editor status line.
- **One hot accent on ink.** Vermilion, used only for emphasis, never for
  decoration.
- **Metrics as first-class objects.** A before/after figure renders as an
  actual comparison bar, not an arrow in a sentence.

---

## Features

| | |
| --- | --- |
| **One file to edit** | All content lives in [`src/content/site.json`](./src/content/site.json) — plain JSON, no TypeScript required. No component holds copy. |
| **Validated content** | Zod schemas run at build time — a bad email or an over-long summary fails the build with the field named, instead of rendering an empty panel. |
| **Case studies in Markdown** | Long-form write-ups in `src/content/work/*.md`, compiled at build time with Shiki syntax highlighting. Zero client JavaScript for content. |
| **Per-page OG images** | Generated at build time from your own content. Sharing a case study previews *that* case study's title and metrics. |
| **Static everywhere** | Builds to a folder of files. GitHub Pages, Vercel, Netlify, Cloudflare, S3 — no server, no runtime cost. |
| **Light and dark** | Both designed, not one inverted. Follows the system by default. |
| **Accessible by default** | Skip link, focus rings, semantic landmarks, `prefers-reduced-motion` honoured in CSS *and* JS. |
| **Fast** | No client-side data fetching, no icon font, no analytics by default. Fonts self-hosted via `next/font`. |
| **Strict TypeScript** | `strict`, `noUncheckedIndexedAccess`, `noUnusedLocals`. Lint and format via Biome — one tool, one config. |

---

## Quick start

```bash
git clone https://github.com/PratikPatil24/PratikPatil24.github.io.git my-portfolio
cd my-portfolio
npm install
npm run dev
```

Open <http://localhost:3000>.

Then, in order:

1. **[`src/content/site.json`](./src/content/site.json)** — your name, role,
   metrics, experience, stack, links. This is 90% of the work, and it is plain
   JSON: no TypeScript, no components, no build knowledge required.
2. **`src/content/work/*.md`** — replace the four case studies with your own.
3. **`public/`** — swap `pratik.png` for your avatar.
4. **`src/app/globals.css`** — change `--c-accent` if vermilion is not you.

Every field is documented in **[docs/CONTENT.md](./docs/CONTENT.md)**.

Full walkthrough: **[docs/CUSTOMIZING.md](./docs/CUSTOMIZING.md)**.

---

## Commands

```bash
npm run dev        # dev server
npm run build      # production build → out/
npm run serve      # serve the built output locally
npm run typecheck  # tsc --noEmit
npm run lint       # biome check
npm run lint:fix   # biome check --write
npm run check      # typecheck + lint + build — what CI runs
```

---

## Project structure

```
src/
├── app/                     # routes — thin, they only compose sections
│   ├── layout.tsx           # fonts, theme, chrome, metadata, JSON-LD
│   ├── page.tsx             # the single-scroll home page
│   ├── opengraph-image.tsx  # social card, generated at build
│   ├── work/[slug]/         # one page + one OG image per case study
│   ├── sitemap.ts robots.ts
│   └── globals.css          # ← the entire design system
├── components/
│   ├── ui/                  # Panel, Action, Metric, Tag, Section, Icon
│   ├── layout/              # Header, Footer, StatusBar, theme
│   ├── sections/            # Hero, Work, Approach, Experience, Stack, Contact
│   └── motion/              # the one entrance animation
├── content/
│   ├── site.json            # ← YOUR CONTENT (plain JSON)
│   ├── site.config.ts       # loads + validates it; you never edit this
│   ├── schema.ts            # zod schemas; the build's guard rails
│   └── work/*.md            # case studies
└── lib/                     # content loading, markdown, fonts, helpers
```

More on why it is shaped this way: **[docs/ARCHITECTURE.md](./docs/ARCHITECTURE.md)**.

---

## Deploying

Push to `main` and the included GitHub Actions workflow builds and publishes to
GitHub Pages. Vercel, Netlify and Cloudflare Pages work with zero configuration
because the output is static.

Details, including project-page sub-paths and custom domains:
**[docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md)**.

---

## Writing a good case study

The template will happily render a bad portfolio. The design assumes you have
something specific to say, so it is worth saying it well. Each case study
follows the same six beats:

1. **The problem** — in the business's words, not the stack's.
2. **The constraints** — regulation, deadline, team size, legacy.
3. **What I built** — the decisions, not the tutorial.
4. **The hard part** — the thing that nearly did not work.
5. **Where it landed** — a number. Always a number.
6. **What I'd do differently** — the section that proves seniority, and the
   one almost nobody writes.

Three deep case studies beat ten shallow project cards. That is what the layout
is built for.

---

## Contributing

Issues and pull requests welcome — see [CONTRIBUTING.md](./CONTRIBUTING.md).
If you build your portfolio on this, I would genuinely like to see it: open a
discussion and add it to the showcase.

## License

[MIT](./LICENSE) — use it, fork it, sell the site you build with it. Attribution
is appreciated but not required.

The licence covers the code, not the personal content that ships with it — the
text in `src/content/`, the case studies in `src/content/work/` and the
photograph in `public/` describe a specific person's career. If you fork this,
replace them with your own. That is the point.

<div align="center">
<sub>Built by <a href="https://github.com/PratikPatil24">Pratik Patil</a></sub>
</div>
