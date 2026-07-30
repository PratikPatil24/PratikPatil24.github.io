import Image from "next/image";
import { Action } from "@/components/ui/action";
import { MetricPanel } from "@/components/ui/metric";
import { Panel } from "@/components/ui/panel";
import { site } from "@/content/site.config";
import { cn } from "@/lib/utils";

/**
 * The hero is a bento of instrument panels: one identity panel and the
 * headline metrics beside and beneath it.
 *
 * The layout is a 12-column grid with hand-placed spans rather than an
 * auto-flow grid. Bento only works when someone has decided which tile is
 * important; letting the browser decide produces the uniform card grid this
 * design exists to avoid.
 *
 *   ┌───────────────────────┬───────────┐
 *   │                       │ metric 0  │
 *   │   IDENTITY  (7 × 2)   ├───────────┤
 *   │                       │ metric 1  │
 *   ├──────┬──────┬─────────┴───────────┤
 *   │  m2  │  m3  │   m4    │    m5     │
 *   └──────┴──────┴─────────┴───────────┘
 */
export function Hero() {
  const { hero, headlineMetrics, availability, name, role, location, avatar } = site;
  const [first, second, ...rest] = headlineMetrics;

  return (
    <section aria-labelledby="hero-heading" className="pt-10 pb-20 sm:pt-16 sm:pb-28">
      <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
        {/* ---- Identity ------------------------------------------------- */}
        <Panel ticked className="lg:col-span-7 lg:row-span-2 lg:p-8">
          <div className="mb-8 flex items-center gap-3">
            <Image
              src={avatar}
              alt=""
              width={40}
              height={40}
              priority
              className="size-10 rounded-chip border border-line object-cover"
            />
            <div className="min-w-0">
              <p className="font-mono text-[12px] tracking-[0.06em]">
                {role.toUpperCase()}
              </p>
              <p className="label mt-1">{location}</p>
            </div>
          </div>

          <h1
            id="hero-heading"
            className="display-tight font-display font-semibold text-[clamp(2.25rem,5.4vw,4rem)]"
          >
            {hero.lines.map((line) => (
              <span key={line.text} className={cn("block", line.accent && "text-accent")}>
                {line.text}
              </span>
            ))}
          </h1>

          <p className="mt-6 max-w-xl text-[16px] text-ink-muted leading-relaxed sm:text-[17px]">
            {hero.blurb}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            {hero.ctas.map((cta, index) => (
              <Action
                key={cta.href}
                href={cta.href}
                external={cta.external}
                variant={index === 0 ? "primary" : "outline"}
              >
                {cta.label}
              </Action>
            ))}
          </div>

          {availability.available && (
            <p className="mt-8 flex items-center gap-2.5 border-line border-t pt-6 font-mono text-[11px] text-ink-muted tracking-[0.06em]">
              <span
                className="pulse-live size-1.5 shrink-0 rounded-full bg-live"
                aria-hidden="true"
              />
              <span className="text-live">{availability.label.toUpperCase()}</span>
            </p>
          )}
        </Panel>

        {/* ---- The two headline numbers --------------------------------- */}
        {first && <MetricPanel metric={first} size="lg" className="lg:col-span-5" />}
        {second && <MetricPanel metric={second} className="lg:col-span-5" />}

        {/* ---- Supporting numbers --------------------------------------- */}
        {rest.map((metric, index) => (
          <MetricPanel
            key={metric.label}
            metric={metric}
            size="sm"
            // One accent tile, and always the same one, so the eye has a
            // single place to land rather than four competing highlights.
            accent={index === 1}
            className="sm:col-span-1 lg:col-span-3"
          />
        ))}
      </div>

      <p className="sr-only">
        {name} — {role} based in {location}.
      </p>
    </section>
  );
}
