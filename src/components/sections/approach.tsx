import { Reveal } from "@/components/motion/reveal";
import { Panel } from "@/components/ui/panel";
import { Section } from "@/components/ui/section";
import { site } from "@/content/site.config";

/**
 * Opinions about engineering.
 *
 * This section exists because it is the only part of a portfolio that cannot
 * be faked by someone with a similar CV. Two candidates can both have shipped
 * a RAG pipeline; what they believe about latency budgets is what separates
 * them in an interview.
 */
export function Approach() {
  return (
    <Section
      id="approach"
      index="02"
      title="How I work"
      intro={<p>Four things I believe, learned the expensive way.</p>}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {site.principles.map((principle, index) => (
          <Reveal key={principle.title} delay={index * 0.06}>
            <Panel label={`0${index + 1}`} className="h-full">
              <h3 className="font-display font-semibold text-[19px] tracking-[-0.015em]">
                {principle.title}
              </h3>
              <p className="mt-3 text-[15px] text-ink-muted leading-relaxed">
                {principle.body}
              </p>
            </Panel>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
