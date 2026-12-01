import type { ReactNode } from "react";
import { Separator } from "@/components/ui/separator";
import { BackButton } from "@/components/custom/back-button";
import { cn } from "@/lib/utils";

export interface PageHeaderProps {
  title: string;
  description?: string;
  badge?: ReactNode;
  actions?: ReactNode;
  onBack?: () => void;
  backMobileOnly?: boolean;
  showSeparator?: boolean;
  className?: string;
}

export function PageHeader({
  title,
  description,
  badge,
  actions,
  onBack,
  backMobileOnly = false,
  showSeparator = false,
  className,
}: PageHeaderProps) {
  return (
    <div className={cn("space-y-4", className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h1 className="text-xl sm:text-2xl font-black tracking-tight text-foreground truncate">
              {title}
            </h1>
            {badge}
          </div>
          {description && (
            <p className="text-xs sm:text-sm text-muted-foreground">
              {description}
            </p>
          )}
        </div>
        {(actions || onBack) && (
          <div className="flex items-center gap-2 shrink-0">
            {actions}
            {onBack && (
              <BackButton
                variant="icon"
                onClick={onBack}
                className={cn("shrink-0", backMobileOnly && "md:hidden")}
              />
            )}
          </div>
        )}
      </div>
      {showSeparator && <Separator />}
    </div>
  );
}
