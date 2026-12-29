import { useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";
import { Link, useLocation } from "@tanstack/react-router";
import { whatWasWanted } from "@/data/cases/closest";
import {
  DEFAULT_LOCALE,
  isLocale,
  LOCALE_LABELS,
  LOCALES,
} from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { homeCopy } from "@/i18n/home";
import { notFoundCopy } from "@/i18n/not-found";
import { track, whenMeasuring } from "@/lib/analytics";
import { Arrow, css, useDarkRoot } from "@/routes/$lang/-components/parts";
import "@/routes/$lang/-components/home.css";
import "./not-found.css";

const FALLBACK = { slug: "mydose-dose-scale", title: "Dose Scale" };

/** O idioma do endereço; sem ele, o do navegador. */
function localeFor(pathname: string): Locale {
  const first = pathname.split("/")[1] ?? "";
  if (isLocale(first)) return first;
  const wanted = navigator.languages
    .map((l) => l.slice(0, 2))
    .find((l) => isLocale(l));
  return (wanted as Locale | undefined) ?? DEFAULT_LOCALE;
}

export default function NotFoundPage() {
  const { pathname, searchStr } = useLocation();
  const [locale, setLocale] = useState(() => localeFor(pathname));
  const t = notFoundCopy[locale];
  const h = homeCopy[locale];
  const wanted = whatWasWanted(pathname, searchStr);
  const pick = wanted && "slug" in wanted ? wanted : FALLBACK;
  const line =
    (h.cards as Record<string, string>)[pick.slug] ?? h.others[pick.slug];

  const paths = [
    {
      kind: "case",
      title:
        wanted?.kind === "case"
          ? t.guess(pick.title)
          : wanted?.kind === "topic"
            ? t.topic(wanted.label[locale], pick.title)
            : t.seeCase(pick.title),
      text: line,
      link: (body: ReactNode) => (
        <Link
          to="/$lang/cases/$slug"
          params={{ lang: locale, slug: pick.slug }}
        >
          {body}
        </Link>
      ),
    },
    // Quem procurava o currículo recebe o currículo.
    wanted?.kind === "resume"
      ? {
          kind: "resume",
          title: h.resume,
          text: t.resumeText,
          link: (body: ReactNode) => (
            <a href={`${import.meta.env.BASE_URL}${h.resumeFile}`} download>
              {body}
            </a>
          ),
        }
      : {
          kind: "about",
          title: t.about,
          text: t.aboutText,
          link: (body: ReactNode) => (
            <Link to="/$lang" params={{ lang: locale }} hash="sobre">
              {body}
            </Link>
          ),
        },
    {
      kind: "talk",
      title: t.talk,
      text: t.talkText,
      link: (body: ReactNode) => (
        <a href="https://wa.me/5548991304511">{body}</a>
      ),
    },
  ];
  // O caminho mais provável vem primeiro, em amarelo.
  const first = paths.findIndex((p) => p.kind === wanted?.kind);
  if (first > 0) paths.unshift(...paths.splice(first, 1));

  const notes = useRef<HTMLDivElement>(null);
  useDarkRoot();

  useEffect(() => {
    document.documentElement.lang = locale === "pt" ? "pt-BR" : locale;
    document.title = t.docTitle;
  }, [locale, t.docTitle]);

  useEffect(
    () => whenMeasuring(() => track("not_found", pathname)),
    [pathname],
  );

  return (
    <div className="hm nf">
      <header className="nf-top">
        <Link className="nf-home" to="/$lang" params={{ lang: locale }}>
          Rodrigo Anselmo
        </Link>
        <nav className="langs" aria-label={h.languages}>
          {LOCALES.map((l) => (
            <button
              key={l}
              type="button"
              lang={l}
              aria-current={l === locale ? "true" : undefined}
              data-ev={`language_change:${l}`}
              onClick={() => setLocale(l)}
            >
              {LOCALE_LABELS[l]}
            </button>
          ))}
        </nav>
      </header>

      <main>
        <h1>
          <span>{t.title[0]}</span> <em>{t.title[1]}</em>
        </h1>
        <p className="lead">{t.lead}</p>

        <div className="fork">
          <div className="map">
            {/* O caminho chega ao erro e se abre em três. */}
            <svg
              viewBox="0 0 100 60"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path className="in" d="M0 30H34" />
              <path className="p3" d="M34 30C68 30 62 50 100 50" />
              <path className="p2" d="M34 30H100" />
              <path className="p1" d="M34 30C68 30 62 10 100 10" />
            </svg>
            <p className="node">{t.error}</p>
          </div>
          <ul aria-label={t.paths}>
            {paths.map((p) => (
              <li key={p.kind}>
                {p.link(
                  <>
                    <span>
                      <b>{p.title}</b>
                      <small>{p.text}</small>
                    </span>
                    <Arrow down={p.kind === "resume"} />
                  </>,
                )}
              </li>
            ))}
          </ul>
        </div>

        <details
          onToggle={(e) => {
            if (!e.currentTarget.open) return;
            track("backstage_open", "404");
            notes.current?.scrollIntoView({ block: "nearest" });
          }}
        >
          <summary>
            {t.why}
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 12h14" />
              <path className="v" d="M12 5v14" />
            </svg>
          </summary>
          <div className="notes" ref={notes}>
            {t.notes.map((n, i) => (
              <div key={n.title} style={css({ "--n": i })}>
                <h2>{n.title}</h2>
                <p>{n.text}</p>
              </div>
            ))}
          </div>
        </details>
      </main>
    </div>
  );
}
