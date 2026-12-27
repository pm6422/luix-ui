import type { ReactNode } from "react";
import {
  AltArrowRightIcon as AltArrowRightLinear,
} from "@solar-icons/react/linear";
import {
  Logout2Icon as Logout2BoldDuotone,
  UsersGroupRoundedIcon as UsersGroupRoundedBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { ConfirmDialog } from "@/components/custom/confirm-dialog";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface AccountHubGroupProps {
  title: string;
  children: ReactNode;
  className?: string;
}

export function AccountHubGroup({
  title,
  children,
  className,
}: AccountHubGroupProps) {
  return (
    <div
      className={cn(
        "w-full overflow-hidden rounded-2xl border border-border/30 bg-card/95 shadow-sm",
        className,
      )}
    >
      <div className="border-b border-border/20 bg-muted/20 px-3.5 py-2">
        <span className="text-[10px] font-black uppercase tracking-wider text-muted-foreground/70">
          {title}
        </span>
      </div>
      <div className="divide-y divide-border/20">{children}</div>
    </div>
  );
}

export interface AccountHubRowProps {
  title: string;
  description?: string;
  icon: ReactNode;
  iconClassName?: string;
  trailing?: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function AccountHubRow({
  title,
  description,
  icon,
  iconClassName,
  trailing,
  onClick,
  className,
}: AccountHubRowProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left transition-colors hover:bg-muted/20 active:bg-muted/40",
        className,
      )}
    >
      <div className="flex min-w-0 items-center gap-3">
        <div
          className={cn(
            "flex size-8 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary",
            iconClassName,
          )}
        >
          {icon}
        </div>
        <div className="flex min-w-0 flex-col">
          <span className="truncate text-xs font-bold text-foreground">
            {title}
          </span>
          {description && (
            <span className="truncate text-[10px] font-medium text-muted-foreground/70">
              {description}
            </span>
          )}
        </div>
      </div>
      <div className="flex shrink-0 items-center gap-2">
        {trailing}
        <AltArrowRightLinear
          size={14}
          className="text-muted-foreground/40 transition-colors group-hover:text-foreground"
        />
      </div>
    </button>
  );
}

export interface AccountHubSignOutProps {
  onSignOut: () => void | Promise<void>;
  /**
   * Adds a "Switch Account" row, and says that signing out covers all apps with Luix Passport.
   * Leave it out when there is only one account, as with a local sign-in.
   */
  onSwitchAccount?: () => void;
  className?: string;
}

/** The last card of an account hub: another account, or none. Asks before signing out. */
export function AccountHubSignOut({
  onSignOut,
  onSwitchAccount,
  className,
}: AccountHubSignOutProps) {
  const locale = useUILocale().accountMenu;

  return (
    <div
      className={cn(
        "w-full divide-y divide-border/20 overflow-hidden rounded-2xl border border-border/30 bg-card/95 shadow-sm",
        className,
      )}
    >
      {onSwitchAccount && (
        <AccountHubRow
          title={locale.switchAccountLabel}
          description={locale.switchAccountDescription}
          icon={<UsersGroupRoundedBoldDuotone size={18} />}
          onClick={onSwitchAccount}
        />
      )}
      <ConfirmDialog
        title={locale.signOutTitle}
        message={
          onSwitchAccount
            ? locale.signOutEverywhereMessage
            : locale.signOutMessage
        }
        onClickYes={onSignOut}
        variant="destructive"
        confirmText={locale.signOutLabel}
        cancelText={locale.cancelText}
      >
        <button
          type="button"
          className="flex w-full cursor-pointer items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-rose-500/10 active:bg-rose-500/20"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-rose-500/10 text-rose-500">
            <Logout2BoldDuotone size={18} />
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-xs font-bold text-rose-500">
              {locale.signOutLabel}
            </span>
            <span className="truncate text-[10px] font-medium text-muted-foreground/70">
              {locale.signOutDescription}
            </span>
          </span>
        </button>
      </ConfirmDialog>
    </div>
  );
}
