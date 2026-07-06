import type { Locale } from "@/i18n/config";

export type LocalizedText = Record<Locale, string>;

export interface CaseSection {
  title: string;
  subtitle?: string;
  body: string;
  image?: string;
}

export interface CaseProcessPhase {
  phase: string;
  body: string;
}

export interface CaseResultMetric {
  value: string;
  color?: "blood" | "navy";
  label: string;
}

export interface CaseData {
  slug: string;
  n: string;
  title: string;
  summary: string;
  cover: string;
  client: string;
  tools: string[];
  year: string;
  roles: string[];
  platform?: string;
  sections: CaseSection[];
  process?: CaseProcessPhase[];
  resultMetrics?: CaseResultMetric[];
}

export interface LocalizedCaseSection {
  title: LocalizedText;
  subtitle?: LocalizedText;
  body: LocalizedText;
  image?: string;
}

export interface LocalizedCaseProcessPhase {
  phase: LocalizedText;
  body: LocalizedText;
}

export interface LocalizedCaseResultMetric {
  value: string;
  color?: "blood" | "navy";
  label: LocalizedText;
}

export interface LocalizedCaseData {
  slug: string;
  n: string;
  cover: string;
  client: string;
  tools: string[];
  year: string;
  roles: string[];
  platform?: string;
  title: LocalizedText;
  summary: LocalizedText;
  sections: LocalizedCaseSection[];
  process?: LocalizedCaseProcessPhase[];
  resultMetrics?: LocalizedCaseResultMetric[];
}
