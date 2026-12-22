import { useEffect } from "react";

/**
 * Locks the document behind a modal without changing layout width.
 *
 * `scrollbar-gutter: stable` (see index.css) keeps the gutter reserved, so
 * hiding the document scrollbar does not shift any content horizontally.
 * Multiple overlapping dialogs are reference-counted.
 */
let activeLocks = 0;

export function useScrollLock(active: boolean) {
  useEffect(() => {
    if (!active) return;

    const root = document.documentElement;
    if (activeLocks === 0) {
      root.classList.add("app-scroll-locked");
    }
    activeLocks += 1;

    return () => {
      activeLocks = Math.max(0, activeLocks - 1);
      if (activeLocks === 0) {
        root.classList.remove("app-scroll-locked");
      }
    };
  }, [active]);
}
