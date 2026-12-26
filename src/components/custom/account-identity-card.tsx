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

  return (
    <div
      className={cn(
        "relative overflow-hidden rounded-2xl bg-gradient-to-br from-muted/70 via-card p-4 shadow-xl sm:px-7 sm:py-6 dark:from-card/95 dark:via-card/80",
        isOidc
          ? "to-emerald-500/10 dark:to-emerald-950/40"
          : "to-muted/50 dark:to-background/95",
        className,
      )}
    >
      {/* 45° fine brushed titanium texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(-45deg,rgba(15,23,42,0.022)_0px,rgba(15,23,42,0.022)_1px,transparent_1px,transparent_3px)] dark:bg-[repeating-linear-gradient(-45deg,rgba(255,255,255,0.018)_0px,rgba(255,255,255,0.018)_1px,transparent_1px,transparent_3px)]"
      />

      {/* Diagonal metallic specular sheen band */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-0",
          isOidc
            ? "bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.75)_46%,rgba(16,185,129,0.09)_56%,transparent_76%)] dark:bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.065)_46%,rgba(52,211,153,0.08)_54%,transparent_74%)]"
            : "bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.65)_48%,transparent_74%)] dark:bg-[linear-gradient(112deg,transparent_22%,rgba(255,255,255,0.06)_48%,transparent_74%)]",
        )}
      />

      {/* Restrained right-side emerald ambient glow */}
      {isOidc && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 -right-14 h-56 w-64 rounded-full bg-emerald-500/15 blur-3xl"
        />
      )}

      <div className="relative flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        {/* Left: Avatar & identity info */}
        <div className="flex min-w-0 items-center gap-4">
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

          <div className="min-w-0 space-y-1.5">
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
          </div>
        </div>

        {/* Right: Mobile bottom-right compact single-row stamp; desktop 2-row right-aligned */}
        {showProvider && (
          <div className="flex flex-row items-center justify-end gap-2 sm:shrink-0 sm:flex-col sm:items-end sm:gap-1.5">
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

            {providerIcon ? (
              providerIcon
            ) : showProviderLogo && providerIconUrl ? (
              <img
                src={providerIconUrl}
                alt="Luix Passport"
                title={`${resolvedSignedInWith} Luix Passport`}
                draggable={false}
                referrerPolicy="no-referrer"
                onError={() => setProviderIconFailed(true)}
                className="h-4 w-auto shrink-0 select-none sm:h-7"
              />
            ) : (
              <span className="text-xs font-bold tracking-tight text-foreground sm:text-sm">
                {resolvedProviderLabel}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
