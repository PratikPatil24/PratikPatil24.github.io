# Deployment

The site builds to a folder of static files in `out/`. Anything that serves
files can host it.

```bash
npm run build     # → out/
npm run serve     # preview the built output at http://localhost:3000
```

Always preview the **built** output before deploying, not just the dev server.
Static export has a few behaviours (trailing slashes, OG image paths) that only
appear after a real build.

---

## GitHub Pages — included and automatic

`.github/workflows/deploy.yml` builds and publishes on every push to `main`.

**One-time setup:**

1. **Settings → Pages → Build and deployment → Source: `GitHub Actions`.**
   Not "Deploy from a branch". This is the step everyone misses.
2. Push to `main`.

That is it. The workflow handles the rest, including the sub-path case below.

### User page vs project page

| Repository | URL | `basePath` |
| --- | --- | --- |
| `you/you.github.io` | `https://you.github.io` | *(empty)* |
| `you/portfolio` | `https://you.github.io/portfolio` | `/portfolio` |

The workflow detects which one you have and sets `NEXT_PUBLIC_BASE_PATH`
automatically. If you deploy by hand, set it yourself:

```bash
NEXT_PUBLIC_BASE_PATH=/portfolio npm run build
```

Getting this wrong is the usual cause of "my CSS did not load" on a project
page.

### `.nojekyll`

GitHub Pages runs Jekyll by default, and Jekyll ignores directories beginning
with an underscore — which is where Next puts every asset (`_next/`). The
workflow writes a `.nojekyll` file into `out/` to turn that off.

If you deploy manually, do the same:

```bash
touch out/.nojekyll
```

Symptom when it is missing: the page loads with no styles and no JavaScript.

---

## Custom domain

1. Add a `CNAME` file to `public/` containing your domain, one line, no protocol:
   ```
   pratikpatil.dev
   ```
2. At your DNS provider:
   - **Apex** (`example.com`) — four `A` records to `185.199.108.153`,
     `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
   - **Subdomain** (`www.example.com`) — a `CNAME` to `you.github.io`
3. Update `url` in `src/content/site.config.ts`. This is not cosmetic — it
   drives canonical links, OG tags and the sitemap.
4. **Settings → Pages → Custom domain**, then tick **Enforce HTTPS** once the
   certificate is issued (usually a few minutes, sometimes an hour).

---

## Vercel

Zero configuration: import the repository and deploy. It detects Next.js and
respects the static output.

To use Vercel's server features (ISR, route handlers, image optimisation),
delete `output: "export"` from `next.config.ts`. Everything else in the codebase
works either way — nothing depends on being static.

You can also drop the `postbuild` script in that case; it exists purely to fix
extensionless OG images on static hosts.

## Netlify

```
Build command:    npm run build
Publish directory: out
```

## Cloudflare Pages

```
Build command:      npm run build
Build output:       out
Node version:       22   (set NODE_VERSION=22 in environment variables)
```

## Anything else

Upload the contents of `out/`. There is no server component, no environment
variable and no runtime dependency.

---

## After the first deploy — the five-minute check

- [ ] **Open Graph.** Paste the URL into
      [opengraph.xyz](https://www.opengraph.xyz) or LinkedIn's
      [Post Inspector](https://www.linkedin.com/post-inspector/). You should
      see the card, not a grey box. If it is grey, check that
      `out/opengraph-image.png` exists — the `postbuild` script should have
      created it.
- [ ] **Click your own email link.** The single most common broken thing on a
      personal site.
- [ ] **`/sitemap.xml` and `/robots.txt`** both resolve.
- [ ] **A case study URL** loads directly, not just via in-app navigation.
      This is what catches trailing-slash and `basePath` problems.
- [ ] **Lighthouse on mobile.** Should be 95+ across the board out of the box;
      if it is not, something you added is the reason.
- [ ] **A real phone.** Not devtools.

---

## Troubleshooting

**Unstyled page on GitHub Pages** — missing `.nojekyll`, or `basePath` is wrong
for a project page.

**404 on a case study, home page fine** — `trailingSlash: true` means the URL is
`/work/slug/`. Check the host is not stripping it.

**Blank social preview** — the OG image is being served as
`application/octet-stream`. Confirm `postbuild` ran and produced a `.png`.

**Build passes locally, fails in CI** — nearly always a filesystem
case-sensitivity difference. macOS does not care about `Panel.tsx` vs
`panel.tsx`; Linux does.
