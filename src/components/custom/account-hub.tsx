import type { ReactNode } from "react";
import {
  AltArrowRightIcon as AltArrowRightLinear,
} from "@solar-icons/react/linear";
import { cn } from "@/lib/utils";

export interface AccountHubGroupProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function AccountHubGroup({
  title,
  children,
  className,
}: AccountHubGroupProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-border/30 bg-card/95 shadow-sm",
        className,
      )}
    >
      <div className="border-b border-border/20 bg-muted/20 px-3.5 py-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/70">
          {title}
        </span>
      </div>
      <div className="divide-y divide-border/20">{children}</div>
    </div>
  );
}

export interface AccountHubRowProps {
  title: string;
  description?: string;
  icon: ReactNode;
  iconClassName?: string;
  trailing?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function AccountHubRow({
  title,
  description,
  icon,
  iconClassName,
  trailing,
  onClick,
  className,
}: AccountHubRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-muted/20 active:bg-muted/40",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
            iconClassName,
          )}
        >
          {icon}
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xs font-bold text-foreground">
            {title}
          </span>
          {description && (
            <span className="truncate text-[10px] font-medium text-muted-foreground/70">
              {description}
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {trailing}
        <AltArrowRightLinear
          size={14}
          className="text-muted-foreground/40 transition-colors group-hover:text-foreground"
        />
      </div>
    </button>
  );
}
