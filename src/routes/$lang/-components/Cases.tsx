import { useEffect, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import {
  motion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
} from "motion/react";
import { Reveal, Eyebrow, useRgaNavigate } from "@/components/rga";
import { cases, localizeCase } from "@/data/cases";
import { homeCases } from "@/data/cases/home";
import { stories } from "@/data/cases/stories";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";

export function Cases({
  t,
  locale,
  lang,
}: {
  t: Dictionary;
  locale: Locale;
  lang: string;
}) {
  const covers = [
    ...stories.flatMap((s) =>
      s.cover
        ? [
            {
              slug: s.slug,
              cover: s.cover,
              title: s.content[locale].product,
            },
          ]
        : [],
    ),
    ...cases
      .filter((c) => !stories.some((s) => s.slug === c.slug))
      .map((c) => localizeCase(c, locale)),
  ];
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 24, stiffness: 220 });
  const springY = useSpring(y, { damping: 24, stiffness: 220 });
  const transform = useMotionTemplate`translate(${springX}px, ${springY}px) translate(-50%, -50%) scale(${hoveredSlug !== null ? 1 : 0.92})`;

  useEffect(() => {
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (!fine) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <section
      id="cases"
      className="relative overflow-hidden bg-rga-cream-light px-4 text-rga-navy sm:px-6 md:px-10"
      style={{ padding: "clamp(90px,14vh,160px) clamp(16px,4vw,40px)" }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <Reveal>
            <h2
              className="m-0 font-rga-display font-medium"
              style={{
                fontSize: "clamp(34px,5vw,72px)",
                lineHeight: 1,
                letterSpacing: "-0.01em",
              }}
            >
              {t.casesV2.eyebrow}
            </h2>
          </Reveal>
          <Reveal>
            <Eyebrow>{t.casesV2.countLabel}</Eyebrow>
          </Reveal>
        </div>

        <div>
          {homeCases.map((c, i) => {
            const { slug } = c;
            const content = (
              <>
                <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-text-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="min-w-0">
                  <span
                    className="block font-rga-display font-medium"
                    style={{
                      fontSize: "clamp(28px,3.8vw,54px)",
                      lineHeight: 1.05,
                      letterSpacing: "-0.01em",
                      color:
                        hoveredSlug && hoveredSlug === slug
                          ? "#B8220E"
                          : undefined,
                      transition: "color 400ms ease",
                    }}
                  >
                    {c.title}
                  </span>
                  <span
                    className="mt-2 block max-w-[60ch] text-rga-navy-mid"
                    style={{
                      fontSize: "clamp(15px,1.3vw,18px)",
                      lineHeight: 1.6,
                    }}
                  >
                    {c.line[locale]}
                  </span>
                  {!slug && (
                    <span className="mt-3 block text-[12px] uppercase tracking-[0.14em] text-rga-text-muted">
                      {t.casesV2.soon}
                    </span>
                  )}
                </span>
              </>
            );
            const rowClass =
              "grid grid-cols-[32px_1fr_24px] items-start gap-3 border-t border-rga-border py-6 text-inherit no-underline last:border-b md:grid-cols-[64px_1fr_44px] md:gap-12 md:py-9";

            if (!slug) {
              return (
                <div key={c.title} className={rowClass}>
                  {content}
                </div>
              );
            }

            const hovered = hoveredSlug === slug;
            return (
              <Link
                key={c.title}
                to="/$lang/cases/$slug"
                params={{ lang, slug }}
                data-cursor-link="1"
                className={rowClass}
                onMouseEnter={() => setHoveredSlug(slug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
                    return;
                  e.preventDefault();
                  navigateWithWipe(() =>
                    router.navigate({
                      to: "/$lang/cases/$slug",
                      params: { lang, slug },
                    }),
                  );
                }}
              >
                {content}
                <span
                  aria-hidden="true"
                  className="justify-self-end text-[20px] text-rga-blood"
                  style={{
                    transform: hovered ? "translateX(0)" : "translateX(-8px)",
                    transition: "transform 400ms cubic-bezier(0.16,1,0.3,1)",
                  }}
                >
                  →
                </span>
              </Link>
            );
          })}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] overflow-hidden bg-rga-navy"
        style={{
          width: "clamp(260px,24vw,380px)",
          aspectRatio: "4/3",
          transform,
          opacity: covers.some((c) => c.slug === hoveredSlug) ? 1 : 0,
          transition: "opacity 360ms ease",
        }}
      >
        {covers.map((c) => (
          <img
            key={c.slug}
            src={`${import.meta.env.BASE_URL}cases/${c.slug}/${c.cover}`}
            alt={c.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: hoveredSlug === c.slug ? 1 : 0,
              transition: "opacity 260ms ease",
            }}
          />
        ))}
      </motion.div>
    </section>
  );
}
