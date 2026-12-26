import { useState, type ReactNode } from "react";
import {
  LetterIcon as LetterBoldDuotone,
  ShieldCheckIcon as ShieldCheckBoldDuotone,
  UserIcon as UserBoldDuotone,
  VerifiedCheckIcon as VerifiedCheckBoldDuotone,
} from "@solar-icons/react/bold-duotone";
import { Avatar } from "@/components/ui/avatar";
import { useUILocale } from "@/components/ui-locale-provider";
import { cn } from "@/lib/utils";

export interface AccountIdentityCardProps {
  name?: string | null;
  email?: string | null;
  picture?: string | null;
  isAdmin?: boolean;
  roleLabel?: string;
  authMode?: "oidc" | "local";
  oidcOrigin?: string | null;
  signedInWithLabel?: string;
  providerLabel?: string;
  providerIcon?: ReactNode;
  showProvider?: boolean;
  avatarSlot?: ReactNode;
  className?: string;
}

export function AccountIdentityCard({
  name,
  email,
  picture,
  isAdmin = false,
  roleLabel,
  authMode = "oidc",
  oidcOrigin,
  signedInWithLabel,
  providerLabel,
  providerIcon,
  showProvider = true,
  avatarSlot,
  className,
}: AccountIdentityCardProps) {
  const loc = useUILocale().displayPreferences;
  const [providerIconFailed, setProviderIconFailed] = useState(false);

  const isOidc = authMode === "oidc";
  const providerIconUrl =
    isOidc && oidcOrigin
      ? `${oidcOrigin}/assets/images/logos/logo-with-text.svg`
      : null;
  const showProviderLogo = Boolean(providerIconUrl && !providerIconFailed);
  const displayName = name?.trim() || email?.trim() || loc.profileAlt;
  const resolvedRoleLabel = roleLabel || (isAdmin ? loc.adminRole : loc.userRole);
  const resolvedSignedInWith = signedInWithLabel ?? loc.signedInWith;
  const resolvedProviderLabel =
    providerLabel || (isOidc ? "Luix Passport" : loc.localAccount);

  const provider = providerIcon ? (
    providerIcon
  ) : showProviderLogo && providerIconUrl ? (
    <img
      src={providerIconUrl}
      alt="Luix Passport"
      title={`${resolvedSignedInWith} Luix Passport`}
      draggable={false}
      referrerPolicy="no-referrer"
      onError={() => setProviderIconFailed(true)}
      className="h-3.5 w-auto shrink-0 select-none sm:h-7"
    />
  ) : (
    <span className="text-xs font-bold tracking-tight text-foreground sm:text-sm">
      {resolvedProviderLabel}
    </span>
  );

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-card p-4 shadow-xl sm:px-7 sm:py-6",
        className,
      )}
    >
      {/* Liquid Mesh Aurora (Option 4) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -left-12 h-48 w-64 rounded-full bg-foreground/5 blur-3xl"
      />
      {isOidc ? (
        <>
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 right-[22%] h-64 w-72 rounded-full bg-teal-400/15 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-8 h-64 w-80 rounded-full bg-emerald-500/20 blur-3xl"
          />
        </>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-8 h-64 w-80 rounded-full bg-foreground/5 blur-3xl"
        />
      )}

      <div className="relative flex items-center justify-between gap-5">
        {/* Left: Avatar & identity info */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4">
          <div className="relative shrink-0">
            {avatarSlot ?? (
              <Avatar className="size-14 bg-card shadow-lg sm:size-16">
                {picture ? (
                  <img
                    src={picture}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-muted">
                    <UserBoldDuotone
                      size={26}
                      className="text-muted-foreground"
                    />
                  </div>
                )}
              </Avatar>
            )}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-0.5 bottom-0.5 size-3.5 rounded-full bg-emerald-500 ring-2 ring-card"
            />
          </div>

          <div className="min-w-0 flex-1 space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="truncate text-base font-black tracking-tight text-foreground sm:text-lg">
                {displayName}
              </span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold tracking-wider uppercase",
                  isAdmin
                    ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                    : "bg-foreground/5 text-muted-foreground",
                )}
              >
                {isAdmin && (
                  <span className="inline-flex shrink-0 text-emerald-500">
                    <ShieldCheckBoldDuotone size={12} />
                  </span>
                )}
                {resolvedRoleLabel}
              </span>
            </div>

            {/* On mobile the provider shares this row with the email */}
            <div className="flex min-w-0 items-center gap-3">
              {email && (
                <div className="flex min-w-0 items-center gap-1.5 text-xs text-muted-foreground sm:text-sm">
                  <LetterBoldDuotone size={15} className="shrink-0 opacity-70" />
                  <span className="truncate">{email}</span>
                  {isOidc && (
                    <span
                      title={loc.verifiedByPassport}
                      className="inline-flex shrink-0 text-emerald-500"
                    >
                      <VerifiedCheckBoldDuotone size={15} />
                    </span>
                  )}
                </div>
              )}
              {showProvider && (
                <div className="ml-auto flex shrink-0 items-center sm:hidden">
                  <span className="sr-only">{resolvedSignedInWith}</span>
                  {provider}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right: provider on two right-aligned rows, desktop only */}
        {showProvider && (
          <div className="hidden shrink-0 flex-col items-end gap-1.5 sm:flex">
            <div className="flex items-center gap-1.5">
              {isOidc && (
                <span
                  aria-hidden="true"
                  className="size-1.5 rounded-full bg-emerald-500"
                />
              )}
              <span className="text-[10px] font-semibold leading-none tracking-widest text-muted-foreground/80 uppercase">
                {resolvedSignedInWith}
              </span>
            </div>

            {provider}
          </div>
        )}
      </div>
    </div>
  );
}
