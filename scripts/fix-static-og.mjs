#!/usr/bin/env node
/**
 * Post-build fix for Open Graph images under `output: "export"`.
 *
 * THE PROBLEM
 * Next's `opengraph-image.tsx` convention emits the generated PNG to
 * `out/opengraph-image` — no file extension — and references it as
 * `/opengraph-image?<hash>`.
 *
 * On a Node host that is fine, because Next sets the `Content-Type` header
 * itself. On a static host (GitHub Pages, S3, most CDNs) the content type is
 * inferred from the file extension, so an extensionless file is served as
 * `application/octet-stream`. Facebook, LinkedIn, Slack and X all reject that,
 * and the link preview silently falls back to a blank card — exactly the
 * failure this site exists to avoid.
 *
 * THE FIX
 * Copy each emitted image to the same path plus its real extension, then
 * rewrite the references in the exported HTML and RSC payloads. Both URLs stay
 * valid, so nothing breaks if you later move to a Node host.
 *
 * Runs automatically via the `postbuild` script in package.json.
 */
import { copyFile, readdir, readFile, stat, writeFile } from "node:fs/promises";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");

/** Metadata image routes Next generates without an extension. */
const IMAGE_ROUTES = [
  { name: "opengraph-image", extension: ".png" },
  { name: "twitter-image", extension: ".png" },
  { name: "icon", extension: ".png" },
];

/** Files whose contents may reference the image URL. */
const REWRITABLE = new Set([".html", ".txt", ".json", ".xml", ".rsc"]);

async function walk(dir) {
  const entries = await readdir(dir, { withFileTypes: true });
  const files = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : Promise.resolve([full]);
    }),
  );
  return files.flat();
}

async function exists(filePath) {
  try {
    const info = await stat(filePath);
    return info.isFile();
  } catch {
    return false;
  }
}

async function main() {
  if (!(await exists(path.join(OUT_DIR, "index.html")))) {
    console.error("[og] No out/index.html — run `next build` first.");
    process.exit(1);
  }

  const allFiles = await walk(OUT_DIR);
  const renamed = [];

  // 1. Duplicate every extensionless metadata image to a real .png path.
  for (const filePath of allFiles) {
    const base = path.basename(filePath);
    const route = IMAGE_ROUTES.find((r) => r.name === base);
    if (!route) continue;

    const target = `${filePath}${route.extension}`;
    await copyFile(filePath, target);
    renamed.push(path.relative(OUT_DIR, target));
  }

  if (renamed.length === 0) {
    console.log("[og] No metadata images found — nothing to do.");
    return;
  }

  // 2. Rewrite `/opengraph-image?hash` (and the bare form) to the .png path.
  const patterns = IMAGE_ROUTES.map((route) => ({
    // Matches `/opengraph-image` optionally followed by a query string,
    // but never when already followed by a dot (i.e. already fixed).
    regex: new RegExp(`(/${route.name})(\\?[^"'\\s\\\\)]*)?(?=["'\\s\\\\)]|$)`, "g"),
    replacement: `$1${route.extension}`,
  }));

  let touched = 0;
  for (const filePath of allFiles) {
    if (!REWRITABLE.has(path.extname(filePath))) continue;

    const original = await readFile(filePath, "utf8");
    let updated = original;
    for (const { regex, replacement } of patterns) {
      updated = updated.replace(regex, replacement);
    }
    if (updated !== original) {
      await writeFile(filePath, updated, "utf8");
      touched += 1;
    }
  }

  console.log(
    `[og] Wrote ${renamed.join(", ")} and updated ${touched} file${touched === 1 ? "" : "s"}.`,
  );
}

main().catch((error) => {
  console.error("[og] Failed:", error);
  process.exit(1);
});
