import type { FormEvent } from "react";
import { useMagnetic, Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Contato({ t }: { t: Dictionary }) {
  const magneticRef = useMagnetic<HTMLButtonElement>();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nome =
      (form.elements.namedItem("nome") as HTMLInputElement)?.value.trim() ?? "";
    const email =
      (form.elements.namedItem("email") as HTMLInputElement)?.value.trim() ??
      "";
    const mensagem =
      (
        form.elements.namedItem("mensagem") as HTMLTextAreaElement
      )?.value.trim() ?? "";
    const subject = encodeURIComponent(
      `${t.contatoV2.mailSubjectPrefix} — ${nome || t.contatoV2.mailNoName}`,
    );
    const body = encodeURIComponent(`${mensagem}\n\n— ${nome}\n${email}`);
    window.location.href = `mailto:rodrigoanselmodasilva@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contato"
      className="relative overflow-hidden bg-rga-navy px-4 text-rga-cream sm:px-6 md:px-10"
      style={{ padding: "clamp(90px,14vh,170px) clamp(16px,4vw,40px) 0" }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>{t.contatoV2.eyebrow}</Eyebrow>
        </Reveal>
        <h2
          className="m-0 max-w-[16ch] font-rga-display font-medium"
          style={{
            marginBottom: "clamp(48px,8vh,80px)",
            fontSize: "clamp(38px,7vw,110px)",
            lineHeight: 1,
            letterSpacing: "-0.015em",
          }}
        >
          <Reveal>
            <span className="inline-block">{t.contatoV2.title}</span>
          </Reveal>
        </h2>

        <div
          className="grid gap-10 md:grid-cols-2 md:gap-24"
          style={{ paddingBottom: "clamp(64px,10vh,110px)" }}
        >
          <Reveal>
            <p
              className="m-0 mb-11 max-w-[42ch] text-rga-cream/[78%]"
              style={{ fontSize: "clamp(17px,1.6vw,21px)", lineHeight: 1.6 }}
            >
              {t.contatoV2.lead}
            </p>
            <div className="flex flex-col gap-5">
              <a
                href="mailto:rodrigoanselmodasilva@gmail.com"
                data-cursor-link="1"
                className="font-rga-display text-rga-cream no-underline"
                style={{ fontSize: "clamp(20px,2vw,28px)" }}
              >
                rodrigoanselmodasilva@gmail.com
              </a>
              <a
                href="https://wa.me/5548991304511"
                data-cursor-link="1"
                className="font-rga-display text-rga-cream no-underline"
                style={{ fontSize: "clamp(20px,2vw,28px)" }}
              >
                {t.contatoV2.whatsappLabel}
              </a>
            </div>
          </Reveal>

          <Reveal>
            <form onSubmit={handleSubmit} className="flex flex-col gap-7">
              <label className="flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
                  {t.contatoV2.formName}
                </span>
                <input
                  name="nome"
                  type="text"
                  required
                  className="border-0 border-b bg-transparent text-[16px] text-rga-cream outline-none"
                  style={{
                    borderColor: "rgba(237,232,220,0.3)",
                    padding: "12px 0",
                  }}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
                  {t.contatoV2.formEmail}
                </span>
                <input
                  name="email"
                  type="email"
                  required
                  className="border-0 border-b bg-transparent text-[16px] text-rga-cream outline-none"
                  style={{
                    borderColor: "rgba(237,232,220,0.3)",
                    padding: "12px 0",
                  }}
                />
              </label>
              <label className="flex flex-col gap-2">
                <span className="text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
                  {t.contatoV2.formMessage}
                </span>
                <textarea
                  name="mensagem"
                  rows={4}
                  required
                  className="resize-y border-0 border-b bg-transparent text-[16px] text-rga-cream outline-none"
                  style={{
                    borderColor: "rgba(237,232,220,0.3)",
                    padding: "12px 0",
                  }}
                />
              </label>
              <button
                ref={magneticRef}
                type="submit"
                data-cursor-link="1"
                className="self-start bg-rga-blood text-[13px] font-medium uppercase tracking-[0.1em] text-rga-cream-light"
                style={{ padding: "17px 34px" }}
              >
                {t.contatoV2.formSubmit}
              </button>
            </form>
          </Reveal>
        </div>

        <footer
          className="flex flex-wrap items-center justify-between gap-5 border-t py-8"
          style={{ borderColor: "rgba(237,232,220,0.14)" }}
        >
          <span
            className="font-rga-display font-semibold text-rga-cream"
            style={{ fontSize: 19 }}
          >
            Rodrigo Anselmo
          </span>
          <span className="text-[12px] uppercase tracking-[0.12em] text-rga-cream opacity-50">
            {t.footerV2.tagline}
          </span>
        </footer>
      </div>
    </section>
  );
}
