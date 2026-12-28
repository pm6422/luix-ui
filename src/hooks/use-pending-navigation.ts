import { useCallback, useEffect, useState, type MouseEvent } from "react";

export interface PendingNavigation {
  pending: boolean;
  onNavigate: (event: MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Tracks a full-page link navigation so Sign In links can show immediate loading feedback
 * and prevent double clicks, while resetting cleanly when returning via browser Back / bfcache.
 */
export function usePendingNavigation(): PendingNavigation {
  const [pending, setPending] = useState(false);

  useEffect(() => {
    const onPageShow = () => setPending(false);
    window.addEventListener("pageshow", onPageShow);
    return () => window.removeEventListener("pageshow", onPageShow);
  }, []);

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
      if (pending) {
        event.preventDefault();
        return;
      }
      setPending(true);
    },
    [pending],
  );

  return { pending, onNavigate };
}
