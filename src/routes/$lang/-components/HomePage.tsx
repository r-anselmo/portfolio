import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { CASE_COLORS } from "@/data/cases/colors";
import type { Locale } from "@/i18n/config";
import { homeCopy } from "@/i18n/home";
import type { HomeCopy } from "@/i18n/home";
import {
  Arrow,
  Bar,
  Languages,
  Resume,
  Talk,
  Title,
  css,
  useDarkRoot,
} from "./parts";
import { StepGlyph } from "./StepGlyph";
import { useHomeMotion } from "./useHomeMotion";
import "./home.css";

const BASE = import.meta.env.BASE_URL;
const shot = (slug: string, file: string) => `${BASE}cases/${slug}/${file}`;

const CARDS = [
  {
    slug: "mydose-dose-scale",
    by: "MyDOSE",
    name: "Dose Scale",
    phones: ["pilha.jpg", "vitrine.jpg"],
  },
  {
    slug: "mydose-dose-habits",
    by: "MyDOSE",
    name: "Dose Habits",
    wide: "modelo.webp",
  },
  {
    slug: "mercado-farma",
    by: "Grupo NC",
    name: "Mercado Farma",
    phones: ["vespera.webp", "aquecimento.webp"],
  },
  {
    slug: "pier-x",
    by: "Pieracciani",
    name: "Pier X",
    wide: "horas.webp",
  },
] as const;

const OTHERS = [
  ["vitamine-se", "Vitamine-se", "produto"],
  ["pieracciani", "Pieracciani", "inicio"],
  ["radar-da-inovacao", "Radar da Inovação", "editais"],
  ["moodbe", "MoodBe", "encontros"],
  ["sara", "Sara", "inicio"],
  ["georgiapro", "GeorgiaPro", "produto"],
  ["aion-solution", "Aion Solution", "painel"],
  ["eadtech", "EaD Tech", "torneios"],
  ["portal-de-licitacoes", "Portal de Licitações", "portal"],
] as const;

const SEP = " · ";

function Role({ t }: { t: HomeCopy }) {
  // Cada cargo é um bloco: a quebra de linha é a mesma do início ao fim.
  const roles = t.role.split(SEP);
  const [size, setSize] = useState(t.role.length);
  const [typing, setTyping] = useState(false);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let i = 0;
    setSize(0);
    setTyping(true);
    const id = setInterval(() => {
      setSize(++i);
      if (i >= t.role.length) clearInterval(id);
    }, 34);
    return () => clearInterval(id);
  }, [t]);
  // O texto inteiro já ocupa o lugar dele: digitar não empurra a página.
  return (
    <p className={typing ? "role typing" : "role"}>
      <span className="sr">{t.role}</span>
      <span aria-hidden="true">
        {roles.map((role, n) => {
          const from =
            roles.slice(0, n).join(SEP).length + (n ? SEP.length : 0);
          const typed = Math.min(Math.max(size - from, 0), role.length);
          const here = size >= from && size < from + role.length + SEP.length;
          return (
            <span className="job" key={role}>
              {role.slice(0, typed)}
              {here && size < t.role.length && <i />}
              <span className="rest">{role.slice(typed)}</span>
              {n < roles.length - 1 && (
                <span
                  className={size > from + role.length + 1 ? "dot" : "dot rest"}
                >
                  ·
                </span>
              )}
            </span>
          );
        })}
      </span>
    </p>
  );
}

function Clock({ t, locale }: { t: HomeCopy; locale: Locale }) {
  // Sem hora no HTML: a do build estaria errada para quem abre a página.
  const [now, setNow] = useState<Date | null>(null);
  useLayoutEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 10_000);
    return () => clearInterval(id);
  }, []);
  if (!now) return null;
  const [h, m] = new Intl.DateTimeFormat(locale, {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "America/Sao_Paulo",
  })
    .format(now)
    .split(":");
  return (
    <p className="clock">
      <b>
        {h}
        <i>:</i>
        {m}
      </b>{" "}
      {t.now}
    </p>
  );
}

function CaseLink({
  lang,
  slug,
  children,
  ...rest
}: {
  lang: Locale;
  slug: string;
  children: ReactNode;
  id?: string;
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <Link
      to="/$lang/cases/$slug"
      params={{ lang, slug }}
      viewTransition
      onClick={(e) => {
        e.currentTarget.style.viewTransitionName = "case";
      }}
      {...rest}
    >
      {children}
    </Link>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const t = homeCopy[locale];
  const root = useRef<HTMLDivElement>(null);
  useHomeMotion(root);

  useDarkRoot();
  return (
    <div className="hm" ref={root} id="inicio">
      <a className="skip" href="#cases">
        {t.skip}
      </a>
      <div className="prog" aria-hidden="true" />
      <header className="top">
        <Languages t={t} locale={locale} />
      </header>

      <main>
        <section className="hero">
          <div className="face">
            <img
              className="dim"
              src={`${BASE}rodrigo-luz.jpg`}
              width={2200}
              height={1237}
              fetchPriority="high"
              alt={t.photoAlt}
            />
            <img className="lit" src={`${BASE}rodrigo-luz.jpg`} alt="" />
            <span className="glow" />
          </div>
          <h1>
            <span className="w">
              <span>Rodrigo</span>
            </span>{" "}
            <span className="w">
              <span>Anselmo</span>
            </span>
          </h1>
          <Role t={t} />
          <p className="lead">{t.lead}</p>
          <div className="acts">
            <a className="btn" href="#cases">
              {t.seeCases}
              <Arrow down />
            </a>
            <Resume t={t} />
          </div>
        </section>

        <p className="sr">
          {t.said}. {t.done}.
        </p>
        <div className="run" aria-hidden="true">
          {[t.said, t.done].map((line, r) => (
            <div key={r} className={r ? "f" : "o"}>
              {Array.from({ length: r ? 11 : 4 }, (_, i) => (
                <span key={i}>
                  {line}
                  <b />
                </span>
              ))}
            </div>
          ))}
        </div>

        <section id="cases" aria-labelledby="h-cases">
          <Title id="h-cases" parts={t.featured} />
          {CARDS.map((c, i) => (
            <CaseLink
              key={c.slug}
              lang={locale}
              slug={c.slug}
              id={`case-${c.slug}`}
              className="card"
              style={css({
                "--i": i,
                "--c": CASE_COLORS[c.slug],
                "--t": i === 0 ? "#fff" : "#0A0A0B",
              })}
            >
              <div className="txt">
                <p className="meta">{c.by}</p>
                <h3>{c.name}</h3>
                <p className="d">{t.cards[c.slug]}</p>
                <span className="go">
                  {t.open}
                  <Arrow />
                </span>
              </div>
              <div className="pic">
                {"phones" in c ? (
                  c.phones.map((f, k) => (
                    <img
                      key={f}
                      className={`ph a${k + 1}`}
                      src={shot(c.slug, f)}
                      alt=""
                    />
                  ))
                ) : (
                  <img className="wide" src={shot(c.slug, c.wide)} alt="" />
                )}
              </div>
            </CaseLink>
          ))}
        </section>

        <section className="more" aria-labelledby="h-more">
          <Title id="h-more" parts={t.more} />
          <ul>
            {OTHERS.map(([slug, name, img], i) => (
              <li
                key={slug}
                id={`case-${slug}`}
                data-in
                style={css({ "--n": i % 3, "--k": CASE_COLORS[slug] })}
              >
                <CaseLink lang={locale} slug={slug}>
                  <div>
                    <h3>{name}</h3>
                    <p>{t.others[slug]}</p>
                  </div>
                  <span className="th">
                    <img
                      src={shot(slug, `${img}.webp`)}
                      alt=""
                      loading="lazy"
                    />
                  </span>
                </CaseLink>
              </li>
            ))}
          </ul>
        </section>

        <section id="sobre" aria-labelledby="h-about">
          <Title id="h-about" parts={t.about} />
          <p className="big">
            {t.aboutText.split(" ").map((w, i) => (
              <span key={i}>{w} </span>
            ))}
          </p>
          <div className="bel">
            <h3>{t.beliefs.title}</h3>
            <ul>
              {t.beliefs.items.map((b, i) => (
                <li key={b.title} data-in style={css({ "--n": i % 2 })}>
                  <h4>{b.title}</h4>
                  <p>{b.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <ol className="xp">
            {t.path.map((p) => (
              <li
                key={p.when + p.what}
                className={p.kind}
                data-in
                style={css({ "--n": 0 })}
              >
                <p className="when">{p.when}</p>
                <h3>{p.what}</h3>
                {p.text && <p>{p.text}</p>}
                {p.courses && (
                  <ul className="courses">
                    {p.courses.map(([name, from], i) => (
                      <li key={name} style={css({ "--n": i })}>
                        <b>{name}</b> {from}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
        </section>

        <section className="how" aria-labelledby="h-how">
          <Title id="h-how" parts={t.how} />
          <ol className="spot">
            {t.steps.map((s, i) => (
              <li key={s.title} data-in style={css({ "--n": i % 2 })}>
                <StepGlyph step={i} />
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <Talk t={t}>
          <Clock t={t} locale={locale} />
        </Talk>
      </main>
      <Bar
        label={t.nav.label}
        toTop={t.toTop}
        items={[
          { id: "cases", label: t.nav.cases },
          { id: "sobre", label: t.nav.about },
          { id: "contato", label: t.nav.contact },
        ]}
      />
    </div>
  );
}
