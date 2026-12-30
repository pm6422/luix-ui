import type { ReactNode } from "react";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

export interface ChoiceCardOption<T extends string = string> {
  value: T;
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
}

interface ChoiceCardsBaseProps<T extends string> {
  options: ReadonlyArray<ChoiceCardOption<T>>;
  ariaLabel: string;
  disabled?: boolean;
  className?: string;
}

export interface RadioCardsProps<T extends string> extends ChoiceCardsBaseProps<T> {
  /** Empty while nothing is selected. */
  value: T | "";
  onChange: (value: T) => void;
}

export interface CheckboxCardsProps<T extends string> extends ChoiceCardsBaseProps<T> {
  value: readonly T[];
  onChange: (value: T[]) => void;
}

const GRID = "grid grid-cols-1 gap-2.5 sm:grid-cols-2";

/** The dot or check mark; the blue is the same in all apps, not the brand colour of one. */
export const choiceMarkClass =
  "mt-0.5 cursor-pointer border-foreground/30 shadow-none data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500 data-[state=checked]:text-white dark:data-[state=checked]:bg-blue-500 [&_svg.lucide-circle]:fill-white";

/** The background of a card: no border, a stronger tint when selected. */
export function choiceCardClass(selected: boolean) {
  return cn(
    "group min-w-0 cursor-pointer rounded-xl transition-colors",
    selected
      ? "bg-foreground/[0.1]"
      : "bg-foreground/[0.03] hover:bg-foreground/[0.06]",
  );
}

/** The title of a card. */
export function choiceTitleClass(selected: boolean) {
  return cn(
    "font-semibold transition-colors",
    selected
      ? "text-foreground"
      : "text-foreground/70 group-hover:text-foreground",
  );
}

function ChoiceCard({
  option,
  selected,
  disabled,
  children,
}: {
  option: ChoiceCardOption;
  selected: boolean;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex items-start gap-3 p-3.5",
        choiceCardClass(selected),
        disabled && "pointer-events-none opacity-60",
      )}
    >
      {option.icon && (
        <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-background/80">
          {option.icon}
        </span>
      )}
      <span className="min-w-0 flex-1 space-y-0.5">
        <span className={cn("block text-sm", choiceTitleClass(selected))}>
          {option.title}
        </span>
        {option.description && (
          <span className="block text-xs leading-relaxed text-muted-foreground">
            {option.description}
          </span>
        )}
      </span>
      {children}
    </label>
  );
}

/** Cards of which exactly one can be selected. */
export function RadioCards<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled,
  className,
}: RadioCardsProps<T>) {
  return (
    <RadioGroup
      value={value}
      onValueChange={(next) => onChange(next as T)}
      disabled={disabled}
      aria-label={ariaLabel}
      className={cn(GRID, className)}
    >
      {options.map((option) => (
        <ChoiceCard
          key={option.value}
          option={option}
          selected={option.value === value}
          disabled={disabled}
        >
          <RadioGroupItem value={option.value} className={choiceMarkClass} />
        </ChoiceCard>
      ))}
    </RadioGroup>
  );
}

/** Cards of which any number can be selected; the values keep the order of the options. */
export function CheckboxCards<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  disabled,
  className,
}: CheckboxCardsProps<T>) {
  return (
    <div role="group" aria-label={ariaLabel} className={cn(GRID, className)}>
      {options.map((option) => {
        const selected = value.includes(option.value);
        return (
          <ChoiceCard
            key={option.value}
            option={option}
            selected={selected}
            disabled={disabled}
          >
            <Checkbox
              checked={selected}
              disabled={disabled}
              onCheckedChange={(checked) =>
                onChange(
                  options
                    .map((item) => item.value)
                    .filter((item) =>
                      item === option.value
                        ? checked === true
                        : value.includes(item),
                    ),
                )
              }
              className={choiceMarkClass}
            />
          </ChoiceCard>
        );
      })}
    </div>
  );
}
