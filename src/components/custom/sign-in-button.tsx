import { useUILocale } from "@/components/ui-locale-provider";
import type { PendingNavigation } from "@/hooks/use-pending-navigation";
import { cn } from "@/lib/utils";

export interface SignInButtonProps extends PendingNavigation {
  /** The address of the sign-in, see `signInUrl`. */
  href: string;
  className?: string;
}

/**
 * The small sign-in link at the top of a start page. The loading state comes from
 * `usePendingNavigation` of the page, so that it can share it with the large link below the logo.
 */
export function SignInButton({
  href,
  pending,
  onNavigate,
  className,
}: SignInButtonProps) {
  const locale = useUILocale().signInButton;

  return (
    <a
      href={href}
      onClick={onNavigate}
      aria-busy={pending}
      className={cn(
        "inline-flex h-9 shrink-0 items-center justify-center gap-1.5 rounded-full bg-secondary/80 px-4 text-xs font-semibold tracking-tight whitespace-nowrap text-secondary-foreground transition-all duration-200 hover:bg-secondary active:scale-95",
        className,
        pending && "pointer-events-none opacity-80",
      )}
    >
      {pending && (
        <span
          aria-hidden="true"
          className="size-3.5 animate-spin rounded-full border-2 border-current border-t-transparent"
        />
      )}
      {pending ? locale.pendingLabel : locale.label}
    </a>
  );
}
