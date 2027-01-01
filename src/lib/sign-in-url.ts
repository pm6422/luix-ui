import { getActiveTheme, type Theme } from "@/components/theme-provider";

/** Errors after which the same account would only be refused again. */
const REFUSED = new Set(["access_denied", "account_disabled"]);

/** Adds the theme and language of the application, so that the sign-in page looks the same. */
function withAppearance(loginUrl: string, prompt?: string): string {
  if (!loginUrl) return loginUrl;
  const params = new URLSearchParams();
  if (prompt) params.set("prompt", prompt);
  const theme = inferTheme();
  const lang = inferDocumentLang();
  if (theme) params.set("theme", theme);
  if (lang) params.set("lang", lang);
  const query = params.toString();
  if (!query) return loginUrl;
  return `${loginUrl}${loginUrl.includes("?") ? "&" : "?"}${query}`;
}

/** The address that asks for an account, even if somebody is signed in to the identity provider. */
export function switchAccountUrl(loginUrl: string): string {
  return withAppearance(loginUrl, "login");
}

export type AccountCenterSection = "profile" | "security" | "sessions";

export interface AccountCenterUrlOptions {
  section?: AccountCenterSection;
  returnTo?: string;
  theme?: Theme;
  lang?: string;
}

function inferTheme(): Theme | undefined {
  const active = getActiveTheme();
  if (active) return active;
  if (typeof document === "undefined") return undefined;
  const { classList } = document.documentElement;
  if (classList.contains("dark")) return "dark";
  if (classList.contains("light")) return "light";
  return undefined;
}

function inferDocumentLang(): string | undefined {
  if (typeof document === "undefined") return undefined;
  const lang = document.documentElement.lang.trim();
  return lang || undefined;
}

/**
 * The address of the self-service Account Center hosted by the identity provider.
 * Defaults `returnTo` to the current browser URL so the user can return to the originating page,
 * and propagates the active `theme` and `lang` preferences.
 */
export function accountCenterUrl(
  oidcOrigin: string | null | undefined,
  options?: AccountCenterUrlOptions,
): string | undefined {
  const origin = oidcOrigin?.trim().replace(/\/+$/, "");
  if (!origin) return undefined;
  const section = options?.section ?? "profile";
  const base = `${origin}/account/${section}`;
  const returnTo =
    options?.returnTo ??
    (typeof window !== "undefined" ? window.location.href : undefined);
  const theme = options?.theme ?? inferTheme();
  const lang = options?.lang?.trim() || inferDocumentLang();
  const params = new URLSearchParams();
  if (returnTo) params.set("return_to", returnTo);
  if (theme) params.set("theme", theme);
  if (lang) params.set("lang", lang);
  const query = params.toString();
  return query ? `${base}?${query}` : base;
}

/**
 * The address of a sign-in button. It uses the account that is signed in to the identity
 * provider, unless the application has just refused that account. It also carries the theme and
 * language of the application, like `accountCenterUrl`.
 */
export function signInUrl(loginUrl: string, errorCode?: string | null): string {
  return errorCode && REFUSED.has(errorCode)
    ? switchAccountUrl(loginUrl)
    : withAppearance(loginUrl);
}
