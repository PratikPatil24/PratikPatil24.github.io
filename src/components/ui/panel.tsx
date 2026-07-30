import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A panel is the only container on this site.
 *
 * Everything — a metric, a case study card, a skill group — is a labelled
 * rectangle with a hairline border. That constraint is what makes the page
 * read as one instrument rather than a pile of unrelated cards, and it is why
 * there is no `<Card>`, `<Box>` and `<Tile>` all doing slightly different
 * things.
 */

type PanelProps = {
  children: ReactNode;
  /** Small uppercase mono header, drawn inside the top edge. */
  label?: string;
  /** Right-aligned counterpart to `label` — a unit, a count, a status. */
  meta?: ReactNode;
  /** Draws accent corner ticks. Reserve it for the hero. */
  ticked?: boolean;
  /** Inverts the panel to the accent colour. At most one per screen. */
  accent?: boolean;
  /** Adds hover affordance. Set automatically by PanelLink. */
  interactive?: boolean;
  className?: string;
  /** Removes the default padding when the content manages its own. */
  bare?: boolean;
};

export function Panel({
  children,
  label,
  meta,
  ticked = false,
  accent = false,
  interactive = false,
  bare = false,
  className,
}: PanelProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col rounded-panel border",
        accent
          ? "border-transparent bg-accent text-accent-ink"
          : "border-line bg-panel text-ink",
        interactive &&
          "transition-colors duration-200 hover:border-accent motion-reduce:transition-none",
        ticked && "ticked",
        !bare && "p-5 sm:p-6",
        className,
      )}
    >
      {(label || meta) && (
        <div
          className={cn(
            "mb-4 flex items-baseline justify-between gap-3",
            bare && "px-5 pt-5 sm:px-6 sm:pt-6",
          )}
        >
          {label ? (
            <span className={cn("label", accent && "text-accent-ink/70")}>{label}</span>
          ) : (
            <span />
          )}
          {meta ? (
            <span
              className={cn("label", accent ? "text-accent-ink/70" : "text-ink-faint")}
            >
              {meta}
            </span>
          ) : null}
        </div>
      )}
      {children}
    </div>
  );
}
