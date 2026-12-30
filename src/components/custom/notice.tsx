import type { ReactNode } from "react";
import {
  CheckCircleIcon as CheckCircleBold,
  DangerTriangleIcon as DangerTriangleBold,
  InfoCircleIcon as InfoCircleBold,
} from "@solar-icons/react/bold";
import { cn } from "@/lib/utils";

export type NoticeTone = "blue" | "emerald" | "amber" | "rose";

const TONES = {
  blue: {
    box: "border-blue-500/20 bg-blue-500/10 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
    icon: "text-blue-500",
    Icon: InfoCircleBold,
  },
  emerald: {
    box: "border-emerald-500/20 bg-emerald-500/10 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
    icon: "text-emerald-500",
    Icon: CheckCircleBold,
  },
  amber: {
    box: "border-amber-500/20 bg-amber-500/10 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    icon: "text-amber-500",
    Icon: DangerTriangleBold,
  },
  rose: {
    box: "border-rose-500/20 bg-rose-500/10 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
    icon: "text-rose-500",
    Icon: DangerTriangleBold,
  },
};

export interface NoticeProps {
  /** `blue` explains, `emerald` is a success, `amber` a warning and `rose` an error. */
  tone?: NoticeTone;
  title?: ReactNode;
  children?: ReactNode;
  /** For example a button; on the right, on phones below the text. */
  action?: ReactNode;
  className?: string;
}

/** A message inside a page or dialog. */
export function Notice({
  tone = "blue",
  title,
  children,
  action,
  className,
}: NoticeProps) {
  const { box, icon, Icon } = TONES[tone];
  return (
    <div
      role={tone === "rose" ? "alert" : undefined}
      className={cn(
        "flex flex-col gap-2.5 rounded-xl border-[0.5px] px-3.5 py-2.5 sm:flex-row sm:items-center",
        box,
        className,
      )}
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <Icon size={18} className={cn("shrink-0", icon)} />
        <div className="min-w-0 flex-1 space-y-1">
          {title && (
            <div className="text-sm font-semibold leading-[18px]">
              {title}
            </div>
          )}
          {children && (
            <div className="text-xs leading-[18px] font-medium break-words">
              {children}
            </div>
          )}
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
