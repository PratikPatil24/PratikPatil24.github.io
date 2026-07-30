import type { NextConfig } from "next";

/**
 * The site builds to a folder of static files (`out/`).
 *
 * That one choice is why this template deploys anywhere — GitHub Pages,
 * Vercel, Netlify, Cloudflare Pages, S3, or a USB stick — with no server,
 * no runtime cost and nothing to keep patched.
 *
 * If you ever need server features (route handlers, server actions, ISR),
 * delete the `output` line below and deploy to a Node host instead.
 * Everything else in this codebase works either way.
 *
 * @see https://nextjs.org/docs/app/guides/static-exports
 */
const nextConfig: NextConfig = {
  output: "export",

  /**
   * Set this when the site is served from a sub-path, e.g. a project page at
   * `https://you.github.io/portfolio`. Leave it empty for a user page
   * (`https://you.github.io`) or a custom domain.
   *
   * The GitHub Pages workflow sets it automatically — see
   * `.github/workflows/deploy.yml`.
   */
  basePath: process.env.NEXT_PUBLIC_BASE_PATH || "",

  images: {
    // Next's image optimiser needs a server. Static export has none, so images
    // are served as-authored. Keep source images small and correctly sized.
    unoptimized: true,
  },

  // Emit `/work/foo/index.html` instead of `/work/foo.html` so that static
  // hosts resolve trailing-slash URLs the same way Next's dev server does.
  trailingSlash: true,

  // Fail the production build on type errors instead of shipping them.
  // Linting is a separate step (`npm run lint`, Biome) and runs in CI.
  typescript: { ignoreBuildErrors: false },
};

export default nextConfig;
