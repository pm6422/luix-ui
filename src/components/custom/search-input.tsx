import { useRef, type ComponentProps } from "react";
import { CloseCircleIcon as CloseCircleBold } from "@solar-icons/react/bold";
import { MagnifierIcon as MagnifierLinear } from "@solar-icons/react/linear";
import { Input } from "@/components/custom/form-field/controls";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface SearchInputProps
  extends Omit<ComponentProps<"input">, "value" | "onChange" | "type"> {
  value: string;
  onChange: (value: string) => void;
  /** For a search that runs on the server: called on Enter and when the text is cleared. */
  onSearch?: (value: string) => void;
  /** Label of the button that clears the text; translated by default. */
  clearLabel?: string;
  /** For the width; goes to the box around the field. */
  className?: string;
}

/** A search or filter field with a magnifier, and a button to clear it when it has text. */
export function SearchInput({
  value,
  onChange,
  onSearch,
  clearLabel,
  placeholder,
  className,
  onKeyDown,
  disabled,
  ...props
}: SearchInputProps) {
  const locale = useUILocale().simpleTable;
  const input = useRef<HTMLInputElement>(null);
  const text = placeholder ?? locale.searchPlaceholder;

  return (
    <div className={cn("relative w-full min-w-0", className)}>
      <MagnifierLinear
        size={16}
        className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-muted-foreground"
      />
      <Input
        ref={input}
        aria-label={text}
        autoCapitalize="none"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
        enterKeyHint="search"
        {...props}
        disabled={disabled}
        placeholder={text}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onKeyDown={(event) => {
          onKeyDown?.(event);
          // Enter also confirms a word in Chinese input methods.
          if (event.key === "Enter" && !event.nativeEvent.isComposing) {
            onSearch?.(value);
          }
        }}
        className={cn("h-9 pl-8 text-xs text-ellipsis", value && "pr-8")}
      />
      {value && !disabled && (
        <button
          type="button"
          aria-label={clearLabel ?? locale.clearSearchLabel}
          onClick={() => {
            onChange("");
            onSearch?.("");
            input.current?.focus();
          }}
          className="absolute top-0 right-0 inline-flex h-full w-8 cursor-pointer items-center justify-center rounded-md text-muted-foreground transition-colors hover:text-foreground"
        >
          <CloseCircleBold size={16} />
        </button>
      )}
    </div>
  );
}
