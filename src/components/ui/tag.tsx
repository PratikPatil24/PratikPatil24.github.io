import { cn } from "@/lib/utils";

/** A single technology or keyword. Mono, bordered, deliberately unexciting. */
export function Tag({
  children,
  emphasis = false,
  className,
}: {
  children: React.ReactNode;
  emphasis?: boolean;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-chip border px-2 py-1 font-mono text-[11px] leading-none",
        emphasis
          ? "border-accent/30 bg-accent-soft text-accent"
          : "border-line text-ink-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}

export function TagRow({
  items,
  emphasis = false,
  className,
}: {
  items: readonly string[];
  emphasis?: boolean;
  className?: string;
}) {
  return (
    <ul className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <li key={item}>
          <Tag emphasis={emphasis}>{item}</Tag>
        </li>
      ))}
    </ul>
  );
}
