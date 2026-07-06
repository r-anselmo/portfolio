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
  const localizedCases = cases.map((c) => localizeCase(c, locale));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 24, stiffness: 220 });
  const springY = useSpring(y, { damping: 24, stiffness: 220 });
  const transform = useMotionTemplate`translate(${springX}px, ${springY}px) translate(-50%, -50%) scale(${hoveredIndex !== null ? 1 : 0.92})`;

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
          {localizedCases.map((c, i) => (
            <Link
              key={c.slug}
              to="/$lang/cases/$slug"
              params={{ lang, slug: c.slug }}
              data-cursor-link="1"
              className="grid items-center gap-4 border-t py-6 no-underline last:border-b md:gap-12 md:py-10"
              style={{
                gridTemplateColumns: "64px 1fr auto 44px",
                borderColor: "#D4CFC6",
                color: "inherit",
                opacity: hoveredIndex === null || hoveredIndex === i ? 1 : 0.35,
                paddingLeft: hoveredIndex === i ? 18 : 0,
                transition:
                  "opacity 400ms ease, padding-left 500ms cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0)
                  return;
                e.preventDefault();
                navigateWithWipe(() =>
                  router.navigate({
                    to: "/$lang/cases/$slug",
                    params: { lang, slug: c.slug },
                  }),
                );
              }}
            >
              <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-text-muted">
                {c.n}
              </span>
              <span
                className="font-rga-display font-medium"
                style={{
                  fontSize: "clamp(30px,4.6vw,64px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  color: hoveredIndex === i ? "#B8220E" : undefined,
                  transition: "color 400ms ease",
                }}
              >
                {c.title}
              </span>
              <span className="hidden text-right text-[12px] uppercase tracking-[0.14em] text-rga-text-muted sm:inline">
                {c.roles.join(" · ")}
              </span>
              <span
                className="justify-self-end -translate-x-2 text-[20px] text-rga-blood opacity-0 [@media(hover:none)]:translate-x-0 [@media(hover:none)]:opacity-100"
                style={{
                  opacity: hoveredIndex === i ? 1 : undefined,
                  transform: hoveredIndex === i ? "translateX(0)" : undefined,
                  transition: "all 400ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] overflow-hidden bg-rga-navy"
        style={{
          width: "clamp(260px,24vw,380px)",
          aspectRatio: "4/3",
          transform,
          opacity: hoveredIndex !== null ? 1 : 0,
          transition: "opacity 360ms ease",
        }}
      >
        {localizedCases.map((c, i) => (
          <img
            key={c.slug}
            src={`${import.meta.env.BASE_URL}cases/${c.slug}/${c.cover}`}
            alt={c.title}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
            style={{
              opacity: hoveredIndex === i ? 1 : 0,
              transition: "opacity 260ms ease",
            }}
          />
        ))}
      </motion.div>
    </section>
  );
}
