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

    let outTimeout: ReturnType<typeof setTimeout>;
    const interval = setInterval(() => {
      setPhase("out");
      outTimeout = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("in");
        requestAnimationFrame(() => setPhase("idle"));
      }, 380);
    }, 2200);

    return () => {
      clearInterval(interval);
      clearTimeout(outTimeout);
    };
  }, [words.length]);

  return { word: words[index] ?? "", phase };
}
