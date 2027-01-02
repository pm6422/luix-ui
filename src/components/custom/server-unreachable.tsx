import { Button } from "@/components/custom/button";
import { useUILocale } from "@/components/ui-locale-provider";

export interface ServerUnreachableProps {
  onRetry: () => void;
}

/** The whole page, shown when it is not even known whether somebody is signed in. */
export function ServerUnreachable({ onRetry }: ServerUnreachableProps) {
  const locale = useUILocale().serverUnreachable;

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 p-6 text-center">
      <p className="text-sm text-muted-foreground">{locale.message}</p>
      <Button variant="outline" onClick={onRetry}>
        {locale.retryLabel}
      </Button>
    </div>
  );
}
