import { SocialLinks } from "@/components/ui/social-links";
import { site } from "@/content/site.config";

/**
 * Deliberately plain. The contact section above it does the persuading; this
 * just needs to be findable and honest about what the site is built with.
 */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-line border-t py-10 lg:pb-24">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[11px] text-ink-faint tracking-[0.06em]">
          © {year} {site.name.toUpperCase()} · {site.location.toUpperCase()}
        </p>

        <SocialLinks variant="labelled" />

        <p className="font-mono text-[11px] text-ink-faint tracking-[0.06em]">
          <a
            href="https://github.com/PratikPatil24/PratikPatil24.github.io"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-accent motion-reduce:transition-none"
          >
            SOURCE ↗
          </a>
        </p>
      </div>
    </footer>
  );
}
