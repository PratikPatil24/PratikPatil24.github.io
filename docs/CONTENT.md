# Content reference

Every field in `src/content/site.json`, and every field in a case study's
frontmatter.

JSON has no comments, so this file is where the guidance lives. The limits are
enforced by `src/content/schema.ts` at build time — go over one and the build
stops with the field named. They are not arbitrary: each is the point at which
the layout stops working.

For a walkthrough rather than a reference, see [CUSTOMIZING.md](./CUSTOMIZING.md).

---

## `site.json`

### Identity

| Field | Type | Limit | Notes |
| :-- | :-- | :-- | :-- |
| `name` | string | — | Also generates the header monogram from initials. |
| `role` | string | ≤ 80 | One line. No pipes, no emoji. Shown under your name and in the page title. |
| `location` | string | — | Shown in the identity panel, the status bar and the footer. |
| `timezone` | string | — | IANA name (`Asia/Kolkata`). Drives the live clock. |
| `email` | string | valid email | Validated. A broken `mailto:` is the most common defect on a personal site. |
| `avatar` | string | — | Path inside `public/`, e.g. `/you.png`. |
| `url` | string | valid URL | Canonical origin, **no trailing slash**. Drives OG tags, canonical links and the sitemap. |

### `hero`

| Field | Type | Limit | Notes |
| :-- | :-- | :-- | :-- |
| `lines[].text` | string | — | One display line. Where the headline breaks is a design decision, not the viewport's. |
| `lines[].accent` | boolean | — | Sets that line in the accent colour. Use on the line carrying the meaning. |
| `blurb` | string | ≤ 400 | Two sentences. What you do, at what scale, for whom. Write it last. |
| `ctas[]` | link | 1–2 | More than two calls to action is none. |

### `availability`

| Field | Type | Notes |
| :-- | :-- | :-- |
| `available` | boolean | `false` makes the hero pill and status bar go quiet without breaking layout. |
| `label` | string | e.g. "Open to Lead / Staff AI platform roles". |
| `current` | string | What you are working on **now**. A stale one is worse than none. |

### `headlineMetrics` — 3 to 6

The hero bento is built from these. The first two get large panels; the rest
form the row beneath.

| Field | Type | Limit | Notes |
| :-- | :-- | :-- | :-- |
| `label` | string | ≤ 28 | Rendered uppercase in mono. |
| `value` | string | ≤ 12 | The figure itself, e.g. `95M`, `0.5s`, `1.5 lakh+`. |
| `unit` | string | ≤ 16 | Optional. Typeset small beside the value — that separation is what makes these read as instrument readouts. |
| `note` | string | ≤ 90 | Optional single line of context. Omit rather than pad. |
| `delta` | `{from, to}` | ≤ 12 each | Renders a before/after comparison bar. |
| `accent` | boolean | — | Inverts the tile to the accent colour. **Set on exactly one metric.** |

### `principles` — 2 to 4

| Field | Type | Limit |
| :-- | :-- | :-- |
| `title` | string | ≤ 48 |
| `body` | string | ≤ 280 |

The test for each: *could this sentence appear on any other engineer's site?*
If yes, rewrite it. This is the only section a similar CV cannot reproduce.

### `experience[]`

| Field | Type | Limit | Notes |
| :-- | :-- | :-- | :-- |
| `company` | string | — | |
| `href` | string | valid URL | Optional. |
| `location` | string | — | e.g. `Remote — Texas, USA`. |
| `focus` | `"primary"` \| `"earlier"` | — | `earlier` collapses the entry into the compact block at the bottom. |
| `roles[]` | see below | ≥ 1 | Newest first. Extra roles render as a promotion trail. |
| `summary` | string | ≤ 320 | Two sentences at most. What the job actually was. |
| `highlights[]` | string | 1–8 | Strongest first. Lead with a number. Keep each to one line — around 22 words. |
| `stack[]` | string | ≥ 1 | Rendered as tags. |

**`roles[]`**: `title` (string), `start` (`YYYY-MM`), `end` (`YYYY-MM` or
`null` for current).

### `skills[]`

| Field | Type | Notes |
| :-- | :-- | :-- |
| `label` | string | Group by the *kind of work*, not by "languages / frameworks / tools". |
| `items[]` | string | Rendered as tags. |
| `emphasis` | boolean | Up to three. These lead, tinted, as panels; the rest become a compact list. |

The ordering is the message. An AI engineer who writes TypeScript should not
lead with a languages list.

### `education[]` / `awards[]`

Both optional; omit the key entirely and the block disappears.

- **education**: `school`, `credential`, `period`, `note?`
- **awards**: `title`, `issuer`, `year`, `note?`

### `socials[]`, `nav[]`, `seo`

| Field | Type | Notes |
| :-- | :-- | :-- |
| `socials[].icon` | enum | One of `github`, `linkedin`, `mail`, `x`, `resume`. Add new keys to `src/components/ui/icon.tsx` **and** the enum in `schema.ts`. |
| `nav[].href` | string | In-page fragments (`#work`) are rewritten to `/#work` on sub-pages automatically. |
| `seo.description` | string ≤ 200 | Meta description. Aim for 150–160 characters so it is not truncated. |
| `seo.keywords[]` | string | |
| `seo.title` | string | Optional; falls back to `"{name} — {role}"`. |

---

## Case study frontmatter

One file per study in `src/content/work/`. **The filename is the URL**:
`ai-knowledge-base.md` → `/work/ai-knowledge-base`.

| Field | Type | Limit | Notes |
| :-- | :-- | :-- | :-- |
| `title` | string | ≤ 90 | Specific. "Project One" is not a title. |
| `summary` | string | ≤ 200 | The sentence that earns the click. Also the meta description fallback. |
| `org` | string | — | Where the work happened. |
| `period` | string | — | Free text, e.g. `2025 — now`. |
| `order` | integer | — | Display order. Lower is higher. |
| `featured` | boolean | — | `false` renders a compact row under "Earlier" instead of a full card. |
| `metrics[]` | metric | ≤ 4 | Same shape as `headlineMetrics`. These are the numbers on the card. |
| `tags[]` | string | 1–8 | |
| `href` | string | valid URL | Optional live link. Most production work has none — that is fine. |
| `seoDescription` | string | ≤ 200 | Optional override for `summary` in `<head>`. |

### The body

Markdown, compiled at build time. GitHub-flavoured: tables, task lists,
strikethrough, and fenced code blocks highlighted by Shiki in both themes.

Keep every study to the same six beats, in this order. Consistency between
case studies is the point — a reader should learn the shape once:

1. `## The problem` — in the business's words, not the stack's.
2. `## The constraints` — regulation, deadline, team size, legacy.
3. `## What I built` — the decisions, not the tutorial. Sub-headings are fine.
4. `## The hard part` — the thing that nearly did not work.
5. `## Where it landed` — a number. Always a number.
6. `## What I'd do differently` — the section that proves seniority, and the
   one almost nobody writes.

600–900 words. Longer is not better; the reader is deciding whether to email
you, not learning your codebase.

---

## Where content is *not*

For completeness, the handful of strings that live in components rather than
`site.json`, because they are structural rather than personal:

| String | File |
| :-- | :-- |
| Section headings and intros ("Selected work", "How I work", …) | `src/components/sections/*.tsx` |
| Section numbers (`01`–`05`) | passed as the `index` prop in each section |
| Contact headline | `src/components/sections/contact.tsx` |
| 404 copy | `src/app/not-found.tsx` |

If you reorder or remove a section, renumber the rest and update `nav` in
`site.json` to match.
