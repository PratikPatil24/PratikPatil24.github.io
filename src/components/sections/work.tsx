import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { Reveal } from "@/components/motion/reveal";
import { MetricStrip } from "@/components/ui/metric";
import { Panel } from "@/components/ui/panel";
import { Section } from "@/components/ui/section";
import { TagRow } from "@/components/ui/tag";
import type { CaseStudy } from "@/content/schema";

/**
 * Selected work.
 *
 * Featured studies get a full panel with their metric strip; archived ones
 * collapse to a single row. The asymmetry is the point — a list where every
 * item looks equally important tells the reader nothing.
 */
export function Work({
  featured,
  archived,
}: {
  featured: CaseStudy[];
  archived: CaseStudy[];
}) {
  return (
    <Section
      id="work"
      index="01"
      title="Selected work"
      intro={
        <p>
          The two halves of an AI platform — orchestration and retrieval — and the
          pipelines underneath them. Each written up properly: the problem, the
          constraints, what I built, and what I would do differently. Numbers are
          measured, not estimated.
        </p>
      }
    >
      <div className="space-y-3">
        {featured.map((study, index) => (
          <Reveal key={study.slug} delay={index * 0.06}>
            <FeaturedCard study={study} />
          </Reveal>
        ))}
      </div>

      {archived.length > 0 && (
        <div className="mt-12">
          <h3 className="label mb-4">Earlier</h3>
          <ul className="border-line border-t">
            {archived.map((study) => (
              <li key={study.slug}>
                <ArchivedRow study={study} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Section>
  );
}

function FeaturedCard({ study }: { study: CaseStudy }) {
  return (
    <Panel bare interactive label={study.org} meta={study.period} className="group">
      <div className="px-5 pb-6 sm:px-6 sm:pb-7">
        <h3 className="display-tight font-display font-semibold text-[clamp(1.35rem,2.4vw,1.85rem)]">
          {/*
            The link wraps only the title, but `after:absolute inset-0` expands
            its hit area to the whole panel. One accessible link, one big
            target — no nested-interactive markup.
          */}
          <Link
            href={`/work/${study.slug}`}
            className="after:absolute after:inset-0 group-hover:text-accent motion-reduce:transition-none"
          >
            {study.title}
          </Link>
        </h3>

        <p className="mt-3 max-w-2xl text-[15px] text-ink-muted leading-relaxed">
          {study.summary}
        </p>

        <div className="mt-5 mb-6">
          <TagRow items={study.tags} />
        </div>

        <MetricStrip metrics={study.metrics} />

        <p className="mt-6 flex items-center gap-1.5 font-mono text-[11px] text-ink-faint tracking-[0.06em] group-hover:text-accent">
          READ THE CASE STUDY
          <ArrowUpRight className="size-3.5" aria-hidden="true" />
          <span className="ml-auto">{study.readingMinutes} MIN</span>
        </p>
      </div>
    </Panel>
  );
}

function ArchivedRow({ study }: { study: CaseStudy }) {
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group flex flex-col gap-1 border-line border-b py-4 transition-colors hover:text-accent sm:flex-row sm:items-baseline sm:gap-6 motion-reduce:transition-none"
    >
      <span className="label shrink-0 sm:w-40">{study.org}</span>
      <span className="flex-1 font-medium text-[15px]">{study.title}</span>
      <span className="label shrink-0">{study.period}</span>
      <ArrowUpRight
        className="hidden size-3.5 shrink-0 text-ink-faint group-hover:text-accent sm:block"
        aria-hidden="true"
      />
    </Link>
  );
}
