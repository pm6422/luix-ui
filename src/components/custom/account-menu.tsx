import type { ReactNode } from "react";
import {
  Logout2Icon as Logout2BoldDuotone,
  UserIcon as UserBoldDuotone,
} from "@solar-icons/react/bold-duotone";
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
  loadingAvatar?: boolean;
  signOutLabel?: string;
  signOutTitle?: string;
  signOutMessage?: string;
  className?: string;
  contentClassName?: string;
}

export function AccountMenu({
  user,
  items,
  onSignOut,
  loadingAvatar = false,
  signOutLabel = "Sign Out",
  signOutTitle = "Sign Out?",
  signOutMessage = "Are you sure you want to log out from this account?",
  className,
  contentClassName,
}: AccountMenuProps) {
  const visibleItems = items.filter((item) => !item.hidden);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label="Account menu"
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
                  alt={user.name || "Profile"}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-muted">
                  <UserBoldDuotone
                    size={18}
                    className="text-muted-foreground"
                  />
                </div>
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
        <ConfirmDialog
          title={signOutTitle}
          message={signOutMessage}
          onClickYes={onSignOut}
          variant="destructive"
          confirmText={signOutLabel}
          cancelText="Cancel"
        >
          <DropdownMenuItem
            className="cursor-pointer font-medium text-xs text-rose-500 hover:text-rose-500 focus:text-rose-500"
            onSelect={(e) => e.preventDefault()}
          >
            <Logout2BoldDuotone size={16} className="mr-2 text-rose-500" />
            {signOutLabel}
          </DropdownMenuItem>
        </ConfirmDialog>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
