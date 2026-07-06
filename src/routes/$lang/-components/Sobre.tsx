import { Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Sobre({ t }: { t: Dictionary }) {
  return (
    <section
      id="sobre"
      className="relative overflow-hidden border-t bg-rga-cream-light px-4 text-rga-navy sm:px-6 md:px-10"
      style={{
        padding: "clamp(90px,14vh,160px) clamp(16px,4vw,40px)",
        borderColor: "#D4CFC6",
      }}
    >
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-24">
        <div>
          <Reveal className="mb-9">
            <Eyebrow>{t.sobre.eyebrow}</Eyebrow>
          </Reveal>
          {t.sobre.paragraphs.map((paragraph, i) => (
            <Reveal key={i} className="mb-6">
              <p
                className="m-0 max-w-[60ch] text-rga-navy-mid"
                style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: 1.7 }}
              >
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal>
            <p
              className="m-0 border-l-2 border-rga-blood font-rga-display italic text-rga-navy"
              style={{
                fontSize: "clamp(22px,2.4vw,30px)",
                lineHeight: 1.4,
                paddingLeft: 22,
              }}
            >
              {t.sobre.quote}
            </p>
          </Reveal>
        </div>
        <Reveal>
          <div className="bg-rga-navy p-[18px]">
            <div
              className="relative overflow-hidden"
              style={{ aspectRatio: "4/5" }}
            >
              <img
                src={`${import.meta.env.BASE_URL}rodrigo.jpg`}
                alt={t.sobre.photoLabel}
                loading="lazy"
                className="block h-full w-full object-cover"
                style={{
                  objectPosition: "60% 40%",
                  filter: "grayscale(1) contrast(1.08)",
                }}
              />
            </div>
            <div className="mt-3.5 flex items-center gap-2.5">
              <span className="block h-[1.5px] w-6 bg-rga-blood" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-75">
                {t.sobre.photoLabel}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
