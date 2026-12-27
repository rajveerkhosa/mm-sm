import { cn } from "@/lib/utils";

/**
 * The small uppercase line that sits above a section heading.
 *
 * It exists as a component so every section uses the identical treatment —
 * these were previously hand-written per section in gold with a dashed rule,
 * which is the detail that made the page read as novelty rather than
 * restrained. Neutral, consistent, and quiet enough that the heading below it
 * does the work.
 */
export function SectionLabel({
  children,
  onImage = false,
  className,
}: {
  children: React.ReactNode;
  /** Sitting over a photograph rather than the flat page ground. */
  onImage?: boolean;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "text-[0.7rem] font-semibold uppercase tracking-[0.24em]",
        onImage
          ? "text-white/80 [text-shadow:0_1px_4px_rgb(0_0_0/0.7)]"
          : "text-tandoor-muted",
        className,
      )}
    >
      {children}
    </p>
  );
}
