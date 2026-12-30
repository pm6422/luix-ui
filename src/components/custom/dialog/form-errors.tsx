import {
  FieldError,
  FieldErrors,
  FieldValues,
  UseFormReturn,
} from "react-hook-form";
import {
  DangerTriangleIcon as DangerTriangleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface FormErrorsProps<T extends FieldValues> {
  form: UseFormReturn<T>;
  error?: FieldErrors;
  title?: string;
  fieldLabels?: Record<string, string>;
  className?: string;
}

const FormErrors = <T extends FieldValues>({
  form,
  error,
  title,
  fieldLabels,
  className,
}: FormErrorsProps<T>) => {
  const locale = useUILocale().formErrors;
  const resolvedTitle = title ?? locale.title;
  const formErrors =
    error && Object.keys(error).length > 0 ? error : form.formState.errors || {};
  const errorEntries = Object.entries(formErrors);

  if (errorEntries.length === 0) return null;

  const errorMessages: string[] = [];

  const extractMessages = (errs: unknown) => {
    if (typeof errs !== "object" || errs === null) return;
    Object.entries(errs as Record<string, unknown>).forEach(([key, val]) => {
      if (isFieldError(val)) {
        if (val.message) {
          errorMessages.push(
            formatErrorMessage(
              key,
              String(val.message),
              fieldLabels,
              locale.required,
            ),
          );
        }
      } else if (typeof val === "object" && val !== null) {
        extractMessages(val);
      }
    });
  };

  extractMessages(formErrors);

  if (errorMessages.length === 0) return null;

  return (
    <div
      role="alert"
      className={cn(
        "flex items-start gap-2.5 rounded-xl border border-destructive/40 bg-destructive/10 px-3.5 py-2.5 animate-in fade-in slide-in-from-top-2 duration-300",
        className,
      )}
    >
      <DangerTriangleBoldDuotone size={18} className="shrink-0 text-destructive" />
      <div className="min-w-0 flex-1 space-y-1">
        <h5 className="text-sm font-semibold leading-[18px] text-foreground">
          {resolvedTitle}
        </h5>
        <ul className="list-disc space-y-0.5 pl-4 text-xs leading-relaxed text-foreground/80 marker:text-destructive">
          {errorMessages.map((msg, index) => (
            <li key={index} className="break-words">
              {msg}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

function isFieldError(error: unknown): error is FieldError {
  return typeof error === "object" && error !== null && "message" in error;
}

function formatErrorMessage(
  key: string,
  message: string,
  fieldLabels: Record<string, string> | undefined,
  formatRequired: (field: string) => string,
): string {
  if (!key || !message) return message || "";

  if (message.toLowerCase() === "required") {
    const fieldLabel =
      fieldLabels?.[key] ??
      (key === "id"
        ? "ID"
        : key
            .replace(/([A-Z])/g, " $1")
            .replace(/_/g, " ")
            .trim()
            .replace(/^./, (str) => str.toUpperCase()));

    return formatRequired(fieldLabel);
  }

  return message;
}

export default FormErrors;
