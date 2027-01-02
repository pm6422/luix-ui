import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Button } from "@/components/custom/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

export const actionIconButtonClass =
  "h-8 w-8 p-0 rounded-xl bg-muted/45 text-muted-foreground hover:bg-muted/80 hover:text-foreground active:scale-95 transition-all cursor-pointer [&_svg]:!size-[18px]";

export interface ActionIconButtonProps
  extends Omit<ComponentPropsWithoutRef<typeof Button>, "size" | "variant"> {
  label: string;
  children: ReactNode;
}

export function ActionIconButton({
  label,
  children,
  className,
  ...props
}: ActionIconButtonProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button
          type="button"
          size="xs"
          variant="ghost"
          aria-label={label}
          className={cn(actionIconButtonClass, className)}
          {...props}
        >
          {children}
        </Button>
      </TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}

export interface ActionTooltipProps {
  label: string;
  children: ReactNode;
}

export function ActionTooltip({ label, children }: ActionTooltipProps) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <span className="inline-flex">{children}</span>
      </TooltipTrigger>
      <TooltipContent side="top" className="text-xs">
        {label}
      </TooltipContent>
    </Tooltip>
  );
}
