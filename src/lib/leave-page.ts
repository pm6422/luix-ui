import { isIOSStandalone } from "@/lib/ios-standalone";

/** Slightly longer than the fade in tokens.css, so that the page is fully hidden before leaving. */
const FADE_MS = 200;
/** Makes the page usable again if the navigation was cancelled, as no event reports that. */
export const RESTORE_MS = 10_000;

let timer: number | undefined;

/** Shows the page again, and stays on it if it is still fading out. */
export function cancelLeaving(): void {
  window.clearTimeout(timer);
  timer = undefined;
  window.removeEventListener("pageshow", cancelLeaving);
  document.documentElement.removeAttribute("data-leaving");
}

/**
 * Leaves for the identity provider or another site, by address or by a function that starts the navigation.
 *
 * In an app on the iOS home screen, iOS adds browser bars as soon as the site is left, while the old page is still
 * visible. Its height and safe areas change and its content would jump, so there the page fades out first.
 */
export function leavePage(target: string | (() => void)): void {
  const go =
    typeof target === "string"
      ? () => window.location.assign(target)
      : target;
  if (!isIOSStandalone()) {
    go();
    return;
  }
  if (timer !== undefined) return;
  document.documentElement.setAttribute("data-leaving", "");
  // The browser can bring back the page as it was when it left.
  window.addEventListener("pageshow", cancelLeaving);
  timer = window.setTimeout(() => {
    timer = window.setTimeout(cancelLeaving, RESTORE_MS);
    go();
  }, FADE_MS);
}
