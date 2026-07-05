import { useEffect, useRef } from "react";

export function useScrollReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduce) return;

    el.style.transform = "translateY(115%)";
    el.style.transition = "transform 900ms cubic-bezier(0.16,1,0.3,1)";
    el.style.willChange = "transform";

    let io: IntersectionObserver | undefined;
    let fallback: ReturnType<typeof setTimeout> | undefined;
    const reveal = () => {
      el.style.transform = "translateY(0)";
      io?.unobserve(el);
      if (fallback) clearTimeout(fallback);
    };

    const raf = requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        io = new IntersectionObserver(
          ([entry]) => {
            if (entry.isIntersecting) reveal();
          },
          { threshold: 0.14, rootMargin: "0px 0px -8% 0px" },
        );
        io.observe(el);
        fallback = setTimeout(reveal, 1200);
      });
    });

    return () => {
      cancelAnimationFrame(raf);
      io?.disconnect();
      if (fallback) clearTimeout(fallback);
    };
  }, []);

  return ref;
}
