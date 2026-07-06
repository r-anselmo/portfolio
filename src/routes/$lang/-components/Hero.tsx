import { Reveal, Eyebrow, useWordRotator } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Hero({ t }: { t: Dictionary }) {
  const { word } = useWordRotator(t.heroV2.rotatorWords);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingTop: 140, paddingBottom: 80 }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>
            {t.heroV2.eyebrowGrowth} {t.heroV2.eyebrowLawDesign}
          </Eyebrow>
        </Reveal>

        <h1
          className="m-0 font-rga-display font-semibold text-rga-navy"
          style={{
            lineHeight: 1.08,
            letterSpacing: "-0.015em",
            fontSize: "clamp(44px,9vw,150px)",
          }}
        >
          <Reveal>
            <span className="inline-block">{t.heroV2.titlePrefix}</span>
          </Reveal>
          <Reveal>
            <span className="inline-block italic text-rga-blood">{word}</span>
          </Reveal>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-8 md:mt-16">
          <Reveal className="max-w-[46ch]">
            <p
              className="m-0 text-rga-navy-mid"
              style={{ fontSize: "clamp(17px,1.6vw,21px)", lineHeight: 1.6 }}
            >
              {t.heroV2.lead}
            </p>
          </Reveal>
          <Reveal>
            <span className="text-[12px] uppercase tracking-[0.16em] text-rga-text-muted">
              {t.heroV2.locationLine}
            </span>
          </Reveal>
        </div>
      </div>

      <Reveal className="absolute bottom-[30px] left-1/2">
        <span
          className="text-[11px] uppercase tracking-[0.24em] text-rga-text-muted"
          style={{ transform: "translateX(-50%)", display: "inline-block" }}
        >
          {t.heroV2.scrollCue}
        </span>
      </Reveal>
    </section>
  );
}
