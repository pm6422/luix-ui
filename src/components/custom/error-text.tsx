import { Button } from "@/components/custom/button";
import { useUILocale } from "@/components/ui-locale-provider";
import { getErrorMessage } from "@/lib/handle-error";

export interface ErrorTextProps {
  error: unknown;
  /** Adds a button that loads the data again. */
  onRetry?: () => void;
}

/** Shown instead of content that could not be loaded. */
export function ErrorText({ error, onRetry }: ErrorTextProps) {
  const locale = useUILocale().errorText;

  return (
    <div role="alert" className="space-y-3 p-4">
      <p className="text-sm break-words whitespace-pre-wrap text-rose-500">
        {getErrorMessage(error, locale.message)}
      </p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry}>
          {locale.retryLabel}
        </Button>
      )}
    </div>
  );
}
