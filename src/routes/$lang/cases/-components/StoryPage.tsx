import { useEffect, useRef, useState } from "react";
import type { ReactNode, Ref } from "react";
import { Link } from "@tanstack/react-router";
import { CASE_COLORS } from "@/data/cases/colors";
import { nextHomeCase } from "@/data/cases/home";
import { PREVIEWS } from "@/data/cases/previews";
import type { CaseStory, StoryChange, StoryFigure } from "@/data/cases/stories";
import type { StoryChart, StoryContent } from "@/data/cases/stories/types";
import type { Locale } from "@/i18n/config";
import { useI18n, useLocale } from "@/i18n/context";
import { homeCopy } from "@/i18n/home";
import { track, whenMeasuring } from "@/lib/analytics";
import {
  Arrow,
  Bar,
  Languages,
  Talk,
  Title,
  css,
  useDarkRoot,
} from "../../-components/parts";
import { useStoryMotion } from "./useStoryMotion";
import "../../-components/home.css";
import "./story.css";

const inkOn = (slug: string) =>
  slug === "mydose-dose-scale" ? "#fff" : "#0A0A0B";

function frameOf(story: CaseStory, figure: StoryFigure) {
  return story.screens[figure.screen].frame ?? "phone";
}

function isWide(story: CaseStory, figure: StoryFigure) {
  const frame = frameOf(story, figure);
  return frame === "desktop" || frame === "plain";
}

function screenUrl(story: CaseStory, figure: StoryFigure) {
  return `${import.meta.env.BASE_URL}cases/${story.slug}/${story.screens[figure.screen].file}`;
}

const preview = (story: CaseStory, file: string) => {
  const tiny = PREVIEWS[`${story.slug}/${file}`];
  return tiny ? `url(data:image/webp;base64,${tiny})` : "none";
};

/** Volta ao cartão do case na home, sem percorrer a página toda até lá. */
function Exit({
  lang,
  to,
  className,
  label,
  children,
  ref,
}: {
  lang: Locale;
  to: string;
  className: string;
  label?: string;
  children: ReactNode;
  ref?: Ref<HTMLAnchorElement>;
}) {
  return (
    <Link
      ref={ref}
      className={className}
      to="/$lang"
      params={{ lang }}
      hash={to}
      hashScrollIntoView={{ behavior: "instant" }}
      aria-label={label}
      title={label}
    >
      {children}
    </Link>
  );
}

/** A última palavra do título leva a cor, como na home. */
function split(title: string): [string, string] {
  const at = title.lastIndexOf(" ");
  return at < 0 ? ["", title] : [title.slice(0, at), title.slice(at + 1)];
}

function Screen({
  story,
  figure,
  eager = false,
  whole = false,
}: {
  story: CaseStory;
  figure: StoryFigure;
  eager?: boolean;
  /** Tela inteira também no celular, sem o recorte ampliado. */
  whole?: boolean;
}) {
  const t = homeCopy[useLocale()];
  const screen = story.screens[figure.screen];
  const mobile = whole ? undefined : screen.mobile;
  const box = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLImageElement>(null);
  const [tries, setTries] = useState(0);
  // "late": chegou com a pessoa olhando, então entra suave.
  const [state, setState] = useState<"wait" | "ok" | "late" | "fail">("wait");
  // O HTML vem pronto: a imagem pode ter chegado (ou falhado) antes do React.
  useEffect(() => {
    if (img.current?.complete)
      setState(img.current.naturalWidth ? "ok" : "fail");
  }, []);

  return (
    <div
      ref={box}
      tabIndex={-1}
      className={`sc f-${frameOf(story, figure)} is-${state}`}
      style={css({
        "--pre": preview(story, screen.file),
        "--pre-m": preview(story, (mobile ?? screen).file),
        "--ar": screen.width / screen.height,
        "--ar-m": (mobile ?? screen).width / (mobile ?? screen).height,
      })}
    >
      <picture key={tries}>
        {mobile && (
          <source
            media="(max-width: 767px)"
            srcSet={`${import.meta.env.BASE_URL}cases/${story.slug}/${mobile.file}`}
            width={mobile.width}
            height={mobile.height}
          />
        )}
        <img
          ref={img}
          onLoad={() => setState((s) => (s === "ok" ? s : "late"))}
          onError={() => setState("fail")}
          src={screenUrl(story, figure)}
          width={screen.width}
          height={screen.height}
          alt={figure.alt}
          loading={eager || tries ? "eager" : "lazy"}
        />
      </picture>
      {state === "fail" && (
        <div className="oops">
          <p>{t.imageFailed}</p>
          <button
            type="button"
            onClick={() => {
              box.current?.focus({ preventScroll: true });
              setState("wait");
              setTries((n) => n + 1);
            }}
          >
            {t.retry}
          </button>
        </div>
      )}
    </div>
  );
}

/** Tela de computador fica pequena demais no celular: abre a imagem inteira. */
function OpenImage({
  story,
  figure,
}: {
  story: CaseStory;
  figure: StoryFigure;
}) {
  const t = useI18n();
  return (
    <a
      className="full"
      href={screenUrl(story, figure)}
      target="_blank"
      rel="noreferrer"
      aria-label={`${t.case.openImage}: ${figure.caption}`}
    >
      {t.case.openImage}
    </a>
  );
}

function Figure({ story, figure }: { story: CaseStory; figure: StoryFigure }) {
  return (
    <figure>
      <Screen story={story} figure={figure} />
      <figcaption>{figure.caption}</figcaption>
      {isWide(story, figure) && <OpenImage story={story} figure={figure} />}
    </figure>
  );
}

function Chart({ chart }: { chart: StoryChart }) {
  const max = Math.max(...chart.bars.map((bar) => bar.value));
  return (
    <figure className="chart" data-in>
      <h3>{chart.title}</h3>
      <dl>
        {chart.bars.map((bar, i) => (
          <div key={bar.label}>
            <dt>{bar.label}</dt>
            <dd>{bar.display}</dd>
            <span
              aria-hidden="true"
              style={css({ "--n": i, "--v": bar.value / max })}
            />
          </div>
        ))}
      </dl>
      <figcaption>{chart.note}</figcaption>
    </figure>
  );
}

/** Peças de formatos diferentes na mesma altura: a largura segue a proporção. */
function EvenFigures({
  story,
  change,
}: {
  story: CaseStory;
  change: StoryChange;
}) {
  const strip = change.layout === "strip";
  return (
    <ul
      aria-label={change.title}
      // A faixa rola no celular, então também precisa receber o teclado.
      tabIndex={strip ? 0 : undefined}
    >
      {change.figures.map((figure) => {
        const { width, height } = story.screens[figure.screen];
        return (
          <li key={figure.screen} style={css({ "--ratio": width / height })}>
            <Figure story={story} figure={figure} />
          </li>
        );
      })}
    </ul>
  );
}

function Change({
  story,
  change,
  index,
  whyLabel,
}: {
  story: CaseStory;
  change: StoryChange;
  index: number;
  whyLabel: string;
}) {
  const wide = change.figures.some((figure) => isWide(story, figure));
  const stacked = wide || Boolean(change.layout) || change.figures.length === 0;
  const cards = change.figures.some((f) => frameOf(story, f) === "card");
  // Uma imagem larga com um cartão: lado a lado no desktop.
  const mixed = wide && cards && change.figures.length === 2;
  const squarish = change.figures.every((figure) => {
    const { width, height } = story.screens[figure.screen];
    return width / height > 0.8;
  });
  const notes = [
    { label: whyLabel, text: change.why },
    ...(change.trade ? [change.trade] : []),
  ];
  const kind = change.layout
    ? ["figs", "even", change.layout]
    : [
        "figs",
        wide ? "large" : "small",
        mixed && "mixed",
        change.figures.length > 1 && !wide && "pair",
        cards && squarish && "square",
      ];
  return (
    <article
      className={`change ${stacked ? "stacked" : index % 2 ? "flip" : ""}`}
    >
      <div className="say" data-in>
        <div>
          <span className="num">{index + 1}</span>
          <h3>{change.title}</h3>
          {change.body.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <dl className="why">
          {notes.map((item) => (
            <div key={item.label}>
              <dt>{item.label}</dt>
              <dd>{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
      {change.figures.length > 0 && (
        <div className={kind.filter(Boolean).join(" ")} data-in>
          {change.layout ? (
            <EvenFigures story={story} change={change} />
          ) : (
            change.figures.map((figure) => (
              <Figure key={figure.screen} story={story} figure={figure} />
            ))
          )}
        </div>
      )}
    </article>
  );
}

function Items({ items }: { items: { title: string; body: string }[] }) {
  return items.map((item, i) => (
    <li key={item.title} data-in style={css({ "--n": i % 3 })}>
      <h3>{item.title}</h3>
      <p>{item.body}</p>
    </li>
  ));
}

function Points({ all }: { all: NonNullable<StoryContent["changes"]["all"]> }) {
  return (
    <div className="points" id="lista" tabIndex={-1}>
      <h3>{all.title}</h3>
      <p>{all.note}</p>
      {all.groups.map((group) => (
        <div className="stage" key={group.label}>
          <h4>
            {group.label}{" "}
            <span>{group.kinds.reduce((n, k) => n + k.items.length, 0)}</span>
          </h4>
          {group.kinds.map((kind) => (
            <div key={kind.label}>
              <h5>{kind.label}</h5>
              <ul>
                {kind.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function Section({
  id,
  title,
  className = "",
  children,
}: {
  id: string;
  title: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className={className} aria-labelledby={`h-${id}`}>
      <Title id={`h-${id}`} parts={split(title)} />
      {children}
    </section>
  );
}

export function StoryPage({ story, lang }: { story: CaseStory; lang: string }) {
  // Um case por montagem: o movimento recomeça ao ir para o próximo.
  return <StoryBody key={story.slug} story={story} lang={lang as Locale} />;
}

function StoryBody({ story, lang }: { story: CaseStory; lang: Locale }) {
  const t = useI18n();
  const locale = useLocale();
  const h = homeCopy[locale];
  const c = story.content[locale];
  const next = nextHomeCase(story.slug);
  const root = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  useDarkRoot();
  useStoryMotion(root);

  const end = useRef<HTMLElement>(null);
  // O "voltar" entra na barra quando o do topo sai da tela.
  const exit = useRef<HTMLAnchorElement>(null);
  const [exitGone, setExitGone] = useState(false);
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) =>
      setExitGone(!e.isIntersecting),
    );
    seen.observe(exit.current!);
    return () => seen.disconnect();
  }, []);
  useEffect(
    () => whenMeasuring(() => track("case_open", story.slug)),
    [story.slug],
  );
  // Chegou ao fim: o convite para o próximo case apareceu na tela.
  useEffect(() => {
    let cancel = () => {};
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      cancel = whenMeasuring(() => track("case_end", story.slug));
    });
    seen.observe(end.current!);
    return () => {
      seen.disconnect();
      cancel();
    };
  }, [story.slug]);

  useEffect(() => {
    document.title = `${c.product} | Rodrigo Anselmo`;
    return () => {
      document.title = t.meta.title;
    };
  }, [c.product, t.meta.title]);

  const wideHero = c.hero.length > 0 && isWide(story, c.hero[0]);

  return (
    <div
      className="hm st"
      ref={root}
      style={css({
        "--c": CASE_COLORS[story.slug],
        "--t": inkOn(story.slug),
      })}
    >
      <div className="prog" aria-hidden="true" />
      <header className="top">
        <Exit ref={exit} className="back" lang={lang} to={`case-${story.slug}`}>
          <span aria-hidden="true">←</span> {t.case.backToPortfolio}
        </Exit>
        <Languages t={h} locale={locale} />
      </header>

      <main>
        <section className="open">
          <p className="tag">
            {c.product} <span>{c.status}</span>
          </p>
          <h1>{c.title}</h1>
          <p className="sum">{c.summary}</p>
          <dl className="facts">
            {c.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>

        {c.hero.length > 0 && (
          <div
            ref={panel}
            className={`panel ${wideHero ? "is-wide" : `is-phones n${c.hero.length}`}`}
          >
            <div className="mk-glow" />
            {(wideHero ? c.hero.slice(0, 1) : c.hero).map((figure, i) => (
              <div
                key={figure.screen}
                className={`ho ${c.hero.length === 3 && i === 1 ? "lead" : ""}`}
                style={css({
                  "--k": i === 1 ? 0 : 1,
                  "--o": i,
                  "--r":
                    story.screens[figure.screen].width /
                    story.screens[figure.screen].height,
                })}
              >
                {wideHero ? (
                  <div className="mk-dev mk-lap">
                    <div className="mk-lid">
                      <div className="mk-tabs" />
                      <Screen story={story} figure={figure} eager whole />
                    </div>
                    <div className="mk-base" />
                  </div>
                ) : (
                  <div className="mk-dev mk-pho">
                    <Screen story={story} figure={figure} eager />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
        {wideHero && (
          <div className="under">
            <OpenImage story={story} figure={c.hero[0]} />
          </div>
        )}

        <Section id="contexto" title={c.context.title}>
          <div className="prose">
            {c.context.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          {c.context.figures && (
            <div className="row" data-in>
              {c.context.figures.map((figure) => (
                <Figure key={figure.screen} story={story} figure={figure} />
              ))}
            </div>
          )}
          {c.context.stats && (
            <dl className="stats">
              {c.context.stats.map((stat, i) => (
                <div key={stat.value} data-in style={css({ "--n": i })}>
                  <dt>{stat.label}</dt>
                  <dd>{stat.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {c.context.statsNote && <p className="note">{c.context.statsNote}</p>}
          {c.context.chart && <Chart chart={c.context.chart} />}
          {c.context.closing && <p className="close">{c.context.closing}</p>}
        </Section>

        {c.bet && (
          <Section id="aposta" title={c.bet.title}>
            <blockquote className="big">
              {c.bet.statement.split(" ").map((w, i) => (
                <span key={i}>{w} </span>
              ))}
            </blockquote>
            {c.bet.note && <p className="note after">{c.bet.note}</p>}
          </Section>
        )}

        {c.path && (
          <Section id="caminho" title={c.path.title}>
            <ol className="steps spot">
              <Items items={c.path.steps} />
            </ol>
            {c.path.figures?.map((figure) => {
              const { width, height } = story.screens[figure.screen];
              return (
                <div
                  key={figure.screen}
                  className="board"
                  style={css({ "--ratio": width / height })}
                  data-in
                >
                  <Figure story={story} figure={figure} />
                </div>
              );
            })}
          </Section>
        )}

        <Section id="mudancas" title={c.changes.title} className="changes">
          {c.changes.lead && (
            <p className="lead">
              {c.changes.lead.text} <a href="#lista">{c.changes.lead.link}</a>
            </p>
          )}
          {c.changes.items.map((change, i) => (
            <Change
              key={change.title}
              story={story}
              change={change}
              index={i}
              whyLabel={c.changes.whyLabel}
            />
          ))}
          {c.changes.all && <Points all={c.changes.all} />}
        </Section>

        <Section id="resultado" title={c.results.title}>
          <ol className="log">
            {c.results.items.map((item) => (
              <li key={item.date + item.text} data-in style={css({ "--n": 0 })}>
                <span>{item.date}</span>
                <p>{item.text}</p>
              </li>
            ))}
          </ol>
          <div className="next-steps" data-in>
            <h3>{c.results.pendingTitle}</h3>
            <p>{c.results.pending}</p>
          </div>
        </Section>

        {c.lessons && (
          <Section id="aprendi" title={c.lessons.title}>
            <ul className={`lessons n${c.lessons.items.length}`}>
              <Items items={c.lessons.items} />
            </ul>
          </Section>
        )}

        <nav className="nx" ref={end} aria-label={t.case.nextCaseLabel}>
          <Link
            to="/$lang/cases/$slug"
            params={{ lang, slug: next.slug }}
            viewTransition
            data-ev={`next_case:${next.slug}`}
            style={css({
              "--c": CASE_COLORS[next.slug],
              "--t": inkOn(next.slug),
            })}
            onClick={(e) => {
              if (panel.current)
                panel.current.style.viewTransitionName = "none";
              e.currentTarget.style.viewTransitionName = "case";
            }}
          >
            <span>{t.case.nextCaseLabel}</span>
            <strong>{next.title}</strong>
            <Arrow />
          </Link>
        </nav>
        <p className="all">
          <Exit className="btn l" lang={lang} to="cases">
            {h.allCases}
          </Exit>
        </p>

        <Talk t={h} />
      </main>

      <Bar
        label={c.product}
        toTop={h.toTop}
        back={
          <Exit
            className={exitGone ? "out on" : "out"}
            lang={lang}
            to={`case-${story.slug}`}
            label={t.case.backToPortfolio}
          >
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M20 12H4m6-6-6 6 6 6" />
            </svg>
          </Exit>
        }
        items={[
          { id: "contexto", label: h.story.context },
          { id: "mudancas", label: h.story.changes },
          { id: "resultado", label: h.story.results },
        ]}
      />
    </div>
  );
}
