import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { CheckCircleIcon as CheckCircleBoldDuotone } from "@solar-icons/react/bold-duotone";
import { CopyIcon as CopyLinear } from "@solar-icons/react/linear";
import { toast } from "sonner";
import { ActionIconButton } from "@/components/custom/action-icon-button";
import { Button } from "@/components/ui/button";
import { useUILocale } from "@/components/ui-locale-provider";
import { useCopied } from "@/hooks/use-copied";
import { copyText } from "@/lib/clipboard";
import { cn } from "@/lib/utils";

export interface CopyStatusIconProps {
  copied: boolean;
  size?: number;
  className?: string;
}

/** The copy icon, or a green check mark after copying. For own buttons, together with `useCopied`. */
export function CopyStatusIcon({
  copied,
  size = 16,
  className,
}: CopyStatusIconProps) {
  return copied ? (
    <CheckCircleBoldDuotone
      size={size}
      className={cn("shrink-0", className, "text-emerald-500!")}
    />
  ) : (
    <CopyLinear size={size} className={cn("shrink-0", className)} />
  );
}

export interface CopyButtonProps
  extends Omit<ComponentPropsWithoutRef<typeof Button>, "value" | "onClick" | "asChild"> {
  /** The text, or a function that loads it. Nothing is copied when it returns an empty text or null. */
  value: string | (() => Promise<string | null>);
  /** Tooltip of the icon button; translated by default. */
  label?: string;
  /** Shown after copying; translated by default. */
  successMessage?: string;
  /** Replaces the way of copying. Returns whether it worked. */
  copy?: (value: string) => Promise<boolean>;
  /** With a text it is a normal button with an icon, otherwise only an icon. */
  children?: ReactNode;
}

/** Copies a text, and shows a green check mark for a moment. */
export function CopyButton({
  value,
  label,
  successMessage,
  copy = copyText,
  children,
  className,
  variant = "secondary",
  size,
  ...props
}: CopyButtonProps) {
  const locale = useUILocale().copyButton;
  const { copied, showCopied } = useCopied();

  const handleClick = async () => {
    const text = typeof value === "string" ? value : await value();
    if (!text) return;
    if (await copy(text)) {
      showCopied();
      toast.success(successMessage ?? locale.copied);
    } else {
      toast.error(locale.failed);
    }
  };

  if (children) {
    return (
      <Button
        type="button"
        variant={variant}
        size={size}
        aria-label={label}
        title={label}
        {...props}
        onClick={() => void handleClick()}
        className={className}
      >
        <CopyStatusIcon copied={copied !== null} />
        {children}
      </Button>
    );
  }
  return (
    <ActionIconButton
      label={label ?? locale.label}
      {...props}
      onClick={() => void handleClick()}
      className={cn("size-7", className)}
    >
      <CopyStatusIcon copied={copied !== null} />
    </ActionIconButton>
  );
}
