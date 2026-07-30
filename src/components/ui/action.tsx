import { cva, type VariantProps } from "class-variance-authority";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * The one clickable thing.
 *
 * There is no `<Button>` and `<LinkButton>` split here because on a portfolio
 * every button is a link — it navigates or it opens mail. Keeping it as one
 * component means the focus ring, the arrow behaviour and the hover state can
 * only ever be defined once.
 */

const action = cva(
  "group inline-flex items-center gap-2 rounded-chip font-medium transition-colors duration-200 motion-reduce:transition-none",
  {
    variants: {
      variant: {
        /** The single most important action on the page. Use once. */
        primary: "bg-accent text-accent-ink hover:bg-accent/90",
        /** Everything secondary. */
        outline:
          "border border-line-strong text-ink hover:border-accent hover:text-accent",
        /** Inline, no chrome. */
        ghost: "text-ink-muted hover:text-accent",
      },
      size: {
        sm: "px-3 py-1.5 text-[13px]",
        md: "px-4 py-2.5 text-[14px]",
      },
    },
    defaultVariants: { variant: "outline", size: "md" },
  },
);

type ActionProps = VariantProps<typeof action> & {
  href: string;
  children: ReactNode;
  /** Opens in a new tab and swaps the arrow for the outbound one. */
  external?: boolean;
  /** Hide the trailing arrow entirely. */
  noArrow?: boolean;
  className?: string;
  "aria-label"?: string;
};

export function Action({
  href,
  children,
  external = false,
  noArrow = false,
  variant,
  size,
  className,
  ...rest
}: ActionProps) {
  const Arrow = external ? ArrowUpRight : ArrowRight;
  const content = (
    <>
      {children}
      {!noArrow && (
        <Arrow
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      )}
    </>
  );

  // Anchors for anything Next's router cannot handle: mail, tel, in-page
  // fragments and other origins.
  const isPlainAnchor = external || href.startsWith("#") || href.startsWith("mailto:");

  if (isPlainAnchor) {
    return (
      <a
        href={href}
        className={cn(action({ variant, size }), className)}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={cn(action({ variant, size }), className)} {...rest}>
      {content}
    </Link>
  );
}
