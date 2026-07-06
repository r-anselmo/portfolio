import { useCallback, useEffect, useRef } from "react";

const REDUCE_QUERY = "(prefers-reduced-motion: reduce)";

export function usePageWipe(opts?: { skipIntro?: boolean }) {
  const wipeRef = useRef<HTMLDivElement>(null);
  const skipIntro = opts?.skipIntro ?? false;

  useEffect(() => {
    const wipe = wipeRef.current;
    if (!wipe) return;
    const reduce = window.matchMedia(REDUCE_QUERY).matches;
    if (reduce || skipIntro) {
      wipe.style.display = "none";
      return;
    }
    let revealTimeout: ReturnType<typeof setTimeout>;
    let hideTimeout: ReturnType<typeof setTimeout>;
    const raf = requestAnimationFrame(() => {
      revealTimeout = setTimeout(() => {
        wipe.style.transition = "transform 720ms cubic-bezier(0.76,0,0.24,1)";
        wipe.style.transform = "translateY(-100%)";
        hideTimeout = setTimeout(() => {
          wipe.style.display = "none";
        }, 760);
      }, 240);
    });
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(revealTimeout);
      clearTimeout(hideTimeout);
    };
  }, [skipIntro]);

  const navigateWithWipe = useCallback((run: () => void) => {
    const wipe = wipeRef.current;
    const reduce = window.matchMedia(REDUCE_QUERY).matches;
    if (!wipe || reduce) {
      run();
      return;
    }
    wipe.style.display = "flex";
    wipe.style.transition = "none";
    wipe.style.transform = "translateY(100%)";
    requestAnimationFrame(() => {
      wipe.style.transition = "transform 620ms cubic-bezier(0.76,0,0.24,1)";
      wipe.style.transform = "translateY(0)";
    });
    setTimeout(run, 640);
  }, []);

  return { wipeRef, navigateWithWipe };
}
