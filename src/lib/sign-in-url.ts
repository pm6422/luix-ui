/** Errors after which the same account would only be refused again. */
const REFUSED = new Set(["access_denied", "account_disabled"]);

/** The address that asks for an account, even if somebody is signed in to the identity provider. */
export function switchAccountUrl(loginUrl: string): string {
  return `${loginUrl}${loginUrl.includes("?") ? "&" : "?"}prompt=login`;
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
