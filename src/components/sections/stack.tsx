import { Reveal } from "@/components/motion/reveal";
import { Panel } from "@/components/ui/panel";
import { Section } from "@/components/ui/section";
import { TagRow } from "@/components/ui/tag";
import { site } from "@/content/site.config";

/**
 * The stack, grouped by the kind of work rather than by "languages /
 * frameworks / tools".
 *
 * Two groups carry `emphasis` and lead. That ordering is the whole message:
 * this is an AI and distributed-systems engineer who happens to write
 * TypeScript, not a TypeScript developer who has used LangChain.
 *
 * Deliberately absent: proficiency bars. Nobody has ever believed one.
 */
export function Stack() {
  const emphasised = site.skills.filter((group) => group.emphasis);
  const rest = site.skills.filter((group) => !group.emphasis);

  return (
    <Section
      id="stack"
      index="04"
      title="What I work with"
      intro={<p>Grouped by the problem, not by the tooling category.</p>}
    >
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {emphasised.map((group, index) => (
          <Reveal key={group.label} delay={index * 0.06}>
            <Panel label={group.label} className="h-full">
              <TagRow items={group.items} emphasis />
            </Panel>
          </Reveal>
        ))}
      </div>

      <dl className="mt-10 border-line border-t">
        {rest.map((group) => (
          <div
            key={group.label}
            className="grid gap-2 border-line border-b py-5 sm:grid-cols-[11rem_1fr] sm:gap-8"
          >
            <dt className="label sm:pt-1.5">{group.label}</dt>
            <dd>
              <TagRow items={group.items} />
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}
