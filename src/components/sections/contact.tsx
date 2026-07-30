import { Action } from "@/components/ui/action";
import { BrandIcon } from "@/components/ui/icon";
import { site } from "@/content/site.config";

/**
 * One action, stated plainly.
 *
 * No contact form. A form on a static site needs a third-party endpoint, and
 * every one of them is a spam vector, a privacy question and something else to
 * keep alive. A mail link works on every device and never breaks.
 */
export function Contact() {
  const { email, availability, name } = site;

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-line border-t py-20 sm:py-28"
    >
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:gap-10">
        <span className="label shrink-0 pt-2 text-accent sm:w-24">05</span>

        <div className="max-w-3xl">
          <h2
            id="contact-heading"
            className="display-tight font-display font-semibold text-[clamp(2rem,5vw,3.5rem)]"
          >
            Let's talk about
            <span className="block text-accent">something hard.</span>
          </h2>

          <p className="mt-6 max-w-xl text-[17px] text-ink-muted leading-relaxed">
            {availability.available
              ? `${availability.label}. If you are building something where latency, reliability or retrieval quality actually matters, I would like to hear about it.`
              : `Not currently looking, but always happy to talk about retrieval, agents and systems that have to stay up.`}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Action href={`mailto:${email}`} external variant="primary">
              {email}
            </Action>
            {site.socials
              .filter((social) => social.icon !== "mail")
              .map((social) => (
                <Action key={social.label} href={social.href} external variant="outline">
                  <BrandIcon name={social.icon} className="size-4" />
                  {social.label}
                </Action>
              ))}
          </div>

          <p className="mt-10 font-mono text-[11px] text-ink-faint tracking-[0.06em]">
            {name.toUpperCase()} · USUALLY REPLIES WITHIN A DAY
          </p>
        </div>
      </div>
    </section>
  );
}
