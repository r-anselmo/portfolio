import { motion } from "motion/react";
import { Reveal, Eyebrow, useParallaxFloat } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Diferencial({ t }: { t: Dictionary }) {
  const { ref, transform } = useParallaxFloat<HTMLImageElement>(18);

  return (
    <section
      id="diferencial"
      className="relative flex min-h-[640px] items-center overflow-hidden border-t bg-rga-cream-light"
      style={{ borderColor: "#D4CFC6" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[-4%] hidden w-[48%] overflow-hidden bg-rga-navy md:block"
        style={{ clipPath: "polygon(18% 0,100% 0,100% 100%,0 100%)" }}
      >
        <motion.img
          ref={ref}
          src={`${import.meta.env.BASE_URL}rodrigo.jpg`}
          alt="Rodrigo Anselmo"
          loading="lazy"
          className="absolute h-[112%] w-[112%] object-cover"
          style={{
            inset: "-6%",
            objectPosition: "52% 40%",
            filter: "grayscale(1) contrast(1.06)",
            transform,
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(103deg,#0F1A2E 0%,rgba(15,26,46,0.72) 12%,rgba(15,26,46,0) 34%)",
          }}
        />
      </div>
      <div
        className="relative z-[2] mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10"
        style={{ padding: "clamp(80px,12vh,128px) clamp(16px,4vw,40px)" }}
      >
        <div className="max-w-full md:max-w-[52%]" style={{ minWidth: 320 }}>
          <Reveal className="mb-6">
            <Eyebrow>{t.diferencial.eyebrow}</Eyebrow>
          </Reveal>
          <h2
            className="m-0 mb-7 font-rga-display font-semibold text-rga-navy"
            style={{
              fontSize: "clamp(30px,4.4vw,58px)",
              lineHeight: 1.06,
              letterSpacing: "-0.008em",
            }}
          >
            <Reveal>
              <span className="inline-block">{t.diferencial.title}</span>
            </Reveal>
          </h2>
          <Reveal>
            <p
              className="m-0 max-w-[52ch] text-rga-navy-mid"
              style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: 1.7 }}
            >
              {t.diferencial.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
