import { motion } from "motion/react";
import { Eyebrow, useHorizontalScroll } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Process({ t }: { t: Dictionary }) {
  const { outerRef, trackRef, x, barWidth, travel, isFlat } =
    useHorizontalScroll();

  const titlePanel = (
    <div className="flex-none" style={{ paddingRight: "clamp(0px,2vw,40px)" }}>
      <div className="mb-5">
        <Eyebrow className="text-rga-cream/60">{t.process.eyebrow}</Eyebrow>
      </div>
      <h2
        className="relative m-0 font-rga-display font-semibold text-rga-cream"
        style={{
          fontSize: "clamp(64px,13vw,200px)",
          lineHeight: 0.9,
          letterSpacing: "-0.02em",
          whiteSpace: isFlat ? "normal" : "nowrap",
        }}
      >
        {t.process.title}
      </h2>
      <p
        className="m-0 mt-6 max-w-[30ch] font-rga-display italic text-rga-cream"
        style={{ fontSize: "clamp(22px,2.4vw,34px)", lineHeight: 1.25 }}
      >
        {t.process.lead}
      </p>
      <div className="mt-9 flex items-center gap-3.5 text-[12px] uppercase tracking-[0.16em] text-rga-cream opacity-50">
        <span>{t.process.scrollLabel}</span>
        <span style={{ fontSize: 16 }}>→</span>
        <span>{t.process.movementsLabel}</span>
      </div>
    </div>
  );

  const steps = t.process.steps.map((step) => (
    <div
      key={step.num}
      className="flex-none self-start"
      style={{
        flexBasis: "clamp(300px,40vw,540px)",
        paddingTop: isFlat ? 0 : "clamp(100px,22vh,220px)",
      }}
    >
      <span className="tabular-nums mb-5 block text-[14px] tracking-[0.12em] text-rga-blood">
        {step.num}
      </span>
      <h3
        className="m-0 mb-6 max-w-[14ch] font-rga-display font-semibold text-rga-cream"
        style={{
          fontSize: "clamp(30px,3.6vw,54px)",
          lineHeight: 1.02,
          letterSpacing: "-0.01em",
        }}
      >
        {step.title}
      </h3>
      <p
        className="m-0 max-w-[44ch] text-rga-cream/[72%]"
        style={{ fontSize: "clamp(16px,1.4vw,18px)", lineHeight: 1.7 }}
      >
        {step.body}
      </p>
    </div>
  ));

  const example = (
    <aside
      className="flex-none self-start border-l-2 border-rga-blood"
      style={{
        flexBasis: "clamp(300px,40vw,540px)",
        paddingLeft: "clamp(20px,2vw,32px)",
        marginTop: isFlat ? 0 : "clamp(100px,22vh,220px)",
      }}
    >
      <div className="mb-5 text-[12px] uppercase tracking-[0.16em] text-rga-cream/70">
        {t.process.example.label}
      </div>
      <p
        className="m-0 max-w-[30ch] font-rga-display text-rga-cream"
        style={{ fontSize: "clamp(22px,2.2vw,32px)", lineHeight: 1.3 }}
      >
        {t.process.example.body}
      </p>
      <p className="m-0 mt-5 max-w-[48ch] text-[14px] leading-[1.6] text-rga-cream/70">
        {t.process.example.note}
      </p>
    </aside>
  );

  if (isFlat) {
    return (
      <section
        id="process"
        className="bg-rga-navy"
        style={{ padding: "clamp(56px,8vh,96px) clamp(16px,4vw,40px)" }}
      >
        <div className="flex flex-col gap-10 md:gap-16">
          {titlePanel}
          {steps}
          {example}
        </div>
      </section>
    );
  }

  return (
    <section id="process" className="relative bg-rga-navy">
      <div
        ref={outerRef}
        className="relative"
        style={{ height: `calc(100vh + ${travel}px)` }}
      >
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            className="flex items-center"
            style={{
              gap: "clamp(56px,7vw,140px)",
              padding: "0 clamp(16px,4vw,40px)",
              x,
            }}
          >
            {titlePanel}
            {steps}
            {example}
          </motion.div>
          <div
            className="absolute bottom-10"
            style={{
              left: "clamp(16px,4vw,40px)",
              right: "clamp(16px,4vw,40px)",
              height: 1,
              background: "rgba(237,232,220,0.16)",
            }}
          >
            <motion.div
              className="h-full bg-rga-blood"
              style={{ width: barWidth }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
