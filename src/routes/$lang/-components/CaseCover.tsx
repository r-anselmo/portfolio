import { useEffect, useRef, useState } from "react";
import { COVERS, smallCover } from "@/data/cases/covers";
import { css } from "./parts";

const BASE = import.meta.env.BASE_URL;

const FIRST = 600;
const EACH = 1800;

/**
 * A capa de um case: o mesmo aparelho, no mesmo lugar, sobre a cor dele.
 * Com o mouse (ou o foco) no link em volta, o aparelho segue o cursor e as
 * telas passam. No toque isso acontece uma vez, quando a capa chega ao meio.
 */
export function CaseCover({ slug }: { slug: string }) {
  const { device, screens } = COVERS[slug];
  // Com duas telas, a que sai seria a próxima a entrar: repetir resolve.
  const list = screens.length === 2 ? [...screens, ...screens] : screens;
  const size = list.length;
  const root = useRef<HTMLSpanElement>(null);
  // As outras telas só são baixadas quando a capa entra em destaque.
  const [armed, setArmed] = useState(false);
  const [at, setAt] = useState({ now: 0, from: 0, live: false });

  useEffect(() => {
    const cover = root.current!;
    const link = cover.closest("a")!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const mouse = matchMedia("(hover: hover) and (pointer: fine)").matches;
    const off = new AbortController();
    const listen = { passive: true, signal: off.signal };
    let timer = 0;

    const aim = (x: number, y: number) => {
      cover.style.setProperty("--mx", x.toFixed(3));
      cover.style.setProperty("--my", y.toFixed(3));
    };
    const start = () => {
      if (timer) return;
      setArmed(true);
      cover.classList.add("live");
      let turns = 0;
      const tick = () => {
        const ready = [...cover.querySelectorAll("img")].every(
          (img) => img.complete && img.naturalWidth,
        );
        if (ready && size > 1) {
          turns++;
          setAt(({ now }) => ({
            now: (now + 1) % size,
            from: now,
            live: true,
          }));
        }
        if (mouse || turns < size) timer = window.setTimeout(tick, EACH);
      };
      timer = window.setTimeout(tick, FIRST);
    };
    const stop = () => {
      clearTimeout(timer);
      timer = 0;
      cover.classList.remove("live");
      aim(0, 0);
      setAt(({ now }) => ({ now: 0, from: now, live: false }));
    };

    let middle: IntersectionObserver | undefined;
    if (mouse) {
      link.addEventListener("pointerenter", start, listen);
      link.addEventListener("pointerleave", stop, listen);
      link.addEventListener(
        "pointermove",
        (e) => {
          const b = link.getBoundingClientRect();
          aim(
            ((e.clientX - b.left) / b.width) * 2 - 1,
            ((e.clientY - b.top) / b.height) * 2 - 1,
          );
        },
        listen,
      );
    } else {
      middle = new IntersectionObserver(
        ([e]) => (e.isIntersecting ? start() : stop()),
        { rootMargin: "-45% 0px -45% 0px" },
      );
      middle.observe(cover);
    }
    link.addEventListener(
      "focus",
      () => link.matches(":focus-visible") && start(),
      listen,
    );
    link.addEventListener("blur", stop, listen);
    return () => {
      off.abort();
      middle?.disconnect();
      clearTimeout(timer);
    };
  }, [size]);

  const state = (i: number) => {
    if (i === at.now) return at.live ? "now" : "now still";
    if (i === at.from) return at.live ? "old" : "out";
    return undefined;
  };
  // O aparelho de trás começa uma tela à frente.
  const screen = (shift: number) => (
    <span className="mk-scr">
      {list.map((_, i) => {
        if (i > 0 && !armed) return null;
        const file = list[(i + shift) % size];
        return (
          <picture key={i}>
            <source
              media="(max-width: 899px)"
              srcSet={`${BASE}cases/${slug}/${smallCover(file)}`}
            />
            <img
              className={state(i)}
              src={`${BASE}cases/${slug}/${file}`}
              alt=""
              loading={i === 0 ? "lazy" : "eager"}
            />
          </picture>
        );
      })}
    </span>
  );

  return (
    <span className="mk-mock" ref={root} style={css({ "--mx": 0, "--my": 0 })}>
      <span className="mk-rig">
        <span className="mk-glow" />
        {device === "laptop" ? (
          <span className="mk-dev mk-lap">
            <span className="mk-lid">
              <span className="mk-tabs" />
              {screen(0)}
            </span>
            <span className="mk-base" />
          </span>
        ) : (
          <>
            <span className="mk-dev mk-pho mk-back">{screen(1)}</span>
            <span className="mk-dev mk-pho mk-front">{screen(0)}</span>
          </>
        )}
      </span>
    </span>
  );
}
