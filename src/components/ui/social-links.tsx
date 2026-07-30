import type { Social } from "@/content/schema";
import { site } from "@/content/site.config";
import { cn } from "@/lib/utils";
import { Action } from "./action";
import { BrandIcon } from "./icon";

/**
 * The site's social links, in the three shapes the layout needs.
 *
 * This exists because the same handful of lines — resolve whether the href is
 * external, set target/rel accordingly, render the brand mark, label it for
 * screen readers — was previously written out in the header, the footer and
 * the contact section. Three copies is three places to forget `rel="noopener"`.
 *
 * Adding a platform is now one entry in `site.json` plus one path in
 * `icon.tsx`; every surface picks it up.
 */

/** A link is "external" if it leaves the site — http(s), mailto, tel. */
function isExternalHref(href: string): boolean {
  return /^(https?:|mailto:|tel:)/.test(href);
}

function anchorProps(href: string) {
  return isExternalHref(href) && href.startsWith("http")
    ? { target: "_blank", rel: "noopener noreferrer" as const }
    : {};
}

type Variant =
  /** Icon only. Used in the header, where space is tight. */
  | "icon"
  /** Icon plus label in mono. Used in the footer. */
  | "labelled"
  /** Full buttons. Used in the contact section. */
  | "button";

export function SocialLinks({
  variant = "icon",
  /** Drop entries by icon key, e.g. omit mail where an email button already exists. */
  exclude = [],
  className,
}: {
  variant?: Variant;
  exclude?: Social["icon"][];
  className?: string;
}) {
  const links = site.socials.filter((social) => !exclude.includes(social.icon));

  if (variant === "button") {
    return (
      <>
        {links.map((social) => (
          <Action
            key={social.label}
            href={social.href}
            external={isExternalHref(social.href)}
            variant="outline"
          >
            <BrandIcon name={social.icon} className="size-4" />
            {social.label}
          </Action>
        ))}
      </>
    );
  }

  return (
    <ul
      className={cn(
        "flex items-center",
        variant === "icon" ? "gap-1" : "gap-4",
        className,
      )}
    >
      {links.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            {...anchorProps(social.href)}
            className={cn(
              "text-ink-muted transition-colors hover:text-accent motion-reduce:transition-none",
              variant === "icon"
                ? "grid size-8 place-items-center rounded-chip"
                : "flex items-center gap-2 font-mono text-[11px] tracking-[0.06em]",
            )}
            aria-label={variant === "icon" ? social.label : undefined}
          >
            <BrandIcon
              name={social.icon}
              className={variant === "icon" ? "size-[15px]" : "size-[14px]"}
            />
            {variant === "labelled" && social.label.toUpperCase()}
          </a>
        </li>
      ))}
    </ul>
  );
}
