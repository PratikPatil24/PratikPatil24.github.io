import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";
import { Section } from "@/components/ui/section";
import { TagRow } from "@/components/ui/tag";
import type { Experience as ExperienceEntry } from "@/content/schema";
import { earlierExperience, primaryExperience, site } from "@/content/site.config";
import { formatRange } from "@/lib/utils";

/**
 * Career, weighted.
 *
 * `focus: "primary"` roles get the full treatment: promotion trail, summary,
 * every highlight, the stack. `focus: "earlier"` roles collapse into a compact
 * block so that six years of history does not bury the last two.
 */
export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      title="Experience"
      intro={
        <p>
          Six years, three companies, one direction of travel — from smart contracts to
          distributed systems to the AI platforms I build now.
        </p>
      }
    >
      <div className="space-y-14">
        {primaryExperience.map((entry, index) => (
          <Reveal key={entry.company} delay={index * 0.06}>
            <PrimaryRole entry={entry} />
          </Reveal>
        ))}
      </div>

      {earlierExperience.length > 0 && (
        <div className="mt-16 border-line border-t pt-10">
          <h3 className="label mb-6">Before that</h3>
          <div className="space-y-8">
            {earlierExperience.map((entry) => (
              <EarlierRole key={entry.company} entry={entry} />
            ))}
          </div>
        </div>
      )}

      {(site.education.length > 0 || site.awards.length > 0) && (
        <div className="mt-16 grid gap-10 border-line border-t pt-10 sm:grid-cols-2">
          {site.education.length > 0 && (
            <div>
              <h3 className="label mb-5">Education</h3>
              <ul className="space-y-4">
                {site.education.map((item) => (
                  <li key={item.school}>
                    <p className="font-medium text-[15px]">{item.school}</p>
                    <p className="mt-1 text-[14px] text-ink-muted">{item.credential}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-faint">
                      {item.period}
                      {item.note ? ` · ${item.note}` : ""}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {site.awards.length > 0 && (
            <div>
              <h3 className="label mb-5">Recognition</h3>
              <ul className="space-y-4">
                {site.awards.map((award) => (
                  <li key={award.title}>
                    <p className="font-medium text-[15px]">{award.title}</p>
                    <p className="mt-1 font-mono text-[11px] text-ink-faint">
                      {award.issuer} · {award.year}
                    </p>
                    {award.note && (
                      <p className="mt-1.5 text-[13px] text-ink-muted leading-snug">
                        {award.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </Section>
  );
}

function PrimaryRole({ entry }: { entry: ExperienceEntry }) {
  const [current, ...previous] = entry.roles;
  if (!current) return null;

  return (
    <article className="grid gap-5 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <div className="sm:pt-1">
        <p className="label whitespace-nowrap">
          {formatRange(current.start, current.end)}
        </p>
        <p className="label mt-2 text-ink-faint">{entry.location}</p>
      </div>

      <div>
        <h3 className="font-display font-semibold text-[21px] tracking-[-0.015em]">
          {current.title}
          <span className="text-ink-faint"> · </span>
          {entry.href ? (
            <a
              href={entry.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-baseline gap-0.5 transition-colors hover:text-accent motion-reduce:transition-none"
            >
              {entry.company}
              <ArrowUpRight className="size-3.5 self-center" aria-hidden="true" />
            </a>
          ) : (
            entry.company
          )}
        </h3>

        {previous.length > 0 && (
          <ul className="mt-2 space-y-0.5">
            {previous.map((role) => (
              <li key={role.title} className="font-mono text-[11px] text-ink-faint">
                ↳ {role.title} · {formatRange(role.start, role.end)}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-4 max-w-2xl text-[15px] text-ink-muted leading-relaxed">
          {entry.summary}
        </p>

        <ul className="mt-5 space-y-2.5">
          {entry.highlights.map((highlight) => (
            <li
              key={highlight}
              className="relative max-w-2xl pl-5 text-[14px] text-ink-muted leading-relaxed before:absolute before:top-[0.6em] before:left-0 before:size-1 before:rounded-full before:bg-accent"
            >
              {highlight}
            </li>
          ))}
        </ul>

        <TagRow items={entry.stack} className="mt-6" />
      </div>
    </article>
  );
}

function EarlierRole({ entry }: { entry: ExperienceEntry }) {
  const role = entry.roles[0];
  if (!role) return null;

  return (
    <article className="grid gap-2 sm:grid-cols-[11rem_1fr] sm:gap-8">
      <p className="label whitespace-nowrap sm:pt-1">
        {formatRange(role.start, role.end)}
      </p>
      <div>
        <h4 className="font-medium text-[16px]">
          {role.title} <span className="text-ink-faint">·</span> {entry.company}
        </h4>
        <p className="mt-2 max-w-2xl text-[14px] text-ink-muted leading-relaxed">
          {entry.summary}
        </p>
        <TagRow items={entry.stack} className="mt-4" />
      </div>
    </article>
  );
}
