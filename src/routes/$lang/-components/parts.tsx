import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { LOCALES, LOCALE_LABELS } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { consentCopy } from "@/i18n/consent";
import { useLocale } from "@/i18n/context";
import type { HomeCopy } from "@/i18n/home";

export const EMAIL = "rodrigoanselmodasilva@gmail.com";

export const css = (vars: Record<string, string | number>) =>
  vars as CSSProperties;

export function Arrow({ down = false }: { down?: boolean }) {
  return (
    <span className={down ? "arr dn" : "arr"} aria-hidden="true">
      {[0, 1].map((i) => (
        <svg key={i} viewBox="0 0 24 24">
          <path d={down ? "M12 4v16m-6-6 6 6 6-6" : "M4 12h16m-6-6 6 6-6 6"} />
        </svg>
      ))}
    </span>
  );
}

/** O título sobe palavra por palavra; a segunda parte leva a cor. */
export function Title({ id, parts }: { id: string; parts: [string, string] }) {
  let n = 0;
  const words = (text: string) =>
    text
      .split(" ")
      .filter(Boolean)
      .map((w) => (
        <span key={n} className="w">
          <span style={css({ "--n": n++ })}>{w}</span>{" "}
        </span>
      ));
  return (
    <h2 className="t" id={id} data-in>
      {words(parts[0])}
      {parts[1] && <em>{words(parts[1])}</em>}
    </h2>
  );
}

export function Resume({ t }: { t: HomeCopy }) {
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    if (!busy) return;
    const id = setTimeout(() => setBusy(false), 1800);
    return () => clearTimeout(id);
  }, [busy]);
  return (
    <a
      className={busy ? "btn l busy" : "btn l"}
      href={`${import.meta.env.BASE_URL}${t.resumeFile}`}
      download
      onClick={() => setBusy(true)}
    >
      <span aria-live="polite">{busy ? t.downloading : t.resume}</span>
      <Arrow down />
    </a>
  );
}

function CopyEmail({ t }: { t: HomeCopy }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    if (!done) return;
    const id = setTimeout(() => setDone(false), 2000);
    return () => clearTimeout(id);
  }, [done]);
  return (
    <button
      type="button"
      className={done ? "copy done" : "copy"}
      data-ev="contact_click:email_copy"
      onClick={() =>
        navigator.clipboard.writeText(EMAIL).then(
          () => setDone(true),
          () => location.assign(`mailto:${EMAIL}`),
        )
      }
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path className="c1" d="M9 9h11v11H9zM15 9V4H4v11h5" />
        <path className="c2" pathLength={1} d="m5 13 5 5L20 6" />
      </svg>
      <span role="status">{done ? t.copied : t.copy}</span>
    </button>
  );
}

/** Depois de duas telas, voltar ao topo vale um botão. */
function ToTop({ label }: { label: string }) {
  const [far, setFar] = useState(false);
  // No celular ele cobre o texto: só aparece para quem já está subindo.
  const [rising, setRising] = useState(false);
  useEffect(() => {
    let last = scrollY;
    const onScroll = () => {
      setFar(scrollY > innerHeight * 2);
      if (Math.abs(scrollY - last) < 8) return;
      setRising(scrollY < last);
      last = scrollY;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <button
      type="button"
      className={`totop${far ? " far" : ""}${rising ? " rising" : ""}`}
      aria-label={label}
      title={label}
      onClick={() => {
        // O botão some ao chegar: o foco segue para o título.
        const h1 = document.querySelector("h1");
        h1?.setAttribute("tabindex", "-1");
        h1?.focus({ preventScroll: true });
        scrollTo({ top: 0 });
      }}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 20V4m-6 6 6-6 6 6" />
      </svg>
    </button>
  );
}

/** Uma pílula só, que desliza até a seção em que a pessoa está. */
export function Bar({
  label,
  items,
  toTop,
  back,
}: {
  label: string;
  items: { id: string; label: string }[];
  toTop: string;
  /** A saída da página, à esquerda das seções. */
  back?: ReactNode;
}) {
  const [active, setActive] = useState(-1);
  const [pill, setPill] = useState({ left: 0, width: 0 });
  const links = useRef<(HTMLAnchorElement | null)[]>([]);
  const tabs = useRef<HTMLDivElement>(null);
  const ids = items.map((i) => i.id).join(" ");

  useEffect(() => {
    const all = ids.split(" ");
    const seen = new Set<number>();
    const o = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          const i = all.indexOf(e.target.id);
          if (e.isIntersecting) seen.add(i);
          else seen.delete(i);
        });
        setActive(seen.size ? Math.max(...seen) : -1);
      },
      // Conta toda seção que já passou do meio da tela: os trechos sem item
      // próprio na barra continuam na última seção alcançada.
      { rootMargin: "9999999px 0px -50% 0px" },
    );
    all.forEach((id) => {
      const el = document.getElementById(id);
      if (el) o.observe(el);
    });
    return () => o.disconnect();
  }, [ids]);

  useLayoutEffect(() => {
    const place = () => {
      const a = links.current[active];
      if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth });
    };
    place();
    // Os rótulos mudam de lugar com a janela, a fonte e o botão de voltar.
    const o = new ResizeObserver(place);
    links.current.forEach((a) => a && o.observe(a));
    o.observe(tabs.current!);
    return () => o.disconnect();
  }, [active, label]);

  return (
    <>
      <nav className="bar" aria-label={label}>
        {back}
        <div className="tabs" ref={tabs}>
          <span
            className="pill"
            aria-hidden="true"
            style={{ ...pill, opacity: active < 0 ? 0 : 1 }}
          />
          {items.map((item, i) => (
            <a
              key={item.id}
              ref={(el) => {
                links.current[i] = el;
              }}
              href={`#${item.id}`}
              aria-current={active === i ? "true" : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>
      </nav>
      <ToTop label={toTop} />
    </>
  );
}

/** Troca o idioma sem sair da página em que a pessoa está. */
export function Languages({ t, locale }: { t: HomeCopy; locale: Locale }) {
  return (
    <nav className="langs" aria-label={t.languages}>
      {LOCALES.map((l) => (
        <Link
          key={l}
          to="."
          params={(p: Record<string, string>) => ({ ...p, lang: l })}
          hrefLang={l}
          data-ev={`language_change:${l}`}
          resetScroll={false}
          aria-current={l === locale ? "true" : undefined}
        >
          {LOCALE_LABELS[l]}
        </Link>
      ))}
    </nav>
  );
}

/** O convite final, igual na home e no fim de cada case. */
export function Talk({ t, children }: { t: HomeCopy; children?: ReactNode }) {
  const locale = useLocale();
  return (
    <section className="talk" id="contato" aria-labelledby="h-talk">
      <Title id="h-talk" parts={t.talk} />
      <p>{t.talkText}</p>
      <div className="acts">
        <a className="btn" href="https://wa.me/5548991304511">
          {t.whatsapp}
          <Arrow />
        </a>
        <a
          className="btn l"
          href="https://www.linkedin.com/in/rodrigo-anselmo-da-silva"
        >
          LinkedIn
          <Arrow />
        </a>
        <Resume t={t} />
      </div>
      <p className="mail">
        <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
        <CopyEmail t={t} />
      </p>
      {children}
      <p className="priv">
        <Link to="/$lang/privacy" params={{ lang: locale }}>
          {consentCopy[locale].privacy}
        </Link>
      </p>
    </section>
  );
}

/** Fundo escuro também fora da página (rolagem elástica do celular). */
export function useDarkRoot() {
  useEffect(() => {
    document.documentElement.classList.add("hm-root");
    return () => document.documentElement.classList.remove("hm-root");
  }, []);
}
