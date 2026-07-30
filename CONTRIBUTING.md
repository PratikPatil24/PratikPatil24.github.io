# Contributing

Thanks for looking. This is a personal site that doubles as a template, which
shapes what is worth changing.

## Just want to use it?

You do not need to contribute anything — fork it, replace
`src/content/site.config.ts`, deploy. See
[docs/CUSTOMIZING.md](./docs/CUSTOMIZING.md).

If you build something with it, open a
[discussion](https://github.com/PratikPatil24/PratikPatil24.github.io/discussions)
and I will add it to a showcase. Seeing what people do with it is the best part.

## Good contributions

- **Bug fixes.** Especially anything that breaks on a host, browser or screen
  size I have not tried.
- **Accessibility improvements.** Always welcome, no need to ask first.
- **Documentation.** If something was confusing when you forked it, that is a
  bug in the docs.
- **Deployment recipes** for hosts not covered in
  [docs/DEPLOYMENT.md](./docs/DEPLOYMENT.md).

## Things I will probably decline

Not because they are bad ideas, but because they work against what this is:

- **A component library dependency.** The `ui/` folder is six small files that
  someone forking can read in ten minutes. Adding shadcn/ui trades that for
  forty files to customise.
- **A CMS integration.** The content is four files in the repository.
- **More animation.** There is one entrance transition on purpose.
- **A settings/theme-builder UI.** Editing `globals.css` is already the simple
  version.
- **Bigger radii, gradient heroes, glassmorphism.** The visual restraint is the
  product.

If you are unsure, open an issue before writing the code.

## Working on it

```bash
npm install
npm run dev
npm run check    # typecheck + lint + build — what CI runs
```

Before opening a pull request:

- `npm run check` passes.
- New content fields have a zod schema entry in `src/content/schema.ts`, with a
  doc comment saying what the field is for.
- Non-obvious code has a comment explaining **why**, not what. The comment
  density in this codebase is deliberate — people read it to learn from it.
- The site still works with `prefers-reduced-motion: reduce`, in both themes,
  and at 375px wide.

## Style

Biome handles formatting and linting — `npm run lint:fix`. There is no separate
Prettier or ESLint config.

Beyond that: components take props and render, content lives in
`src/content/`, and `Panel` is the only container. If a change needs a second
container primitive, it probably needs a prop on `Panel` instead.
