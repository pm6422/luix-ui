import { leavePage } from "@/lib/leave-page";
import { skipNextSilentSignIn } from "@/hooks/use-silent-sign-in";
import {
  accountCenterUrl,
  switchAccountUrl,
  type AccountCenterSection,
} from "@/lib/sign-in-url";

/** Signs out with a form, because the identity provider may answer with a redirect to its own page. */
export function signOut(): void {
  leavePage(() => {
    skipNextSilentSignIn();
    const form = document.createElement("form");
    form.method = "POST";
    form.action = "/api/auth/logout";
    document.body.appendChild(form);
    form.submit();
  });
}

/**
 * Leads to the sign-in form, whoever is signed in. The current account stays until that is done.
 * Nothing without an identity provider.
 */
export function accountSwitcher(
  loginUrl: string | null,
): (() => void) | undefined {
  if (!loginUrl) return undefined;
  return () => leavePage(switchAccountUrl(loginUrl));
}

/**
 * Opens the identity provider's self-service Account Center in the current window, capturing
 * `window.location.href` at click time as `return_to`. Nothing without an identity provider origin.
 */
export function accountCenterOpener(
  oidcOrigin: string | null | undefined,
  section?: AccountCenterSection,
): (() => void) | undefined {
  if (!oidcOrigin?.trim()) return undefined;
  return () => {
    const url = accountCenterUrl(oidcOrigin, { section });
    if (url) leavePage(url);
  };
}
