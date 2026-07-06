import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { RgaChrome } from "@/components/rga";
import { useI18n, useLocale } from "@/i18n/context";
import { isLocale, OG_LOCALES, SITE_ORIGIN } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { dictionaries } from "@/i18n/dictionaries";
import { HomeLoader } from "./-components/HomeLoader";
import { HomeNav } from "./-components/HomeNav";
import { MobileMenu } from "./-components/MobileMenu";
import { Hero } from "./-components/Hero";
import { Manifesto } from "./-components/Manifesto";
import { Cases } from "./-components/Cases";
import { Diferencial } from "./-components/Diferencial";
import { Process } from "./-components/Process";
import { Servicos } from "./-components/Servicos";
import { Sobre } from "./-components/Sobre";
import { Contato } from "./-components/Contato";

export const Route = createFileRoute("/$lang/")({
  head: ({ params }) => {
    const locale = isLocale(params.lang) ? (params.lang as Locale) : "pt";
    const dict = dictionaries[locale];
    const base = `${SITE_ORIGIN}/portfolio`;
    return {
      meta: [
        { title: dict.meta.title },
        { name: "description", content: dict.meta.description },
        { property: "og:title", content: dict.meta.title },
        { property: "og:description", content: dict.meta.description },
        { property: "og:locale", content: OG_LOCALES[locale] },
        { property: "og:url", content: `${base}/${locale}/` },
        { property: "og:type", content: "website" },
      ],
      links: [
        { rel: "canonical", href: `${base}/${locale}/` },
        { rel: "alternate", hreflang: "pt-BR", href: `${base}/pt/` },
        { rel: "alternate", hreflang: "en", href: `${base}/en/` },
        { rel: "alternate", hreflang: "es", href: `${base}/es/` },
        { rel: "alternate", hreflang: "x-default", href: `${base}/pt/` },
      ],
    };
  },
  component: Index,
});

function Index() {
  const t = useI18n();
  const locale = useLocale();
  const { lang } = Route.useParams();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <RgaChrome wipeLabel="Rodrigo Anselmo" skipIntroWipe>
      <HomeLoader />
      <div className="relative w-full overflow-x-clip bg-rga-cream-light font-rga-body text-rga-navy">
        <HomeNav
          t={t}
          menuOpen={menuOpen}
          onMenuToggle={() => setMenuOpen((v) => !v)}
        />
        <MobileMenu t={t} open={menuOpen} onClose={() => setMenuOpen(false)} />
        <Hero t={t} />
        <Manifesto t={t} />
        <Cases t={t} locale={locale} lang={lang} />
        <Diferencial t={t} />
        <Process t={t} />
        <Servicos t={t} />
        <Sobre t={t} />
        <Contato t={t} />
      </div>
    </RgaChrome>
  );
}
