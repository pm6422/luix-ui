import type { ComponentProps } from "react";
import {
  Button as BaseButton,
  buttonVariants as baseButtonVariants,
} from "@/components/ui/button";
import { cn } from "@/lib/utils";

/*
 * The shadcn button with the look of the LuixTech apps. `index.ts` exports it under the original
 * name, so the file in `src/components/ui` can stay as shadcn delivers it.
 */

/** In dark mode the same tint as in `StatusBadge`, so that the red text stands out. */
const destructiveClassName =
  "dark:bg-destructive/15 dark:hover:bg-destructive/25";

type ButtonVariantOptions = NonNullable<
  Parameters<typeof baseButtonVariants>[0]
>;

export function buttonVariants({
  className,
  ...options
}: Omit<ButtonVariantOptions, "class"> = {}) {
  return cn(
    baseButtonVariants(options),
    options.variant === "destructive" && destructiveClassName,
    className,
  );
}

export function Button({
  variant,
  className,
  ...props
}: ComponentProps<typeof BaseButton>) {
  return (
    <BaseButton
      variant={variant}
      className={cn(
        variant === "destructive" && destructiveClassName,
        className,
      )}
      {...props}
    />
  );
}
