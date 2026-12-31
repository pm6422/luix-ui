import type { ComponentProps } from "react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export type BadgeTone = "emerald" | "amber" | "rose" | "blue" | "neutral";

const TONE_CLASSES: Record<BadgeTone, string> = {
  emerald: "bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-300",
  amber: "bg-amber-500/10 dark:bg-amber-500/20 text-amber-700 dark:text-amber-300",
  rose: "bg-rose-500/10 dark:bg-rose-500/20 text-rose-700 dark:text-rose-300",
  blue: "bg-blue-500/10 dark:bg-blue-500/20 text-blue-700 dark:text-blue-300",
  neutral: "bg-muted text-muted-foreground",
};

export interface StatusBadgeProps extends ComponentProps<"span"> {
  tone?: BadgeTone;
}

/**
 * A small label for a state, for example of a job. It passes on all other props, so it can be the
 * trigger of a dialog or tooltip.
 */
export function StatusBadge({
  tone = "neutral",
  className,
  ...props
}: StatusBadgeProps) {
  return (
    <Badge
      variant="ghost"
      className={cn(
        "inline-flex items-center gap-1 h-5 rounded-md border-0 px-1.5 py-0 text-[10px] font-bold uppercase tracking-wider shadow-none shrink-0 leading-none",
        TONE_CLASSES[tone],
        className,
      )}
      {...props}
    />
  );
}
