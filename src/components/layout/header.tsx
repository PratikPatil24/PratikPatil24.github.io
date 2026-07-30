"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BrandIcon } from "@/components/ui/icon";
import { site } from "@/content/site.config";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "./theme-toggle";

/**
 * Sticky header: monogram, section nav, socials, theme.
 *
 * Two behaviours worth knowing about:
 *  · Nav links are in-page fragments. On any route other than `/` they are
 *    rewritten to `/#work` etc., otherwise clicking "Work" from a case study
 *    page would scroll to nothing.
 *  · The bottom border only appears after scrolling, so the header floats over
 *    the hero and becomes a real bar once content passes under it.
 */
export function Header() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const isHome = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on navigation. `pathname` is the trigger, not a value
  // the effect reads — which is exactly the pattern the linter flags, and
  // exactly what we want here.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pathname is the intended trigger
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const resolveHref = (target: string) =>
    target.startsWith("#") && !isHome ? `/${target}` : target;

  const initials = site.name
    .split(" ")
    .map((word) => word[0])
    .join("");

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-colors duration-300 motion-reduce:transition-none",
        scrolled
          ? "border-line border-b bg-bg/85 backdrop-blur-md"
          : "border-transparent",
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1400px] items-center gap-6 px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5"
          aria-label={`${site.name} — home`}
        >
          <span className="grid size-7 place-items-center rounded-chip bg-accent font-display font-bold text-[12px] text-accent-ink">
            {initials}
          </span>
          <span className="hidden font-mono text-[12px] tracking-[0.08em] sm:inline">
            {site.name.toUpperCase()}
          </span>
        </Link>

        <nav aria-label="Sections" className="ml-auto hidden items-center gap-7 md:flex">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={resolveHref(item.href)}
              className="font-mono text-[12px] text-ink-muted tracking-[0.06em] transition-colors hover:text-accent motion-reduce:transition-none"
            >
              {item.label.toUpperCase()}
            </a>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1.5 md:ml-0">
          <ul className="hidden items-center gap-1 sm:flex">
            {site.socials.map((social) => {
              const isExternal = social.href.startsWith("http");
              return (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    className="grid size-8 place-items-center rounded-chip text-ink-muted transition-colors hover:text-accent motion-reduce:transition-none"
                    aria-label={social.label}
                  >
                    <BrandIcon name={social.icon} className="size-[15px]" />
                  </a>
                </li>
              );
            })}
          </ul>

          <ThemeToggle />

          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            className="grid size-8 place-items-center rounded-chip border border-line text-ink-muted md:hidden"
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
          >
            {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          aria-label="Sections"
          className="border-line border-t bg-bg px-6 py-4 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={resolveHref(item.href)}
                  className="block py-2.5 font-mono text-[13px] tracking-[0.06em]"
                >
                  {item.label.toUpperCase()}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
