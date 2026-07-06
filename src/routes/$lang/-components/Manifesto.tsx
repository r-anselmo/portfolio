import { Reveal, Eyebrow, useParallaxFloat } from "@/components/rga";
import { motion } from "motion/react";
import type { Dictionary } from "@/i18n/types";

const TOTEM_PATHS_NAVY = [
  "M509.575 416.767L454.184 320.826V449.239L539.764 534.82L625.345 449.239V320.826L569.953 416.767V303.114L601.728 248.077L539.764 140.752L477.8 248.077L509.575 303.114V416.767Z",
  "M539.793 940V742.214H497.807V814.539C450.575 848.487 405.968 902.116 404 940H539.793Z",
  "M539.793 940V742.214H581.779V814.539C629.011 848.487 673.618 902.116 675.586 940H539.793Z",
  "M445.328 653.139C445.824 653.11 446.323 653.094 446.826 653.094C460.904 653.094 472.317 664.482 472.317 678.531C472.317 692.579 460.904 703.967 446.826 703.967C446.323 703.967 445.824 703.951 445.328 703.922V777.285L485.813 736.886L497.809 736.929V801.254H539.793V552.843H521.8L445.328 476.531V653.139ZM493.31 590.249C513.184 590.249 529.297 606.327 529.297 626.16C529.297 645.993 513.184 662.072 493.31 662.072C473.435 662.071 457.323 645.993 457.323 626.16C457.323 606.328 473.435 590.249 493.31 590.249Z",
];
const TOTEM_PATH_BLOOD =
  "M634.258 653.139C633.762 653.11 633.263 653.094 632.76 653.094C618.682 653.094 607.269 664.482 607.269 678.531C607.269 692.579 618.682 703.967 632.76 703.967C633.263 703.967 633.762 703.951 634.258 703.922V777.285L593.772 736.886L581.777 736.929V801.254H539.793V552.843H557.786L634.258 476.531V653.139ZM586.276 590.249C566.402 590.249 550.289 606.327 550.289 626.16C550.289 645.993 566.401 662.072 586.276 662.072C606.151 662.071 622.263 645.993 622.263 626.16C622.263 606.328 606.151 590.249 586.276 590.249Z";

export function Manifesto({ t }: { t: Dictionary }) {
  const { ref, transform } = useParallaxFloat<SVGSVGElement>(24);

  return (
    <section
      id="manifesto"
      className="relative overflow-hidden bg-rga-navy px-4 text-rga-cream sm:px-6 md:px-10"
      style={{ padding: "clamp(110px,18vh,200px) clamp(16px,4vw,40px)" }}
    >
      <motion.svg
        ref={ref}
        aria-hidden="true"
        viewBox="384 110 312 860"
        preserveAspectRatio="xMidYMax meet"
        style={{
          position: "absolute",
          right: "-6%",
          bottom: "-12%",
          height: "135%",
          width: "auto",
          zIndex: 0,
          pointerEvents: "none",
          transform,
        }}
      >
        {TOTEM_PATHS_NAVY.map((d, i) => (
          <path key={i} d={d} fill="#1A2B47" />
        ))}
        <path d={TOTEM_PATH_BLOOD} fill="#3B1410" />
      </motion.svg>

      <div className="relative z-[1] mx-auto w-full max-w-[1240px]">
        <Reveal className="mb-10 md:mb-16">
          <Eyebrow>{t.manifesto.eyebrow}</Eyebrow>
        </Reveal>

        <div className="grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:gap-24 md:items-end">
          <h2
            className="m-0 max-w-[13ch] font-rga-display font-medium"
            style={{
              lineHeight: 1.1,
              letterSpacing: "-0.01em",
              fontSize: "clamp(34px,5.6vw,86px)",
            }}
          >
            <Reveal>
              <span className="inline-block">
                {t.manifesto.titlePlain}{" "}
                <span className="italic text-rga-blood">
                  {t.manifesto.titleItalic}
                </span>
              </span>
            </Reveal>
          </h2>

          <div>
            <Reveal className="mb-8">
              <p
                className="m-0 max-w-[34ch] text-rga-cream/[70%]"
                style={{ fontSize: "clamp(16px,1.5vw,20px)", lineHeight: 1.6 }}
              >
                {t.manifesto.lead}
              </p>
            </Reveal>
            <h3
              className="m-0 max-w-[16ch] font-rga-display font-medium"
              style={{ lineHeight: 1.14, fontSize: "clamp(24px,2.8vw,42px)" }}
            >
              <Reveal>
                <span className="inline-block">
                  {t.manifesto.subtitlePlain}{" "}
                  <span className="italic text-rga-blood">
                    {t.manifesto.subtitleItalic}
                  </span>
                </span>
              </Reveal>
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
