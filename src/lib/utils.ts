import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/**
 * Merge Tailwind classes with conflict resolution.
 *
 * `clsx` handles conditionals; `twMerge` makes sure a later class actually
 * wins (`px-2 px-4` → `px-4`) instead of both landing in the DOM and letting
 * source order decide.
 */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/**
 * Format a date for display: `2025-04-01` → `Apr 2025`.
 * Uses a fixed locale so server and client always agree.
 */
export function formatMonth(iso: string): string {
  const [year, month] = iso.split("-");
  if (!year || !month) return iso;
  const date = new Date(Number(year), Number(month) - 1, 1);
  return date.toLocaleDateString("en-GB", { month: "short", year: "numeric" });
}

/**
 * Render a date range the way a CV does, with `Present` for open-ended roles.
 */
export function formatRange(start: string, end?: string | null): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : "Present"}`;
}

/**
 * Absolute URL for a site-relative path. Needed for canonical links, OG tags
 * and the sitemap, all of which reject relative URLs.
 */
export function absoluteUrl(baseUrl: string, path = "/"): string {
  return new URL(path, baseUrl).toString();
}
