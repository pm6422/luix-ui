import type { ReactNode } from "react";
import { CheckCircleIcon as CheckCircleBold } from "@solar-icons/react/bold";
import {
  choiceCardClass,
  choiceMarkClass,
  choiceTitleClass,
} from "@/components/custom/choice-cards";
import { useTheme, type Theme } from "@/components/theme-provider";
import { RadioGroupItem } from "@/components/custom/form-field/controls";
import { RadioGroup } from "@/components/ui/radio-group";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface ThemeAppearancePickerProps {
  title?: string;
  description?: string;
  labels?: {
    dark?: string;
    light?: string;
    system?: string;
  };
  /** `cards` looks like `RadioCards`; `framed` has a border around the selected preview. */
  variant?: "framed" | "cards";
  className?: string;
}

const THEME_OPTIONS: Array<{
  value: Theme;
  renderMockup: () => ReactNode;
}> = [
  {
    value: "dark",
    renderMockup: () => (
      <div className="w-full space-y-1.5 rounded-lg bg-slate-950 p-1 sm:space-y-2 sm:p-1.5 md:p-2">
        <div className="space-y-1.5 rounded-md bg-slate-800/90 p-1 shadow-xs sm:space-y-2 sm:p-1.5 md:p-2">
          <div className="h-1.5 w-3/5 rounded-full bg-slate-400 sm:h-2" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-400 sm:h-2" />
        </div>
        <div className="flex items-center space-x-1.5 rounded-md bg-slate-800/90 p-1 shadow-xs sm:space-x-2 sm:p-1.5 md:p-2">
          <div className="h-3 w-3 shrink-0 rounded-full bg-slate-400 sm:h-4 sm:w-4" />
          <div className="h-1.5 w-4/5 rounded-full bg-slate-400 sm:h-2" />
        </div>
      </div>
    ),
  },
  {
    value: "light",
    renderMockup: () => (
      <div className="w-full space-y-1.5 rounded-lg bg-[#ecedef] p-1 sm:space-y-2 sm:p-1.5 md:p-2">
        <div className="space-y-1.5 rounded-md bg-white p-1 shadow-xs sm:space-y-2 sm:p-1.5 md:p-2">
          <div className="h-1.5 w-3/5 rounded-full bg-[#ecedef] sm:h-2" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#ecedef] sm:h-2" />
        </div>
        <div className="flex items-center space-x-1.5 rounded-md bg-white p-1 shadow-xs sm:space-x-2 sm:p-1.5 md:p-2">
          <div className="h-3 w-3 shrink-0 rounded-full bg-[#ecedef] sm:h-4 sm:w-4" />
          <div className="h-1.5 w-4/5 rounded-full bg-[#ecedef] sm:h-2" />
        </div>
      </div>
    ),
  },
  {
    value: "system",
    renderMockup: () => (
      <div className="relative w-full space-y-1.5 overflow-hidden rounded-lg p-1 sm:space-y-2 sm:p-1.5 md:p-2">
        {/* One layer for both halves, so no light edge shines through next to the dark one. */}
        <div className="absolute inset-0 bg-[linear-gradient(to_bottom_right,#ecedef_calc(50%-0.5px),var(--color-slate-950)_calc(50%+0.5px))]" />
        <div className="relative space-y-1.5 sm:space-y-2">
          <div className="space-y-1.5 rounded-md bg-white/90 p-1 shadow-xs sm:space-y-2 sm:p-1.5 md:p-2 dark:bg-slate-800/90">
            <div className="h-1.5 w-3/5 rounded-full bg-gray-200 sm:h-2 dark:bg-slate-400" />
            <div className="h-1.5 w-4/5 rounded-full bg-gray-200 sm:h-2 dark:bg-slate-400" />
          </div>
          <div className="flex items-center space-x-1.5 rounded-md bg-slate-800/90 p-1 shadow-xs sm:space-x-2 sm:p-1.5 md:p-2">
            <div className="h-3 w-3 shrink-0 rounded-full bg-slate-400 sm:h-4 sm:w-4" />
            <div className="h-1.5 w-4/5 rounded-full bg-slate-400 sm:h-2" />
          </div>
        </div>
      </div>
    ),
  },
];

export function ThemeAppearancePicker({
  title,
  description,
  labels,
  variant = "framed",
  className,
}: ThemeAppearancePickerProps) {
  const { theme, setTheme } = useTheme();
  const locale = useUILocale().themeAppearancePicker;
  const resolvedTitle = title ?? locale.title;
  const resolvedDescription = description ?? locale.description;
  const optionLabels: Record<Theme, string> = {
    dark: labels?.dark ?? locale.dark,
    light: labels?.light ?? locale.light,
    system: labels?.system ?? locale.system,
  };

  if (variant === "cards") {
    return (
      <div className={cn("space-y-3", className)}>
        <div className="space-y-0.5">
          {resolvedTitle && (
            <div className="text-sm font-bold text-foreground">{resolvedTitle}</div>
          )}
          {resolvedDescription && (
            <p className="text-xs text-muted-foreground">{resolvedDescription}</p>
          )}
        </div>
        <RadioGroup
          value={theme}
          onValueChange={(next) => setTheme(next as Theme)}
          aria-label={resolvedTitle}
          className="max-w-lg grid-cols-3 gap-2 sm:gap-2.5"
        >
          {THEME_OPTIONS.map((option) => {
            const isSelected = theme === option.value;
            return (
              <label
                key={option.value}
                // The background of the "system" preview must not get the margin of `space-y`.
                className={cn(
                  "relative block p-2 sm:p-2.5 [&_.absolute]:m-0",
                  choiceCardClass(isSelected),
                )}
              >
                {option.renderMockup()}
                {/* On top of the preview, so its border has to be visible on light and dark. */}
                <RadioGroupItem
                  value={option.value}
                  className={cn(
                    choiceMarkClass(),
                    "absolute top-3.5 right-3.5 mt-0 border-slate-400 sm:top-5 sm:right-5",
                  )}
                />
                <span
                  className={cn(
                    "mt-2 block truncate text-center text-xs",
                    choiceTitleClass(isSelected),
                  )}
                >
                  {optionLabels[option.value]}
                </span>
              </label>
            );
          })}
        </RadioGroup>
      </div>
    );
  }

  return (
    <div className={cn("space-y-2", className)}>
      {resolvedTitle && <div className="text-sm font-semibold text-foreground">{resolvedTitle}</div>}
      {resolvedDescription && <p className="text-xs text-muted-foreground">{resolvedDescription}</p>}
      <div className="grid max-w-lg grid-cols-3 gap-2.5 pt-2 sm:gap-4 md:gap-6">
        {THEME_OPTIONS.map((option) => {
          const isSelected = theme === option.value;
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => setTheme(option.value)}
              aria-pressed={isSelected}
              className="group flex w-full cursor-pointer flex-col items-center text-left focus:outline-none"
            >
              <div
                className={cn(
                  "relative flex w-full items-center justify-center rounded-xl border p-1 transition-all duration-200 group-hover:scale-[1.02] group-active:scale-95",
                  isSelected
                    ? "border-foreground/70 bg-foreground/[0.04] shadow-xs ring-1 ring-foreground/40 dark:bg-foreground/[0.08]"
                    : "border-border/40 bg-card/40 hover:border-border/70 hover:bg-muted/20",
                )}
              >
                <div
                  className={cn(
                    "absolute -top-1.5 -right-1.5 z-10 flex size-5 items-center justify-center rounded-full transition-all duration-200",
                    isSelected
                      ? "ring-background bg-background scale-100 text-foreground opacity-100 shadow-xs ring-2"
                      : "pointer-events-none scale-0 opacity-0",
                  )}
                >
                  <CheckCircleBold size={18} />
                </div>
                {option.renderMockup()}
              </div>
              <span
                className={cn(
                  "mt-2.5 block text-center text-xs font-semibold tracking-tight transition-colors",
                  isSelected
                    ? "font-black text-foreground"
                    : "text-muted-foreground group-hover:text-foreground",
                )}
              >
                {optionLabels[option.value]}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
