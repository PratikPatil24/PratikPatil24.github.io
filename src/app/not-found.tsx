import { Action } from "@/components/ui/action";
import { Panel } from "@/components/ui/panel";

/**
 * 404. Written in the same instrument voice as the rest of the site rather
 * than as an apology.
 */
export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center py-20">
      <Panel ticked label="HTTP 404" meta="ROUTE NOT FOUND" className="max-w-xl p-8">
        <h1 className="display-tight font-display font-semibold text-[clamp(2rem,6vw,3.25rem)]">
          Nothing is
          <span className="block text-accent">indexed here.</span>
        </h1>
        <p className="mt-5 text-[16px] text-ink-muted leading-relaxed">
          The page you asked for does not exist. It may have been renamed, or the link may
          have been wrong when it was written.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Action href="/" variant="primary">
            Back to the home page
          </Action>
          <Action href="/#work" variant="outline">
            See the work
          </Action>
        </div>
      </Panel>
    </div>
  );
}
