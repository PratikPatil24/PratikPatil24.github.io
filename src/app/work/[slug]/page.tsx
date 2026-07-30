import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Prose } from "@/components/prose";
import { MetricPanel } from "@/components/ui/metric";
import { TagRow } from "@/components/ui/tag";
import { site } from "@/content/site.config";
import { getCaseStudies, getCaseStudy, getCaseStudyNeighbours } from "@/lib/content";

type PageProps = { params: Promise<{ slug: string }> };

/**
 * One page per file in `src/content/work/`.
 *
 * `generateStaticParams` is what makes this route work under static export —
 * it tells the build which slugs exist so each one is rendered to HTML.
 */
export async function generateStaticParams() {
  const studies = await getCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudy(slug);
  if (!study) return {};

  const description = study.seoDescription ?? study.summary;
  const url = `/work/${study.slug}`;

  return {
    title: study.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: study.title,
      description,
      url,
    },
    twitter: { card: "summary_large_image", title: study.title, description },
  };
}

export default async function CaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = await getCaseStudy(slug);

  if (!study) notFound();

  const { previous, next } = await getCaseStudyNeighbours(slug);

  return (
    <article className="pt-10 pb-20 sm:pt-14 sm:pb-28">
      <Link
        href="/#work"
        className="mb-10 inline-flex items-center gap-2 font-mono text-[11px] text-ink-muted tracking-[0.06em] transition-colors hover:text-accent motion-reduce:transition-none"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        ALL WORK
      </Link>

      {/* ---- Header ------------------------------------------------------ */}
      <header className="max-w-4xl">
        <p className="label mb-5">
          {study.org} · {study.period} · {study.readingMinutes} min read
        </p>

        <h1 className="display-tight font-display font-semibold text-[clamp(2rem,5vw,3.5rem)]">
          {study.title}
        </h1>

        <p className="mt-6 max-w-2xl text-[17px] text-ink-muted leading-relaxed sm:text-[19px]">
          {study.summary}
        </p>

        <TagRow items={study.tags} className="mt-7" />

        {study.href && (
          <a
            href={study.href}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-1.5 font-mono text-[12px] text-accent tracking-[0.06em]"
          >
            VIEW LIVE
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}
      </header>

      {/* ---- Metrics ----------------------------------------------------- */}
      {study.metrics.length > 0 && (
        <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {study.metrics.map((metric) => (
            <MetricPanel key={metric.label} metric={metric} size="sm" />
          ))}
        </div>
      )}

      {/* ---- Body -------------------------------------------------------- */}
      <div className="mt-16 max-w-4xl">
        <Prose html={study.html} />
      </div>

      {/* ---- Next / previous --------------------------------------------- */}
      <nav
        aria-label="More case studies"
        className="mt-20 grid gap-3 border-line border-t pt-10 sm:grid-cols-2"
      >
        {previous && <NeighbourLink study={previous} direction="previous" />}
        {next && <NeighbourLink study={next} direction="next" />}
      </nav>

      {/* ---- Contact nudge ------------------------------------------------ */}
      <p className="mt-16 border-line border-t pt-10 text-[15px] text-ink-muted">
        Working on something similar?{" "}
        <a
          href={`mailto:${site.email}`}
          className="text-ink underline decoration-accent decoration-2 underline-offset-4 transition-colors hover:text-accent motion-reduce:transition-none"
        >
          Tell me about it
        </a>
        .
      </p>
    </article>
  );
}

function NeighbourLink({
  study,
  direction,
}: {
  study: { slug: string; title: string; org: string };
  direction: "previous" | "next";
}) {
  const isNext = direction === "next";
  return (
    <Link
      href={`/work/${study.slug}`}
      className="group rounded-panel border border-line p-5 transition-colors hover:border-accent motion-reduce:transition-none"
    >
      <span
        className={`label mb-3 flex items-center gap-1.5 ${isNext ? "justify-end" : ""}`}
      >
        {!isNext && <ArrowLeft className="size-3" aria-hidden="true" />}
        {isNext ? "NEXT" : "PREVIOUS"}
        {isNext && <ArrowRight className="size-3" aria-hidden="true" />}
      </span>
      <span
        className={`block font-display font-semibold text-[17px] leading-snug tracking-[-0.015em] group-hover:text-accent ${
          isNext ? "text-right" : ""
        }`}
      >
        {study.title}
      </span>
    </Link>
  );
}
