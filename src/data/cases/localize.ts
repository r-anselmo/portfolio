import type { Locale } from "@/i18n/config";
import type { CaseData, LocalizedCaseData } from "./types";

function pick(text: Record<Locale, string>, locale: Locale): string {
  return text[locale] || text.pt;
}

export function localizeCase(c: LocalizedCaseData, locale: Locale): CaseData {
  return {
    slug: c.slug,
    n: c.n,
    cover: c.cover,
    client: c.client,
    tools: c.tools,
    year: c.year,
    roles: c.roles,
    platform: c.platform,
    title: pick(c.title, locale),
    summary: pick(c.summary, locale),
    sections: c.sections.map((s) => ({
      title: pick(s.title, locale),
      subtitle: s.subtitle ? pick(s.subtitle, locale) : undefined,
      body: pick(s.body, locale),
      image: s.image,
    })),
    process: c.process?.map((p) => ({
      phase: pick(p.phase, locale),
      body: pick(p.body, locale),
    })),
    resultMetrics: c.resultMetrics?.map((m) => ({
      value: m.value,
      color: m.color,
      label: pick(m.label, locale),
    })),
  };
}
