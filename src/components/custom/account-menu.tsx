import type { ReactNode } from "react";
import {
  Logout2Icon as Logout2BoldDuotone,
  ShieldKeyholeIcon as ShieldKeyholeBoldDuotone,
  UsersGroupRoundedIcon as UsersGroupRoundedBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { ArrowRightUpIcon as ArrowRightUpLinear } from "@solar-icons/react/linear";
import { accountCenterOpener } from "@/lib/sign-out";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { ConfirmDialog } from "@/components/custom/confirm-dialog";
import { DefaultAvatar } from "@/components/custom/default-avatar";
import { useTheme } from "@/components/theme-provider";
import { useUILocale, useUILocaleTag } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface AccountMenuUser {
  name?: string;
  email?: string;
  picture?: string | null;
}

export interface AccountMenuItem {
  key?: string;
  label: string;
  icon?: ReactNode;
  onSelect: () => void;
  hidden?: boolean;
}

export interface AccountMenuProps {
  user: AccountMenuUser;
  items: AccountMenuItem[];
  onSignOut: () => void | Promise<void>;
  /**
   * Shows "Switch Account", and says that signing out covers all apps with Luix Passport.
   * Leave it out when there is only one account, as with a local sign-in.
   */
  onSwitchAccount?: () => void;
  /** Identity provider origin (e.g. `https://passport.example.com`) to show the Account Center link. */
  oidcOrigin?: string | null;
  /** Custom handler for opening the self-service Account Center (overrides `oidcOrigin`). */
  onManageAccount?: () => void;
  loadingAvatar?: boolean;
  menuAriaLabel?: string;
  profileAlt?: string;
  signOutLabel?: string;
  signOutTitle?: string;
  signOutMessage?: string;
  cancelText?: string;
  className?: string;
  contentClassName?: string;
}

export function AccountMenu({
  user,
  items,
  onSignOut,
  onSwitchAccount,
  oidcOrigin,
  onManageAccount,
  loadingAvatar = false,
  menuAriaLabel,
  profileAlt,
  signOutLabel,
  signOutTitle,
  signOutMessage,
  cancelText,
  className,
  contentClassName,
}: AccountMenuProps) {
  const locale = useUILocale().accountMenu;
  const { theme } = useTheme();
  const lang = useUILocaleTag();
  const visibleItems = items.filter((item) => !item.hidden);
  const handleManageAccount =
    onManageAccount ?? accountCenterOpener(oidcOrigin, { theme, lang });
  const resolvedMenuAriaLabel = menuAriaLabel ?? locale.menuAriaLabel;
  const resolvedProfileAlt = profileAlt ?? locale.profileAlt;
  const resolvedSignOutLabel = signOutLabel ?? locale.signOutLabel;
  const resolvedSignOutTitle = signOutTitle ?? locale.signOutTitle;
  const resolvedSignOutMessage = 
    signOutMessage ??
    (onSwitchAccount ? locale.signOutEverywhereMessage : locale.signOutMessage);
  const resolvedCancelText = cancelText ?? locale.cancelText;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={resolvedMenuAriaLabel}
          className={cn(
            "relative size-10 shrink-0 overflow-hidden rounded-full p-0 shadow-none hover:opacity-90 cursor-pointer",
            className,
          )}
        >
          {loadingAvatar ? (
            <Avatar className="size-10 ring-1 ring-border">
              <Skeleton className="h-full w-full" />
            </Avatar>
          ) : (
            <Avatar className="size-10 ring-1 ring-border">
              {user.picture ? (
                <img
                  src={user.picture}
                  alt={user.name || resolvedProfileAlt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <DefaultAvatar />
              )}
            </Avatar>
          )}
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent
        className={cn("w-48", contentClassName)}
        align="end"
        forceMount
      >
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1.5">
            {user.name && (
              <p className="text-sm font-medium leading-none truncate">
                {user.name}
              </p>
            )}
            {user.email && (
              <p className="text-xs leading-none text-muted-foreground truncate">
                {user.email}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {visibleItems.length > 0 && (
          <>
            <DropdownMenuGroup>
              {visibleItems.map((item) => (
                <DropdownMenuItem
                  key={item.key ?? item.label}
                  onSelect={item.onSelect}
                  className="cursor-pointer font-medium text-xs"
                >
                  {item.icon && (
                    <span className="mr-2 inline-flex shrink-0 text-primary">
                      {item.icon}
                    </span>
                  )}
                  <span className="truncate">{item.label}</span>
                </DropdownMenuItem>
              ))}
            </DropdownMenuGroup>
            <DropdownMenuSeparator />
          </>
        )}
        {handleManageAccount && (
          <DropdownMenuItem
            onSelect={handleManageAccount}
            className="cursor-pointer font-medium text-xs"
          >
            <ShieldKeyholeBoldDuotone
              size={16}
              className="mr-2 text-primary"
            />
            <span className="truncate">{locale.manageAccountLabel}</span>
            <ArrowRightUpLinear
              size={14}
              className="ml-auto shrink-0 text-muted-foreground"
            />
          </DropdownMenuItem>
        )}
        {onSwitchAccount && (
          <DropdownMenuItem
            onSelect={onSwitchAccount}
            className="cursor-pointer font-medium text-xs"
          >
            <UsersGroupRoundedBoldDuotone
              size={16}
              className="mr-2 text-primary"
            />
            <span className="truncate">{locale.switchAccountLabel}</span>
          </DropdownMenuItem>
        )}
        <ConfirmDialog
          title={resolvedSignOutTitle}
          message={resolvedSignOutMessage}
          onClickYes={onSignOut}
          variant="destructive"
          confirmText={resolvedSignOutLabel}
          cancelText={resolvedCancelText}
        >
          <DropdownMenuItem
            className="cursor-pointer font-medium text-xs text-rose-500 hover:text-rose-500 focus:text-rose-500"
            onSelect={(e) => e.preventDefault()}
          >
            <Logout2BoldDuotone size={16} className="mr-2 text-rose-500" />
            {resolvedSignOutLabel}
          </DropdownMenuItem>
        </ConfirmDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
