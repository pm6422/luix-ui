import type { ReactNode } from "react";
import {
  DangerTriangleIcon as DangerTriangleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { cn } from "@/lib/utils";

/** The red box of `FormError` and `FormErrors`; its border matches the one of invalid fields. */
export function FormErrorBox({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 text-red-700 dark:text-red-400 animate-in fade-in slide-in-from-top-2 duration-300",
        className,
      )}
    >
      <DangerTriangleBoldDuotone size={18} className="shrink-0 text-destructive" />
      <div className="min-w-0 flex-1 space-y-1">{children}</div>
    </div>
  );
}

export interface FormErrorProps {
  /** Nothing is shown without a message. */
  message?: string | null;
  className?: string;
}

/** One error message at the top of a form, for example the answer of the server. */
export function FormError({ message, className }: FormErrorProps) {
  if (!message) return null;
  return (
    <FormErrorBox className={className}>
      <p className="text-xs leading-[18px] break-words whitespace-pre-wrap">
        {message}
      </p>
    </FormErrorBox>
  );
}
