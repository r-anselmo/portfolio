import { createFileRoute, Outlet, notFound } from "@tanstack/react-router";
import { useEffect } from "react";
import { Consent } from "@/components/Consent";
import { OpeningLine } from "@/components/OpeningLine";
import { isLocale } from "@/i18n/config";
import type { Locale } from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { dictionaries } from "@/i18n/dictionaries";

export const Route = createFileRoute("/$lang")({
  beforeLoad: ({ params }) => {
    if (!isLocale(params.lang)) {
      throw notFound();
    }
    return { locale: params.lang as Locale };
  },
  component: LangLayout,
});

function LangLayout() {
  const { locale } = Route.useRouteContext();
  const dictionary = dictionaries[locale as Locale];

  useEffect(() => {
    const langAttr = locale === "pt" ? "pt-BR" : locale === "es" ? "es" : "en";
    document.documentElement.lang = langAttr;
  }, [locale]);

  return (
    <I18nProvider locale={locale as Locale} dictionary={dictionary}>
      <OpeningLine locale={locale as Locale} />
      <Consent locale={locale as Locale} />
      <Outlet />
    </I18nProvider>
  );
}
