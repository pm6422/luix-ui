import { useCallback, useEffect, useRef, useState } from "react";

const SHOWN_FOR = 1500;

/** Remembers for a moment that something was copied, to show the green check mark. */
export function useCopied() {
  const [copied, setCopied] = useState<string | null>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** The key tells several values apart, for example those of a list. */
  const showCopied = useCallback((key = "copied") => {
    window.clearTimeout(timer.current);
    setCopied(key);
    timer.current = window.setTimeout(() => setCopied(null), SHOWN_FOR);
  }, []);

  return { copied, showCopied };
}
