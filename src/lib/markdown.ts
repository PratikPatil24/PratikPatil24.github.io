import rehypePrettyCode from "rehype-pretty-code";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

/**
 * Markdown → HTML, entirely at build time.
 *
 * WHY MARKDOWN AND NOT MDX
 * Case studies are prose. They contain headings, paragraphs, tables and the
 * occasional code block — nothing that needs a React component embedded in it.
 * Paying for an MDX runtime to render an article is a cost with no return:
 * it adds a compiler to the request path, a dependency that has to track every
 * Next.js release, and a failure mode where the dev server can hang on content
 * that builds perfectly in production.
 *
 * This pipeline runs once per file during `next build`, emits plain HTML, and
 * ships zero JavaScript to the browser — including for syntax highlighting,
 * which Shiki does here rather than in the client.
 *
 * If you fork this and genuinely need components inside your content, swap
 * this module for `@next/mdx`; nothing else in the codebase has to change,
 * because everything goes through `renderMarkdown`.
 */

const processor = unified()
  .use(remarkParse)
  // GitHub-flavoured markdown: tables, strikethrough, task lists, autolinks.
  .use(remarkGfm)
  // `allowDangerousHtml` lets raw HTML in a source file pass through. The only
  // author of these files is whoever owns the repository, so this is not a
  // user-input surface.
  .use(remarkRehype, { allowDangerousHtml: true })
  // Stable `id`s on headings so case studies are deep-linkable.
  .use(rehypeSlug)
  .use(rehypePrettyCode, {
    // Both themes are emitted; globals.css shows the one matching the
    // active colour mode, so highlighting follows the theme toggle with no
    // JavaScript involved.
    theme: { light: "github-light", dark: "github-dark-dimmed" },
    keepBackground: false,
  })
  .use(rehypeStringify, { allowDangerousHtml: true });

/** Compile a markdown string to an HTML string. */
export async function renderMarkdown(source: string): Promise<string> {
  const file = await processor.process(source);
  return String(file);
}
