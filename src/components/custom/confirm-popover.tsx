import { Button } from "@/components/custom/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useUILocale } from "@/components/ui-locale-provider";
import React from "react";

type Props = {
  children: React.ReactNode;
  message: string;
  onClickYes: () => void;
  onClickNo?: () => void;
  showNoButton?: boolean;
  confirmText?: string;
  cancelText?: string;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export const ConfirmPopover = ({
  children,
  message,
  onClickYes,
  onClickNo,
  showNoButton = true,
  confirmText,
  cancelText,
  open,
  onOpenChange,
}: Props) => {
  const locale = useUILocale().confirmPopover;

  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger asChild>{children}</PopoverTrigger>
      <PopoverContent className="max-w-[300px] p-4">
        <p className="text-sm">{message}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {showNoButton && onClickNo && (
            <Button
              className="flex-1 min-w-[100px]"
              variant="secondary"
              size="sm"
              onClick={onClickNo}
            >
              {cancelText ?? locale.cancelText}
            </Button>
          )}
          <Button
            className="flex-1 min-w-[100px]"
            variant="destructive"
            size="sm"
            onClick={onClickYes}
          >
            {confirmText ?? locale.confirmText}
          </Button>
        </div>
      </PopoverContent>
    </Popover>
  );
};
