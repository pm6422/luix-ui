import { skipNextSilentSignIn } from "@/hooks/use-silent-sign-in";
import { switchAccountUrl } from "@/lib/sign-in-url";

/** Signs out with a form, because the identity provider may answer with a redirect to its own page. */
export function signOut(): void {
  skipNextSilentSignIn();
  const form = document.createElement("form");
  form.method = "POST";
  form.action = "/api/auth/logout";
  document.body.appendChild(form);
  form.submit();
}

/**
 * Leads to the sign-in form, whoever is signed in. The current account stays until that is done.
 * Nothing without an identity provider.
 */
export function accountSwitcher(
  loginUrl: string | null,
): (() => void) | undefined {
  if (!loginUrl) return undefined;
  return () => window.location.assign(switchAccountUrl(loginUrl));
}
