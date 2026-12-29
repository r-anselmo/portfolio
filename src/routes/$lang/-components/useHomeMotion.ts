import { useEffect } from "react";
import type { RefObject } from "react";

const clamp = (n: number) => Math.min(1, Math.max(0, n));

/**
 * Todo o movimento da home ligado à rolagem e ao cursor.
 *
 * Os estados escondidos do CSS só valem com a classe `mo`, que entra aqui: sem
 * script, ou com movimento reduzido, a página aparece inteira e parada.
 */
export function useHomeMotion(ref: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const all = <T extends HTMLElement>(s: string) => [
      ...root.querySelectorAll<T>(s),
    ];
    const one = (s: string) => root.querySelector<HTMLElement>(s)!;
    const progress = one(".prog");
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const off = new AbortController();
    const on = { passive: true, signal: off.signal };
    const observers: IntersectionObserver[] = [];

    const setProgress = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
    };

    if (still) {
      setProgress();
      addEventListener("scroll", setProgress, on);
      return () => off.abort();
    }

    root.classList.add("mo");

    // Entradas: cada bloco aparece uma vez, inclusive o que já passou da tela.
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
    all("[data-in]").forEach((e) => entering.observe(e));
    observers.push(entering);

    // No toque não existe hover: o item no meio da tela é o que acende.
    if (!mouse) {
      const middle = new IntersectionObserver(
        (es) =>
          es.forEach((e) => e.target.classList.toggle("on", e.isIntersecting)),
        { rootMargin: "-44% 0px -50% 0px" },
      );
      all(".more li").forEach((e) => middle.observe(e));
      observers.push(middle);
    }

    // Luz do retrato: acende na chegada e depois segue o cursor ou a rolagem.
    const face = one(".face");
    const light = { x: 88, y: 2, r: 0 };
    const rest = () => ({ x: innerWidth < 900 ? 38 : 30, y: 40, r: 1 });
    let aim = rest();
    const paintFace = () => {
      face.style.setProperty("--lx", `${light.x.toFixed(2)}%`);
      face.style.setProperty("--ly", `${light.y.toFixed(2)}%`);
      face.style.setProperty("--lr", light.r.toFixed(3));
    };
    paintFace();

    const run = one(".run");
    const runs = all(".run div");
    const cards = all(".card");
    const big = one(".big");
    const words = all(".big span");
    const path = one(".xp");
    const groups = all(".spot");
    let spot: { x: number; y: number } | null = null;

    let frame = 0;
    const draw = () => {
      frame = 0;
      const h = innerHeight;
      const w = innerWidth;
      const y = scrollY;
      setProgress();

      if (y < h) {
        let far = 0;
        for (const k of ["x", "y"] as const) {
          light[k] += (aim[k] - light[k]) * 0.055;
          far += Math.abs(aim[k] - light[k]);
        }
        light.r += (aim.r - light.r) * 0.035;
        far += Math.abs(aim.r - light.r) * 40;
        paintFace();
        face.style.transform = `translateY(${y * 0.12}px)`;
        if (far > 0.4) ask();
      }

      const t = (h - run.getBoundingClientRect().top) / h;
      if (t > -0.2 && t < 1.6)
        runs.forEach((r, i) => {
          // No meio da tela, uma cópia da frase fica inteira e centralizada.
          const copy = r.children[i ? 5 : 1] as HTMLElement;
          const middle = w / 2 - (copy.offsetLeft + copy.offsetWidth / 2);
          const m = w * 0.55 * (t - 0.5);
          r.style.transform = `translateX(${middle + (i ? m : -m)}px)`;
        });

      cards.forEach((c, i) => {
        const box = c.getBoundingClientRect();
        if (box.top < h && box.bottom > 0)
          c.style.setProperty(
            "--p",
            clamp((h - box.top) / (h * 0.8)).toFixed(3),
          );
        const next = cards[i + 1];
        if (!next || getComputedStyle(c).position !== "sticky") return;
        const d = clamp(
          1.1 - next.getBoundingClientRect().top / c.offsetHeight,
        );
        c.style.scale = String(1 - d * 0.07);
      });

      const b = big.getBoundingClientRect();
      const read = (h * 0.85 - b.top) / (b.height + h * 0.25);
      words.forEach((s, i) => s.classList.toggle("v", i / words.length < read));

      const p = path.getBoundingClientRect();
      path.style.setProperty(
        "--p",
        clamp((h * 0.72 - p.top) / p.height).toFixed(3),
      );

      // Uma luz só, vista por cada cartão do grupo (a ideia vem da Norn).
      const at = spot ?? {
        x: w * (0.5 + 0.42 * Math.sin(y / 170)),
        y: h * 0.5,
      };
      groups.forEach((g) => {
        const gb = g.getBoundingClientRect();
        if (gb.bottom < 0 || gb.top > h) return;
        [...g.children].forEach((c) => {
          const cb = c.getBoundingClientRect();
          (c as HTMLElement).style.setProperty("--sx", `${at.x - cb.left}px`);
          (c as HTMLElement).style.setProperty("--sy", `${at.y - cb.top}px`);
        });
      });
    };
    const ask = () => {
      if (!frame) frame = requestAnimationFrame(draw);
    };

    addEventListener(
      "scroll",
      () => {
        if (!mouse) {
          const k = clamp(scrollY / innerHeight);
          aim = { ...rest(), x: rest().x + k * 40, y: 40 + k * 20 };
        }
        ask();
      },
      on,
    );
    addEventListener("resize", ask, on);
    const hero = one(".hero");
    hero.addEventListener(
      "pointermove",
      (e) => {
        const b = face.getBoundingClientRect();
        aim = {
          x: Math.min(
            105,
            Math.max(-5, ((e.clientX - b.left) / b.width) * 100),
          ),
          y: Math.min(95, Math.max(-5, ((e.clientY - b.top) / b.height) * 100)),
          r: 1,
        };
        ask();
      },
      on,
    );
    hero.addEventListener(
      "pointerleave",
      () => {
        aim = rest();
        ask();
      },
      on,
    );

    if (mouse) {
      addEventListener(
        "pointermove",
        (e) => {
          spot = { x: e.clientX, y: e.clientY };
          ask();
        },
        on,
      );
      cards.forEach((c) => {
        c.addEventListener(
          "pointermove",
          (e) => {
            const b = c.getBoundingClientRect();
            c.style.setProperty(
              "--ry",
              `${(((e.clientX - b.left) / b.width - 0.5) * 9).toFixed(2)}deg`,
            );
            c.style.setProperty(
              "--rx",
              `${((0.5 - (e.clientY - b.top) / b.height) * 7).toFixed(2)}deg`,
            );
          },
          on,
        );
        c.addEventListener(
          "pointerleave",
          () => {
            c.style.setProperty("--rx", "0deg");
            c.style.setProperty("--ry", "0deg");
          },
          on,
        );
      });
    }
    ask();

    return () => {
      off.abort();
      observers.forEach((o) => o.disconnect());
      cancelAnimationFrame(frame);
      root.classList.remove("mo");
    };
  }, [ref]);
}
