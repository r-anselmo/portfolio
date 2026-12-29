import { useEffect } from "react";
import type { RefObject } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/** O movimento da página de case: menos que na home, porque aqui se lê. */
export function useStoryMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const progress = root.querySelector<HTMLElement>(".prog")!;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const off = new AbortController();
    const on = { passive: true, signal: off.signal };
    if (!still) root.classList.add("mo");

    const entering = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (
            e.isIntersecting ||
            e.boundingClientRect.top < (e.rootBounds?.bottom ?? 0)
          ) {
            e.target.classList.add("in");
            entering.unobserve(e.target);
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    );
    root.querySelectorAll("[data-in]").forEach((e) => entering.observe(e));

    // O brilho de "carregando" só roda nas imagens perto da tela.
    const near = new IntersectionObserver(
      (es) =>
        es.forEach((e) =>
          e.target.toggleAttribute("data-near", e.isIntersecting),
        ),
      { rootMargin: "25% 0px" },
    );
    root.querySelectorAll(".sc").forEach((e) => near.observe(e));

    const panel = root.querySelector<HTMLElement>(".panel");
    const big = root.querySelector<HTMLElement>(".big");
    const words = [...root.querySelectorAll<HTMLElement>(".big span")];
    const cards = [...root.querySelectorAll<HTMLElement>(".spot > li")];
    let spot: { x: number; y: number } | null = null;
    let frame = 0;

    const draw = () => {
      frame = 0;
      const h = innerHeight;
      const max = document.documentElement.scrollHeight - h;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
      if (still) return;
      if (panel) {
        const b = panel.getBoundingClientRect();
        if (b.bottom > 0 && b.top < h)
          panel.style.setProperty(
            "--p",
            clamp((h - b.top) / Math.min(b.height, h)).toFixed(3),
          );
      }
      if (big) {
        const b = big.getBoundingClientRect();
        const read = (h * 0.85 - b.top) / (b.height + h * 0.25);
        words.forEach((s, i) =>
          s.classList.toggle("v", i / words.length < read),
        );
      }
      // No toque a luz dos cartões fica parada, no CSS.
      if (!mouse) return;
      const at = spot ?? {
        x: innerWidth * (0.5 + 0.42 * Math.sin(scrollY / 170)),
        y: h * 0.5,
      };
      cards.forEach((c) => {
        const b = c.getBoundingClientRect();
        if (b.bottom < 0 || b.top > h) return;
        c.style.setProperty("--sx", `${at.x - b.left}px`);
        c.style.setProperty("--sy", `${at.y - b.top}px`);
      });
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };
    addEventListener("scroll", ask, on);
    addEventListener("resize", ask, on);
    if (mouse && !still && panel) {
      const aim = (x: number, y: number) => {
        panel.style.setProperty("--mx", x.toFixed(3));
        panel.style.setProperty("--my", y.toFixed(3));
      };
      panel.addEventListener(
        "pointermove",
        (e) => {
          const b = panel.getBoundingClientRect();
          panel.classList.add("live");
          aim(
            ((e.clientX - b.left) / b.width) * 2 - 1,
            ((e.clientY - b.top) / b.height) * 2 - 1,
          );
        },
        on,
      );
      panel.addEventListener(
        "pointerleave",
        () => {
          panel.classList.remove("live");
          aim(0, 0);
        },
        on,
      );
    }
    if (mouse)
      addEventListener(
        "pointermove",
        (e) => {
          spot = { x: e.clientX, y: e.clientY };
          ask();
        },
        on,
      );
    ask();

    return () => {
      off.abort();
      entering.disconnect();
      near.disconnect();
      cancelAnimationFrame(frame);
      root.classList.remove("mo");
    };
  }, [ref]);
}
