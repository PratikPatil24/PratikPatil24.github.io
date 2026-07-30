import { site } from "@/content/site.config";
import { LocalTime } from "./local-time";

/**
 * The strip pinned to the bottom of the viewport.
 *
 * Borrowed wholesale from editor and terminal status lines, and it is the
 * single most distinctive element on the site: availability, what the owner is
 * working on right now, and the local time — always visible, never in the way.
 *
 * Hidden below `lg` because on a phone it would cost a fifth of the screen to
 * say something the contact section already says.
 */
export function StatusBar() {
  const { availability, location, timezone } = site;

  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 hidden lg:block">
      <div className="mx-auto max-w-[1400px] px-6 pb-4">
        <div className="pointer-events-auto flex items-center gap-6 rounded-panel border border-line bg-panel/85 px-4 py-2.5 font-mono text-[11px] text-ink-muted shadow-[0_16px_40px_-24px_rgb(0_0_0/0.5)] backdrop-blur-md">
          <span className="flex items-center gap-2">
            <span
              className={
                availability.available
                  ? "pulse-live size-1.5 rounded-full bg-live"
                  : "size-1.5 rounded-full bg-ink-faint"
              }
              aria-hidden="true"
            />
            <span className={availability.available ? "text-live" : ""}>
              {availability.label}
            </span>
          </span>

          <span className="h-3 w-px bg-line" aria-hidden="true" />

          <span className="flex min-w-0 items-center gap-2">
            <span className="text-ink-faint">NOW</span>
            <span className="truncate">{availability.current}</span>
          </span>

          <span className="ml-auto flex shrink-0 items-center gap-2">
            <span className="text-ink-faint">{location.toUpperCase()}</span>
            <LocalTime timezone={timezone} />
          </span>
        </div>
      </div>
    </div>
  );
}
