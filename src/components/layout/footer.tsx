import { BrandIcon } from "@/components/ui/icon";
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

        <ul className="flex items-center gap-4">
          {site.socials.map((social) => {
            const isExternal = social.href.startsWith("http");
            return (
              <li key={social.label}>
                <a
                  href={social.href}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  className="flex items-center gap-2 font-mono text-[11px] text-ink-muted tracking-[0.06em] transition-colors hover:text-accent motion-reduce:transition-none"
                >
                  <BrandIcon name={social.icon} className="size-[14px]" />
                  {social.label.toUpperCase()}
                </a>
              </li>
            );
          })}
        </ul>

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
