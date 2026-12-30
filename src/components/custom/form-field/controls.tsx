import type { ComponentProps } from "react";
import { formControlClassName } from "@/components/custom/form-field/control-styles";
import { Checkbox as BaseCheckbox } from "@/components/ui/checkbox";
import {
  ContextMenuCheckboxItem as BaseContextMenuCheckboxItem,
  ContextMenuRadioItem as BaseContextMenuRadioItem,
} from "@/components/ui/context-menu";
import {
  DropdownMenuCheckboxItem as BaseDropdownMenuCheckboxItem,
  DropdownMenuRadioItem as BaseDropdownMenuRadioItem,
} from "@/components/ui/dropdown-menu";
import { Input as BaseInput } from "@/components/ui/input";
import { RadioGroupItem as BaseRadioGroupItem } from "@/components/ui/radio-group";
import {
  SelectItem as BaseSelectItem,
  SelectTrigger as BaseSelectTrigger,
} from "@/components/ui/select";
import { Switch as BaseSwitch } from "@/components/ui/switch";
import { Textarea as BaseTextarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

/*
 * The shadcn components with the look of the LuixTech apps. `index.ts` exports these under the
 * original names, so the files in `src/components/ui` can stay as shadcn delivers them.
 */

export function Input({ className, ...props }: ComponentProps<typeof BaseInput>) {
  return <BaseInput className={cn(formControlClassName, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<typeof BaseTextarea>) {
  return <BaseTextarea className={cn(formControlClassName, className)} {...props} />;
}

export function SelectTrigger({ className, ...props }: ComponentProps<typeof BaseSelectTrigger>) {
  return <BaseSelectTrigger className={cn(formControlClassName, className)} {...props} />;
}

/** Blue when selected, with a dash instead of the check mark for `indeterminate`. */
export function Checkbox({ className, ...props }: ComponentProps<typeof BaseCheckbox>) {
  return (
    <BaseCheckbox
      className={cn(
        "data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:text-white dark:data-[state=checked]:bg-blue-500",
        "data-[state=indeterminate]:grid data-[state=indeterminate]:place-content-center data-[state=indeterminate]:border-blue-500 data-[state=indeterminate]:bg-blue-500 dark:data-[state=indeterminate]:bg-blue-500",
        "data-[state=indeterminate]:before:h-0.5 data-[state=indeterminate]:before:w-2 data-[state=indeterminate]:before:rounded-full data-[state=indeterminate]:before:bg-white data-[state=indeterminate]:[&>span]:hidden",
        className,
      )}
      {...props}
    />
  );
}

export function RadioGroupItem({ className, ...props }: ComponentProps<typeof BaseRadioGroupItem>) {
  return (
    <BaseRadioGroupItem
      className={cn(
        "data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:text-white dark:data-[state=checked]:bg-blue-500 [&_svg]:fill-white",
        className,
      )}
      {...props}
    />
  );
}

export function Switch({ className, ...props }: ComponentProps<typeof BaseSwitch>) {
  return (
    <BaseSwitch
      className={cn(
        "data-[state=checked]:bg-blue-500 dark:data-[state=checked]:[&>span]:bg-white",
        className,
      )}
      {...props}
    />
  );
}

export function SelectItem({ className, ...props }: ComponentProps<typeof BaseSelectItem>) {
  return (
    <BaseSelectItem
      className={cn("[&_[data-slot=select-item-indicator]_svg.lucide]:text-blue-500", className)}
      {...props}
    />
  );
}

// The first `span` of a menu item holds the check mark or the dot.
const MENU_MARK = "[&>span:first-child]:text-blue-500";

export function DropdownMenuCheckboxItem({
  className,
  ...props
}: ComponentProps<typeof BaseDropdownMenuCheckboxItem>) {
  return <BaseDropdownMenuCheckboxItem className={cn(MENU_MARK, className)} {...props} />;
}

export function DropdownMenuRadioItem({
  className,
  ...props
}: ComponentProps<typeof BaseDropdownMenuRadioItem>) {
  return <BaseDropdownMenuRadioItem className={cn(MENU_MARK, className)} {...props} />;
}

export function ContextMenuCheckboxItem({
  className,
  ...props
}: ComponentProps<typeof BaseContextMenuCheckboxItem>) {
  return <BaseContextMenuCheckboxItem className={cn(MENU_MARK, className)} {...props} />;
}

export function ContextMenuRadioItem({
  className,
  ...props
}: ComponentProps<typeof BaseContextMenuRadioItem>) {
  return <BaseContextMenuRadioItem className={cn(MENU_MARK, className)} {...props} />;
}
