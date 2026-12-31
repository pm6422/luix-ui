import type { ComponentType, ReactNode } from "react";
import type { IconWeight } from "@phosphor-icons/react";
import { cn } from "@/lib/utils";

export interface EmptyStateProps {
  /** For an empty page or section; short lists inside a card or dialog have only the text. */
  icon?: ComponentType<{
    size?: number;
    weight?: IconWeight;
    className?: string;
  }>;
  /** What is missing, for example "No sessions yet." */
  children: ReactNode;
  /** For example a button that adds the first entry. */
  action?: ReactNode;
  className?: string;
}

/** Shown instead of a list without entries. */
export function EmptyState({
  icon: Icon,
  children,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-3 px-4 text-center text-muted-foreground",
        Icon ? "py-12 text-sm" : "py-6 text-xs",
        className,
      )}
    >
      {Icon && (
        <Icon size={36} weight="duotone" className="shrink-0 opacity-50" />
      )}
      <div className="max-w-md break-words">{children}</div>
      {action}
    </div>
  );
}
