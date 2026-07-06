import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";

export function useHorizontalScroll() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [isFlat, setIsFlat] = useState(true);

  useEffect(() => {
    const evaluateFlat = () => {
      const reduce = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const narrow = window.matchMedia("(max-width: 900px)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      setIsFlat(reduce || narrow || coarse);
    };
    evaluateFlat();
    window.addEventListener("resize", evaluateFlat);
    return () => window.removeEventListener("resize", evaluateFlat);
  }, []);

  useEffect(() => {
    if (isFlat) return;
    const measure = () => {
      if (!trackRef.current) return;
      const extra = trackRef.current.scrollWidth - window.innerWidth;
      setTravel(Math.max(0, extra));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 400);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [isFlat]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const barWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return { outerRef, trackRef, x, barWidth, travel, isFlat };
}
