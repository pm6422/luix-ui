import { useEffect, useLayoutEffect, useState } from "react";

/** Set before leaving the page, so that the next page load does not ask again. Holds the path to return to. */
const MARKER = "luix:silent-sign-in";

/** Whether the provider was already asked since the page opened, the session ended or the user returned. */
let handled = false;

function takeMarker(): string | null {
  try {
    const value = sessionStorage.getItem(MARKER);
    sessionStorage.removeItem(MARKER);
    return value;
  } catch {
    return null;
  }
}

/** Fails without storage, because asking the provider could then repeat forever. */
function setMarker(value: string): boolean {
  try {
    sessionStorage.setItem(MARKER, value);
    return true;
  } catch {
    return false;
  }
}

function isIOSStandalonePWA(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as Navigator & { standalone?: boolean }).standalone === true
  );
}

/** Prevents the next page load from asking the identity provider right after an explicit sign-out. */
export function skipNextSilentSignIn(): void {
  setMarker("");
}

function tryToSignIn(loginUrl: string): boolean {
  if (isIOSStandalonePWA()) return false;
  if (handled || document.hidden) return false;
  handled = true;
  if (takeMarker() !== null) return false;
  // The account was refused or something failed; asking again would only hide the message.
  if (new URLSearchParams(window.location.search).has("error")) return false;
  if (!setMarker(window.location.pathname + window.location.search)) {
    return false;
  }
  window.location.replace(
    `${loginUrl}${loginUrl.includes("?") ? "&" : "?"}prompt=none`,
  );
  return true;
}

/**
 * Signs in by itself when the identity provider already has a session, for example from another
 * application. It is asked when the page opens, when the session ends, and when the user returns to
 * the tab. If nobody is signed in there, the page appears as for a guest.
 *
 * @param signedIn undefined while it is not known, or on pages that should not ask
 * @param loginUrl undefined without an identity provider
 * @returns true while the browser is leaving the page; show a loading state then
 */
export function useSilentSignIn(
  signedIn: boolean | undefined,
  loginUrl: string | undefined,
): boolean {
  const [leaving, setLeaving] = useState(false);

  useLayoutEffect(() => {
    if (signedIn === undefined || !loginUrl) return;
    if (!signedIn) {
      if (tryToSignIn(loginUrl)) setLeaving(true);
      return;
    }
    handled = false;
    const path = takeMarker();
    if (path && path !== "/" && window.location.pathname === "/") {
      setLeaving(true);
      window.location.replace(window.location.origin + path);
    }
  }, [signedIn, loginUrl]);

  useEffect(() => {
    if (signedIn !== false || !loginUrl) return;
    const onVisibilityChange = () => {
      if (document.hidden) {
        handled = false;
      } else if (tryToSignIn(loginUrl)) {
        setLeaving(true);
      }
    };
    // The browser can bring back the page as it was when it left.
    const onPageShow = (event: PageTransitionEvent) => {
      if (event.persisted) {
        takeMarker();
        setLeaving(false);
      }
    };
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("pageshow", onPageShow);
    return () => {
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("pageshow", onPageShow);
    };
  }, [signedIn, loginUrl]);

  return leaving;
}
