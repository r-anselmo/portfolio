import { useEffect, useRef, useState } from "react";
import { css } from "./parts";

const BASE = import.meta.env.BASE_URL;

/**
 * As telas de cada capa, em public/cases/<slug>/. A primeira é a que fica à
 * vista; as outras passam dentro do aparelho quando a capa está em destaque.
 * Só telas cheias: imagem que já é mockup vira um aparelho dentro do outro.
 * A largura aparece sempre inteira e a sobra sai por baixo, como numa página
 * aberta. Para não faltar altura, no notebook a imagem vai até 1,83:1.
 */
const COVERS: Record<
  string,
  { device: "laptop" | "phone"; screens: string[] }
> = {
  "mydose-dose-scale": {
    device: "phone",
    screens: ["pilha.jpg", "vitrine.jpg", "exemplo.jpg"],
  },
  "mydose-dose-habits": {
    device: "laptop",
    screens: ["prontuario.webp", "transcricao.webp"],
  },
  "mercado-farma": { device: "laptop", screens: ["entrada.webp"] },
  "pier-x": {
    device: "laptop",
    screens: ["horas.webp", "acessos.webp", "planilha.webp"],
  },
  "vitamine-se": {
    device: "laptop",
    screens: ["produto.webp", "catalogo.webp", "tela-depois.webp"],
  },
  pieracciani: {
    device: "laptop",
    screens: ["inicio.webp", "consultoria.webp"],
  },
  "radar-da-inovacao": {
    device: "laptop",
    screens: ["editais.webp", "hub.webp", "projeto.webp"],
  },
  moodbe: {
    device: "phone",
    screens: ["encontros.webp", "habitos.webp", "meus-encontros.webp"],
  },
  sara: {
    device: "phone",
    screens: ["inicio.webp", "bula.webp", "lembretes.webp"],
  },
  georgiapro: {
    device: "laptop",
    screens: ["produto.webp", "conta.webp", "retirada.webp"],
  },
  "aion-solution": {
    device: "laptop",
    screens: ["painel.webp", "simulador.webp"],
  },
  eadtech: {
    device: "laptop",
    screens: ["torneios.webp", "colecoes.webp", "loja.webp"],
  },
  "portal-de-licitacoes": {
    device: "laptop",
    screens: ["portal.webp", "inicio.webp", "manuais.webp"],
  },
};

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
      {list.map((_, i) =>
        i === 0 || armed ? (
          <img
            key={i}
            className={state(i)}
            src={`${BASE}cases/${slug}/${list[(i + shift) % size]}`}
            alt=""
            loading={i === 0 ? "lazy" : "eager"}
          />
        ) : null,
      )}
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
