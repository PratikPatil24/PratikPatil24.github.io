"use client";

import { useEffect, useState } from "react";

/**
 * A live clock in the site owner's timezone.
 *
 * Small detail, disproportionate effect: it is the one element on a static
 * page that is unambiguously *now*, which makes the whole site read as
 * maintained. It also tells a recruiter in another timezone something they
 * actually want to know.
 *
 * Renders nothing until mounted — the server cannot know the current second,
 * and a hydration mismatch on every page load is not worth a clock.
 */
export function LocalTime({ timezone }: { timezone: string }) {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: timezone,
      }).format(new Date());

    setTime(format());
    const id = setInterval(() => setTime(format()), 10_000);
    return () => clearInterval(id);
  }, [timezone]);

  // `suppressHydrationWarning` covers the one render where server and client
  // legitimately differ; the width is reserved so nothing jumps.
  return (
    <span className="tabular inline-block min-w-[5ch]" suppressHydrationWarning>
      {time ?? "--:--"}
    </span>
  );
}
