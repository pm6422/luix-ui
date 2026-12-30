import type { ReactNode } from "react";
import type { BadgeTone } from "@/components/custom/status-badge";
import { Checkbox } from "@/components/ui/checkbox";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { cn } from "@/lib/utils";

/** The same names as for `StatusBadge`. */
export type ChoiceCardTone = BadgeTone;

export interface ChoiceCardOption<T extends string = string> {
  value: T;
  title: ReactNode;
  description?: ReactNode;
  icon?: ReactNode;
  /** Overrides the `tone` of the group for this card. */
  tone?: ChoiceCardTone;
  /** Overrides the `markTone` of the group for this card. */
  markTone?: ChoiceCardTone;
}

interface ChoiceCardsBaseProps<T extends string> {
  options: ReadonlyArray<ChoiceCardOption<T>>;
  ariaLabel: string;
  disabled?: boolean;
  /** The background of a selected card. Default: `neutral` (grey). */
  tone?: ChoiceCardTone;
  /** The colour of the mark of a selected card. Default: the same as `tone`; blue for `neutral`. */
  markTone?: ChoiceCardTone;
  className?: string;
}

export interface RadioCardsProps<
  T extends string,
> extends ChoiceCardsBaseProps<T> {
  /** Empty while nothing is selected. */
  value: T | "";
  onChange: (value: T) => void;
}

export interface CheckboxCardsProps<
  T extends string,
> extends ChoiceCardsBaseProps<T> {
  value: readonly T[];
  onChange: (value: T[]) => void;
}

const GRID = "grid grid-cols-1 gap-2.5 sm:grid-cols-2";

const SELECTED_CLASSES: Record<ChoiceCardTone, string> = {
  neutral: "bg-foreground/[0.1]",
  blue: "bg-blue-500/15 dark:bg-blue-500/20",
  emerald: "bg-emerald-500/15 dark:bg-emerald-500/20",
  amber: "bg-amber-500/15 dark:bg-amber-500/20",
  rose: "bg-rose-500/15 dark:bg-rose-500/20",
};

const BLUE_MARK =
  "data-[state=checked]:border-blue-500 data-[state=checked]:bg-blue-500 dark:data-[state=checked]:bg-blue-500";

const MARK_CLASSES: Record<ChoiceCardTone, string> = {
  neutral: BLUE_MARK,
  blue: BLUE_MARK,
  emerald:
    "data-[state=checked]:border-emerald-500 data-[state=checked]:bg-emerald-500 dark:data-[state=checked]:bg-emerald-500",
  amber:
    "data-[state=checked]:border-amber-500 data-[state=checked]:bg-amber-500 dark:data-[state=checked]:bg-amber-500",
  rose: "data-[state=checked]:border-rose-500 data-[state=checked]:bg-rose-500 dark:data-[state=checked]:bg-rose-500",
};

/** The dot or check mark; the default blue is the same in all apps, not the brand colour of one. */
export function choiceMarkClass(tone: ChoiceCardTone = "neutral") {
  return cn(
    "mt-0.5 cursor-pointer border-foreground/30 shadow-none data-[state=checked]:text-white [&_svg.lucide-circle]:fill-white",
    MARK_CLASSES[tone],
  );
}

/** The background of a card: no border, a stronger tint when selected. */
export function choiceCardClass(
  selected: boolean,
  tone: ChoiceCardTone = "neutral",
) {
  return cn(
    "group min-w-0 cursor-pointer rounded-xl transition-colors",
    selected
      ? SELECTED_CLASSES[tone]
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
  tone,
  children,
}: {
  option: ChoiceCardOption;
  selected: boolean;
  disabled?: boolean;
  tone?: ChoiceCardTone;
  children: ReactNode;
}) {
  return (
    <label
      className={cn(
        "flex items-start gap-3 p-3.5",
        choiceCardClass(selected, tone),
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
  tone,
  markTone,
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
          tone={option.tone ?? tone}
        >
          <RadioGroupItem
            value={option.value}
            className={choiceMarkClass(
              option.markTone ?? markTone ?? option.tone ?? tone,
            )}
          />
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
  tone,
  markTone,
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
            tone={option.tone ?? tone}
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
              className={choiceMarkClass(
                option.markTone ?? markTone ?? option.tone ?? tone,
              )}
            />
          </ChoiceCard>
        );
      })}
    </div>
  );
}
