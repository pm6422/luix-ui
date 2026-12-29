/** Errors after which the same account would only be refused again. */
const REFUSED = new Set(["access_denied", "account_disabled"]);

/** The address that asks for an account, even if somebody is signed in to the identity provider. */
export function switchAccountUrl(loginUrl: string): string {
  return `${loginUrl}${loginUrl.includes("?") ? "&" : "?"}prompt=login`;
}

export type AccountCenterSection = "profile" | "security" | "sessions";

/**
 * The address of the self-service Account Center hosted by the identity provider.
 * Defaults `returnTo` to the current browser URL so the user can return to the originating page.
 */
export function accountCenterUrl(
  oidcOrigin: string | null | undefined,
  options?: { section?: AccountCenterSection; returnTo?: string },
): string | undefined {
  const origin = oidcOrigin?.trim().replace(/\/+$/, "");
  if (!origin) return undefined;
  const section = options?.section ?? "profile";
  const returnTo =
    options?.returnTo ??
    (typeof window !== "undefined" ? window.location.href : undefined);
  const base = `${origin}/account/${section}`;
  if (!returnTo) return base;
  return `${base}?return_to=${encodeURIComponent(returnTo)}`;
}

/**
 * The address of a sign-in button. It uses the account that is signed in to the identity
 * provider, unless the application has just refused that account.
 */
export function signInUrl(loginUrl: string, errorCode?: string | null): string {
  return errorCode && REFUSED.has(errorCode)
    ? switchAccountUrl(loginUrl)
    : loginUrl;
}
