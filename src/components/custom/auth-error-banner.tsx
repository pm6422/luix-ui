import {
  DangerTriangleIcon as DangerTriangleBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { cn } from "@/lib/utils";

const DEFAULT_ERROR_MESSAGES: Record<string, string> = {
  account_disabled:
    "Your account is pending administrator approval or has been disabled.",
  authentication_failed:
    "Sign-in failed. Please try again or contact an administrator.",
};

export interface AuthErrorBannerProps {
  errorCode: string | null | undefined;
  messages?: Record<string, string>;
  fallbackMessage?: string;
  className?: string;
}

export function AuthErrorBanner({
  errorCode,
  messages,
  fallbackMessage = DEFAULT_ERROR_MESSAGES.authentication_failed,
  className,
}: AuthErrorBannerProps) {
  if (!errorCode) return null;

  const message =
    messages?.[errorCode] ??
    DEFAULT_ERROR_MESSAGES[errorCode] ??
    fallbackMessage;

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
