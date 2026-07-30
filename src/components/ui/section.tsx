import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Every section on the home page. Numbered, ruled, consistent.
 *
 * The index number in the corner is not decoration — it is the thing that
 * makes a long single-page site feel navigable, the same way numbered sections
 * make a spec readable.
 */
export function Section({
  id,
  index,
  title,
  intro,
  children,
  className,
}: {
  id: string;
  /** Two-digit section number, e.g. "02". */
  index: string;
  title: string;
  intro?: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("border-line border-t py-20 sm:py-28", className)}
    >
      <div className="mb-12 flex flex-col gap-5 sm:mb-16 sm:flex-row sm:items-start sm:gap-10">
        <span className="label shrink-0 pt-2 text-accent sm:w-24">{index}</span>
        <div className="max-w-3xl">
          <h2
            id={`${id}-heading`}
            className="display-tight font-display font-semibold text-[clamp(1.75rem,4vw,2.75rem)]"
          >
            {title}
          </h2>
          {intro && (
            <div className="mt-4 max-w-2xl text-[17px] text-ink-muted leading-relaxed">
              {intro}
            </div>
          )}
        </div>
      </div>
      <div className="sm:pl-[calc(6rem+2.5rem)]">{children}</div>
    </section>
  );
}
