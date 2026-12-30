import { useCallback, useEffect, useRef, useState, type MouseEvent } from "react";
import { isIOSStandalone } from "@/lib/ios-standalone";
import { cancelLeaving, leavePage, RESTORE_MS } from "@/lib/leave-page";

export interface PendingNavigation {
  /** Stays false in an app on the iOS home screen, where the whole page is hidden instead. */
  pending: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Tracks a full-page link navigation so Sign In links can show immediate loading feedback
 * and prevent double clicks, while resetting cleanly when returning via browser Back / bfcache.
 *
 * In an app on the iOS home screen the page fades out instead, see `leavePage`.
 */
export function usePendingNavigation(): PendingNavigation {
  const [pending, setPending] = useState(false);
  const leaving = useRef(false);
  const timer = useRef<number | undefined>(undefined);

  const reset = useCallback(() => {
    window.clearTimeout(timer.current);
    leaving.current = false;
    setPending(false);
  }, []);

  useEffect(() => {
    window.addEventListener("pageshow", reset);
    return () => {
      window.removeEventListener("pageshow", reset);
      window.clearTimeout(timer.current);
      if (leaving.current) cancelLeaving();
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
      timer.current = window.setTimeout(reset, RESTORE_MS);
      if (isIOSStandalone()) {
        event.preventDefault();
        leavePage(event.currentTarget.href);
      } else {
        setPending(true);
      }
    },
    [reset],
  );

  return { pending, onNavigate };
}
