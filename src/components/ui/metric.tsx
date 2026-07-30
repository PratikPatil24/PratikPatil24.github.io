import type { Metric } from "@/content/schema";
import { cn } from "@/lib/utils";
import { Panel } from "./panel";

/**
 * A number, typeset like it matters.
 *
 * Three rules make these read as instrument readouts rather than marketing
 * stats:
 *   1. value and unit are typographically separate — big figure, small unit;
 *   2. digits are tabular, so a column of panels lines up;
 *   3. a `delta` renders an actual before/after bar instead of an arrow emoji.
 *
 * The bar is intentionally not to scale: a 20× improvement drawn to scale is a
 * full bar next to an invisible sliver, which reads as a rendering bug. It uses
 * a fixed 100/22 split that communicates "much smaller" honestly, with both
 * real values printed as text beside it.
 */

export function MetricValue({
  metric,
  size = "md",
  className,
}: {
  metric: Metric;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex items-baseline gap-1.5", className)}>
      <span
        data-metric
        className={cn(
          // Slightly *positive* tracking, unlike the headings, which are
          // tightened. Space Grotesk's "1" has a wide flag and a tight right
          // sidebearing, so a value like "1M" visually collides at display
          // sizes with normal or negative spacing. Verified at 0.03em.
          "font-display font-semibold leading-none tracking-[0.03em]",
          size === "lg" && "text-[clamp(2.25rem,4vw,3rem)]",
          size === "md" && "text-[clamp(1.75rem,3vw,2.25rem)]",
          size === "sm" && "text-2xl",
        )}
      >
        {metric.value}
      </span>
      {metric.unit && (
        <span className="font-mono text-[12px] text-ink-faint">{metric.unit}</span>
      )}
    </div>
  );
}

function DeltaBar({ from, to }: { from: string; to: string }) {
  return (
    <div className="mt-4 space-y-2">
      <div className="flex items-center gap-2.5">
        <span className="w-9 shrink-0 font-mono text-[10px] text-ink-faint">WAS</span>
        <span className="h-1 grow rounded-full bg-line-strong" />
        <span className="w-12 shrink-0 text-right font-mono text-[11px] text-ink-faint tabular">
          {from}
        </span>
      </div>
      <div className="flex items-center gap-2.5">
        <span className="w-9 shrink-0 font-mono text-[10px] text-accent">NOW</span>
        <span className="h-1 w-[22%] rounded-full bg-accent" />
        <span className="grow" />
        <span className="w-12 shrink-0 text-right font-mono text-[11px] text-accent tabular">
          {to}
        </span>
      </div>
    </div>
  );
}

export function MetricPanel({
  metric,
  size = "md",
  accent = false,
  className,
}: {
  metric: Metric;
  size?: "sm" | "md" | "lg";
  accent?: boolean;
  className?: string;
}) {
  return (
    <Panel label={metric.label} accent={accent} className={cn("grow", className)}>
      {/*
        One flex child, not two.

        Panel is itself `flex-col`, so returning a value block and a note block
        as siblings would make the panel's own spacing depend on whether a note
        exists — a metric without one would sit at the bottom while its
        neighbours sat in the middle. Keeping the value pinned to the top and
        the note pushed to the bottom *inside* a single child makes a row of
        panels line up regardless of which fields are filled in.
      */}
      <div className="flex h-full flex-col">
        <div>
          <MetricValue metric={metric} size={size} />
          {metric.delta && <DeltaBar from={metric.delta.from} to={metric.delta.to} />}
        </div>
        {metric.note && (
          <p
            className={cn(
              "mt-auto pt-4 text-[13px] leading-snug",
              accent ? "text-accent-ink/75" : "text-ink-muted",
            )}
          >
            {metric.note}
          </p>
        )}
      </div>
    </Panel>
  );
}

/** Compact inline version, used on case-study cards where space is tight. */
export function MetricStrip({ metrics }: { metrics: readonly Metric[] }) {
  if (metrics.length === 0) return null;
  return (
    <dl className="grid grid-cols-2 gap-x-6 gap-y-4 border-line border-t pt-5 sm:grid-cols-4">
      {metrics.map((metric) => (
        <div key={metric.label}>
          <dt className="label mb-2">{metric.label}</dt>
          <dd>
            <MetricValue metric={metric} size="sm" />
          </dd>
        </div>
      ))}
    </dl>
  );
}
