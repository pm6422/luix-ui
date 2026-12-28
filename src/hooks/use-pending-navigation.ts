import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { isIOSStandalone } from "@/lib/ios-standalone";

/** Slightly longer than the fade in tokens.css, so that the page is fully hidden before leaving. */
const FADE_MS = 200;
/** Makes the page usable again if the navigation was cancelled, as no event reports that. */
const RESTORE_MS = 10_000;

export interface PendingNavigation {
  /** Stays false in an app on the iOS home screen, where the whole page is hidden instead. */
  pending: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}

function setPageHidden(hidden: boolean): void {
  document.documentElement.toggleAttribute("data-leaving", hidden);
}

/**
 * Tracks a full-page link navigation so Sign In links can show immediate loading feedback
 * and prevent double clicks, while resetting cleanly when returning via browser Back / bfcache.
 *
 * In an app on the iOS home screen, iOS adds browser bars as soon as the sign-in leaves the site,
 * while the old page is still visible. Its height and safe areas change and its content would jump,
 * so there the page fades out before it is left.
 */
export function usePendingNavigation(): PendingNavigation {
  const [pending, setPending] = useState(false);
  const leaving = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    leaving.current = false;
    setPageHidden(false);
    setPending(false);
  }, []);

  useEffect(() => {
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pageshow", reset);
      window.clearTimeout(timer.current);
      if (leaving.current) setPageHidden(false);
      leaving.current = false;
    };
  }, [reset]);

  const onNavigate = useCallback(
    (event: MouseEvent<HTMLAnchorElement>) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }
      if (leaving.current) {
        event.preventDefault();
        return;
      }
      leaving.current = true;
      if (!isIOSStandalone()) {
        setPending(true);
        timer.current = window.setTimeout(reset, RESTORE_MS);
        return;
      }
      event.preventDefault();
      const { href } = event.currentTarget;
      setPageHidden(true);
      timer.current = window.setTimeout(() => {
        timer.current = window.setTimeout(reset, RESTORE_MS);
        window.location.assign(href);
      }, FADE_MS);
    },
    [reset],
  );

  return { pending, onNavigate };
}
