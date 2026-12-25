import {
  DangerTriangleIcon as DangerTriangleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface AuthErrorBannerProps {
  errorCode: string | null | undefined;
  messages?: Record<string, string>;
  fallbackMessage?: string;
  className?: string;
}

export function AuthErrorBanner({
  errorCode,
  messages,
  fallbackMessage,
  className,
}: AuthErrorBannerProps) {
  const locale = useUILocale().authErrorBanner;
  if (!errorCode) return null;

  const defaults: Record<string, string> = {
    account_disabled: locale.accountDisabled,
    authentication_failed: locale.authenticationFailed,
  };

  const message =
    messages?.[errorCode] ??
    defaults[errorCode] ??
    fallbackMessage ??
    locale.authenticationFailed;

  return (
    <div
      role="alert"
      className={cn(
        "flex max-w-md items-center gap-2 rounded-full border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-xs font-bold text-rose-600 backdrop-blur-md dark:text-rose-300",
        className,
      )}
    >
      <DangerTriangleBoldDuotone
        size={15}
        className="shrink-0 text-rose-500"
      />
      <span>{message}</span>
    </div>
  );
}
