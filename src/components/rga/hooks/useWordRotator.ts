import { useEffect, useRef, useState } from "react";

export function useWordRotator(words: string[]) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const reduceRef = useRef(false);

  useEffect(() => {
    reduceRef.current = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduceRef.current || words.length <= 1) return;

    const interval = setInterval(() => {
      setPhase("out");
      const outTimeout = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("in");
        requestAnimationFrame(() => setPhase("idle"));
      }, 380);
      return () => clearTimeout(outTimeout);
    }, 2200);

    return () => clearInterval(interval);
  }, [words.length]);

  return { word: words[index] ?? "", phase };
}
