/**
 * Renders pre-compiled case-study HTML.
 *
 * The HTML comes from `renderMarkdown`, which runs at build time over files in
 * `src/content/work/`. Those files are part of the repository, authored by
 * whoever owns it — there is no path by which a visitor can supply content
 * here, so `dangerouslySetInnerHTML` is the right tool rather than a risk.
 *
 * All typography lives in the `.prose-instrument` block in `globals.css`,
 * scoped so it can never leak into the rest of the UI.
 */
export function Prose({ html }: { html: string }) {
  return (
    <div
      className="prose-instrument"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: build-time content from the repo, never user input
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
