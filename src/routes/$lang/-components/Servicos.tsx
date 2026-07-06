import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Servicos({ t }: { t: Dictionary }) {
  return (
    <section
      id="servicos"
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
              {t.servicos.title}
            </h2>
          </Reveal>
          <Reveal>
            <Eyebrow>{t.servicos.countLabel}</Eyebrow>
          </Reveal>
        </div>

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          style={{ borderTop: "1px solid #D4CFC6" }}
        >
          {t.servicos.items.map((service, i) => (
            <AccordionItem
              key={service.title}
              value={`item-${i}`}
              className="border-rga-border"
            >
              <AccordionTrigger className="py-8 hover:no-underline">
                <div
                  className="grid w-full items-center gap-4 md:gap-12"
                  style={{ gridTemplateColumns: "64px 1fr" }}
                >
                  <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-blood">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className="font-rga-display font-medium"
                    style={{
                      fontSize: "clamp(24px,3.6vw,50px)",
                      lineHeight: 1.08,
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {service.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div
                  className="flex flex-wrap items-start gap-8 md:gap-16"
                  style={{ paddingLeft: "clamp(80px,calc(64px + 3vw),112px)" }}
                >
                  <p
                    className="m-0 max-w-[52ch] text-rga-navy-mid"
                    style={{
                      fontSize: "clamp(16px,1.4vw,18px)",
                      lineHeight: 1.7,
                    }}
                  >
                    {service.body}
                  </p>
                  <ul
                    className="m-0 flex flex-col gap-2.5 p-0"
                    style={{ listStyle: "none", minWidth: 180 }}
                  >
                    {service.tags.map((tag) => (
                      <li
                        key={tag}
                        className="text-[12px] uppercase tracking-[0.12em] text-rga-text-muted"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
