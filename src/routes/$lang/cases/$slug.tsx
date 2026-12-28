import { createFileRoute, useRouter, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import {
  RgaChrome,
  Reveal,
  ImageReveal,
  useRgaNavigate,
  Eyebrow,
  Button,
} from "@/components/rga";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { cases, localizeCase } from "@/data/cases";
import { findStory } from "@/data/cases/stories";
import type {
  CaseData,
  CaseSection,
  CaseProcessPhase,
  CaseResultMetric,
} from "@/data/cases";
import { useI18n, useLocale } from "@/i18n/context";
import { isLocale, OG_LOCALES, SITE_ORIGIN } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/types";
import { StoryPage } from "./-components/StoryPage";

export const Route = createFileRoute("/$lang/cases/$slug")({
  loader: ({ params }) => {
    const locale = isLocale(params.lang) ? params.lang : "pt";
    const story = findStory(params.slug);
    if (story) {
      const { product, summary } = story.content[locale];
      return { kind: "story" as const, title: product, summary, story };
    }
    const c = cases.find((c) => c.slug === params.slug);
    if (!c) throw notFound();
    return { kind: "classic" as const, ...localizeCase(c, locale) };
  },
  head: ({ loaderData, params }) => {
    const locale = isLocale(params.lang) ? (params.lang as Locale) : "pt";
    const base = `${SITE_ORIGIN}/portfolio`;
    const slug = params.slug;
    if (!loaderData) return { meta: [], links: [] };
    return {
      meta: [
        { title: `${loaderData.title} — Rodrigo Anselmo` },
        { name: "description", content: loaderData.summary },
        {
          property: "og:title",
          content: `${loaderData.title} — Rodrigo Anselmo`,
        },
        { property: "og:description", content: loaderData.summary },
        { property: "og:locale", content: OG_LOCALES[locale] },
        { property: "og:url", content: `${base}/${locale}/cases/${slug}` },
        { property: "og:type", content: "article" },
      ],
      links: [
        { rel: "canonical", href: `${base}/${locale}/cases/${slug}` },
        {
          rel: "alternate",
          hreflang: "pt-BR",
          href: `${base}/pt/cases/${slug}`,
        },
        { rel: "alternate", hreflang: "en", href: `${base}/en/cases/${slug}` },
        { rel: "alternate", hreflang: "es", href: `${base}/es/cases/${slug}` },
        {
          rel: "alternate",
          hreflang: "x-default",
          href: `${base}/pt/cases/${slug}`,
        },
      ],
    };
  },
  component: CasePage,
  notFoundComponent: () => <CaseNotFound />,
});

function CaseNotFound() {
  const t = useI18n();
  return (
    <div className="flex h-dvh items-center justify-center bg-rga-cream-light font-rga-body text-rga-navy/50">
      {t.case.notFound}
    </div>
  );
}

function CasePage() {
  const data = Route.useLoaderData();
  const { lang } = Route.useParams();
  return data.kind === "story" ? (
    <StoryPage story={data.story} lang={lang} />
  ) : (
    <ClassicCasePage c={data} />
  );
}

function ClassicCasePage({ c }: { c: CaseData }) {
  const locale = useLocale();
  const { lang } = Route.useParams();
  const t = useI18n();

  useEffect(() => {
    document.title = `${c.title} — Rodrigo Anselmo`;
    return () => {
      document.title = "Rodrigo Anselmo — Builder of Digital Legacies";
    };
  }, [c.title]);

  const localizedCases = cases.map((x) => localizeCase(x, locale));
  const idx = localizedCases.findIndex((x) => x.slug === c.slug);
  const prev = idx > 0 ? localizedCases[idx - 1] : undefined;
  const next = localizedCases[(idx + 1) % localizedCases.length];

  return (
    <RgaChrome key={c.slug} wipeLabel={c.title}>
      <div className="relative w-full overflow-x-clip bg-rga-cream-light font-rga-body text-rga-navy">
        <TopBar
          lang={lang}
          caseData={c}
          index={idx}
          total={localizedCases.length}
          t={t}
        />
        <Cover caseData={c} t={t} />
        <CoverImage caseData={c} />
        <MetaBar caseData={c} t={t} />
        <Narrative caseData={c} />
        {c.process && c.process.length > 0 && (
          <ProcessSection process={c.process} title={t.case.processTitle} />
        )}
        {c.resultMetrics && c.resultMetrics.length > 0 && (
          <ResultMetrics metrics={c.resultMetrics} />
        )}
        <Cta t={t} />
        <CaseNavStrip
          lang={lang}
          prev={prev}
          next={next}
          prevLabel={t.case.prevCaseLabel}
          nextLabel={t.case.nextCaseLabel}
        />
        <PageFooter t={t} lang={lang} />
      </div>
    </RgaChrome>
  );
}

function TopBar({
  lang,
  caseData,
  index,
  total,
  t,
}: {
  lang: string;
  caseData: CaseData;
  index: number;
  total: number;
  t: Dictionary;
}) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <header className="fixed left-0 right-0 top-0 z-[100]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-rga-navy/80 backdrop-blur-md"
      />
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
        <a
          href={`${import.meta.env.BASE_URL}${lang}#projects`}
          data-cursor-link="1"
          className="inline-flex items-center gap-2.5 text-rga-cream no-underline"
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigateWithWipe(() =>
              router.navigate({
                to: "/$lang",
                params: { lang },
                hash: "projects",
              }),
            );
          }}
        >
          <span className="text-[17px]">←</span>
          <span className="text-[11px] uppercase tracking-[0.16em]">
            {t.case.backToPortfolio}
          </span>
        </a>
        <div className="flex items-center gap-6">
          <span className="hidden tabular-nums text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60 sm:inline">
            {t.case.caseLabel} {String(index + 1).padStart(2, "0")} /{" "}
            {String(total).padStart(2, "0")}
          </span>
          <LanguageSwitcher
            activeClassName="text-rga-blood"
            inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
            separatorClassName="text-rga-cream/30"
          />
        </div>
      </div>
    </header>
  );
}

function Cover({ caseData, t }: { caseData: CaseData; t: Dictionary }) {
  return (
    <section
      className="relative bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{
        paddingTop: "clamp(120px,20vh,200px)",
        paddingBottom: "clamp(40px,6vh,64px)",
      }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>
            {t.case.caseLabel} {caseData.n} · {caseData.roles.join(" · ")}
          </Eyebrow>
        </Reveal>
        <h1
          className="m-0 max-w-[16ch] font-rga-display font-semibold text-rga-navy"
          style={{
            lineHeight: 1.04,
            letterSpacing: "-0.015em",
            fontSize: "clamp(40px,7vw,104px)",
          }}
        >
          <Reveal>
            <span className="inline-block">{caseData.title}</span>
          </Reveal>
        </h1>
        <div style={{ marginTop: "clamp(28px,5vh,52px)" }}>
          <Reveal>
            <p
              className="m-0 max-w-[52ch] text-rga-navy-mid"
              style={{ fontSize: "clamp(16px,1.6vw,20px)", lineHeight: 1.6 }}
            >
              {caseData.summary}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function CoverImage({ caseData }: { caseData: CaseData }) {
  const src = `${import.meta.env.BASE_URL}cases/${caseData.slug}/${caseData.cover}`;
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingBottom: "clamp(56px,9vh,96px)" }}
    >
      <ImageReveal className="mx-auto max-w-[1600px] overflow-hidden">
        <div className="aspect-video w-full bg-rga-navy">
          <img
            src={src}
            alt={caseData.title}
            className="h-full w-full object-cover"
            loading="eager"
          />
        </div>
      </ImageReveal>
    </section>
  );
}

function MetaBar({ caseData, t }: { caseData: CaseData; t: Dictionary }) {
  const items = [
    { label: t.case.client, value: caseData.client },
    { label: t.case.role, value: caseData.roles.join(" · ") },
    { label: t.case.year, value: caseData.year },
    ...(caseData.platform
      ? [{ label: t.case.platform, value: caseData.platform }]
      : []),
  ];

  return (
    <section
      className="bg-rga-navy text-rga-cream"
      style={{ padding: "clamp(44px,7vh,72px) clamp(16px,4vw,40px)" }}
    >
      <div
        className="mx-auto grid max-w-[1440px] gap-6 md:gap-14"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))" }}
      >
        {items.map((item) => (
          <Reveal key={item.label}>
            <div className="mb-3 text-[11px] uppercase tracking-[0.18em] text-rga-cream opacity-50">
              {item.label}
            </div>
            <div
              className="font-rga-display text-rga-cream"
              style={{ fontSize: "clamp(20px,2vw,26px)" }}
            >
              {item.value}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Narrative({ caseData }: { caseData: CaseData }) {
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{
        paddingTop: "clamp(72px,12vh,140px)",
        paddingBottom: "clamp(24px,4vh,40px)",
      }}
    >
      <div className="mx-auto w-full max-w-[1000px]">
        {caseData.sections.map((section, i) => (
          <NarrativeSection key={i} section={section} slug={caseData.slug} />
        ))}
      </div>
    </section>
  );
}

function NarrativeSection({
  section,
  slug,
}: {
  section: CaseSection;
  slug: string;
}) {
  return (
    <div style={{ marginBottom: "clamp(56px,9vh,96px)" }}>
      <div
        className="border-l-2 border-rga-blood"
        style={{ paddingLeft: "clamp(20px,3vw,32px)", marginBottom: 28 }}
      >
        <Reveal>
          <h2
            className="m-0 font-rga-display font-semibold text-rga-navy"
            style={{ fontSize: "clamp(30px,4vw,52px)", lineHeight: 1.05 }}
          >
            {section.title}
          </h2>
        </Reveal>
        {section.subtitle && (
          <Reveal className="mt-3.5">
            <div className="text-[12px] uppercase tracking-[0.18em] text-rga-text-muted">
              {section.subtitle}
            </div>
          </Reveal>
        )}
      </div>
      <Reveal>
        <p
          className="m-0 max-w-[66ch] text-rga-navy-mid"
          style={{ fontSize: "clamp(16px,1.4vw,19px)", lineHeight: 1.75 }}
        >
          {section.body}
        </p>
      </Reveal>
      {section.image && (
        <ImageReveal className="my-14 overflow-hidden md:my-24">
          <div className="aspect-video w-full border border-rga-border bg-rga-cream">
            <img
              src={`${import.meta.env.BASE_URL}cases/${slug}/${section.image}`}
              alt={section.title}
              className="h-full w-full object-cover"
              loading="lazy"
            />
          </div>
        </ImageReveal>
      )}
    </div>
  );
}

function ProcessSection({
  process,
  title,
}: {
  process: CaseProcessPhase[];
  title: string;
}) {
  return (
    <section
      className="bg-rga-navy text-rga-cream"
      style={{ padding: "clamp(72px,12vh,140px) clamp(16px,4vw,40px)" }}
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <div
          className="border-l-2 border-rga-blood"
          style={{
            paddingLeft: "clamp(20px,3vw,32px)",
            marginBottom: "clamp(28px,4vh,48px)",
          }}
        >
          <Reveal>
            <h2
              className="m-0 font-rga-display font-semibold text-rga-cream"
              style={{ fontSize: "clamp(30px,4vw,52px)", lineHeight: 1.05 }}
            >
              {title}
            </h2>
          </Reveal>
        </div>
        <div>
          {process.map((phase, i) => (
            <div
              key={i}
              className="grid items-baseline gap-4 border-t border-rga-cream/[16%] py-6 sm:grid-cols-[56px_0.85fr_1.15fr] sm:gap-8 md:gap-12"
              style={
                i === process.length - 1
                  ? { borderBottom: "1px solid rgba(237,232,220,0.16)" }
                  : undefined
              }
            >
              <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-cream opacity-55">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3
                className="m-0 font-rga-display font-medium text-rga-cream"
                style={{ fontSize: "clamp(22px,2.6vw,32px)", lineHeight: 1.1 }}
              >
                {phase.phase}
              </h3>
              <p
                className="m-0 max-w-[52ch] text-rga-cream/[72%]"
                style={{ fontSize: "clamp(15px,1.3vw,17px)", lineHeight: 1.7 }}
              >
                {phase.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function ResultMetrics({ metrics }: { metrics: CaseResultMetric[] }) {
  return (
    <section
      className="bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingBottom: "clamp(72px,12vh,140px)" }}
    >
      <div
        className="mx-auto grid w-full max-w-[1000px] gap-10 md:gap-16"
        style={{ gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}
      >
        {metrics.map((metric, i) => (
          <Reveal key={i}>
            <div
              className="font-rga-display font-semibold"
              style={{
                fontSize: "clamp(52px,7vw,92px)",
                lineHeight: 0.95,
                letterSpacing: "-0.01em",
                color: metric.color === "navy" ? "#0F1A2E" : "#B8220E",
              }}
            >
              {metric.value}
            </div>
            <div className="mt-3.5 max-w-[24ch] text-[14px] leading-[1.5] text-rga-navy-mid">
              {metric.label}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Cta({ t }: { t: Dictionary }) {
  return (
    <section
      className="border-t border-rga-border bg-rga-cream-light"
      style={{ padding: "clamp(80px,14vh,160px) clamp(16px,4vw,40px)" }}
    >
      <div className="mx-auto w-full max-w-[1000px]">
        <Reveal className="mb-6">
          <Eyebrow>{t.case.ctaEyebrow}</Eyebrow>
        </Reveal>
        <h2
          className="m-0 max-w-[18ch] font-rga-display font-semibold text-rga-navy"
          style={{
            fontSize: "clamp(34px,5vw,72px)",
            lineHeight: 1.05,
            letterSpacing: "-0.015em",
          }}
        >
          <Reveal>
            <span className="inline-block">{t.case.ctaTitle}</span>
          </Reveal>
        </h2>
        <Reveal className="mt-6">
          <p
            className="m-0 max-w-[46ch] text-rga-navy-mid"
            style={{ fontSize: "clamp(16px,1.5vw,20px)", lineHeight: 1.6 }}
          >
            {t.case.ctaLead}
          </p>
        </Reveal>
        <div className="mt-10 flex flex-wrap gap-4">
          <Button
            variant="primary"
            data-cursor-link="1"
            href="mailto:rodrigoanselmodasilva@gmail.com?subject=Contato%20pelo%20portf%C3%B3lio"
          >
            {t.case.ctaEmail}
          </Button>
          <Button
            variant="secondary"
            data-cursor-link="1"
            href="https://wa.me/5548991304511"
          >
            {t.case.ctaWhatsapp}
          </Button>
        </div>
      </div>
    </section>
  );
}

function CaseNavStrip({
  lang,
  prev,
  next,
  prevLabel,
  nextLabel,
}: {
  lang: string;
  prev?: CaseData;
  next: CaseData;
  prevLabel: string;
  nextLabel: string;
}) {
  if (!prev) {
    return (
      <CaseNavLink
        lang={lang}
        target={next}
        label={nextLabel}
        direction="next"
      />
    );
  }

  return (
    <div className="grid grid-cols-2 divide-x divide-rga-cream/[14%] bg-rga-navy">
      <CaseNavLink
        lang={lang}
        target={prev}
        label={prevLabel}
        direction="prev"
      />
      <CaseNavLink
        lang={lang}
        target={next}
        label={nextLabel}
        direction="next"
      />
    </div>
  );
}

function CaseNavLink({
  lang,
  target,
  label,
  direction,
}: {
  lang: string;
  target: CaseData;
  label: string;
  direction: "prev" | "next";
}) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();
  const isPrev = direction === "prev";

  const arrow = (
    <span
      className={`flex-shrink-0 text-rga-blood transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        isPrev ? "group-hover:-translate-x-3" : "group-hover:translate-x-3"
      }`}
      style={{ fontSize: "clamp(18px,3.4vw,44px)" }}
    >
      {isPrev ? "←" : "→"}
    </span>
  );

  const text = (
    <div>
      <div className="mb-2.5 text-[11px] uppercase tracking-[0.2em] text-rga-cream opacity-50">
        {label}
      </div>
      <div className="flex flex-wrap items-baseline gap-4">
        <h3
          className="m-0 break-words font-rga-display font-semibold text-rga-cream transition-colors duration-[400ms] ease-out group-hover:text-rga-blood"
          style={{
            fontSize: "clamp(26px,3.4vw,44px)",
            lineHeight: 1,
            letterSpacing: "-0.01em",
          }}
        >
          {target.title}
        </h3>
        <span className="text-[12px] uppercase tracking-[0.14em] text-rga-text-muted">
          {target.roles.join(" · ")}
        </span>
      </div>
    </div>
  );

  return (
    <a
      href={`${import.meta.env.BASE_URL}${lang}/cases/${target.slug}`}
      data-cursor-link="1"
      className="group block bg-rga-navy text-rga-cream no-underline"
      style={{ padding: "clamp(20px,5vh,48px) clamp(12px,4vw,40px)" }}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        navigateWithWipe(() =>
          router.navigate({
            to: "/$lang/cases/$slug",
            params: { lang, slug: target.slug },
          }),
        );
      }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-3 sm:gap-6">
        {isPrev ? (
          <>
            {arrow}
            {text}
          </>
        ) : (
          <>
            {text}
            {arrow}
          </>
        )}
      </div>
    </a>
  );
}

function PageFooter({ t, lang }: { t: Dictionary; lang: string }) {
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  return (
    <footer
      className="border-t border-rga-cream/[14%] bg-rga-navy"
      style={{ padding: "30px clamp(16px,4vw,40px)" }}
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-wrap items-center justify-between gap-5">
        <a
          href={`${import.meta.env.BASE_URL}${lang}`}
          data-cursor-link="1"
          className="font-rga-display font-semibold text-rga-cream no-underline"
          style={{ fontSize: 18 }}
          onClick={(e) => {
            if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            e.preventDefault();
            navigateWithWipe(() =>
              router.navigate({ to: "/$lang", params: { lang } }),
            );
          }}
        >
          Rodrigo Anselmo
        </a>
        <span className="text-[12px] uppercase tracking-[0.12em] text-rga-cream opacity-50">
          {t.case.footerLine}
        </span>
      </div>
    </footer>
  );
}
