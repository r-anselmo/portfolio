import type { Locale } from "@/i18n/config";

export interface StoryScreen {
  /** Arquivo em public/cases/<slug>/ */
  file: string;
  width: number;
  height: number;
  /** Sem valor = celular. "plain" é imagem que já traz a própria moldura. */
  frame?: "desktop" | "card" | "plain";
  /** Recorte ampliado para telas estreitas, onde a tela inteira fica ilegível. */
  mobile?: { file: string; width: number; height: number };
}

export interface StoryChart {
  title: string;
  bars: { label: string; value: number; display: string }[];
  note: string;
}

export interface StoryFigure {
  screen: string;
  alt: string;
  caption: string;
}

export interface StoryChange {
  title: string;
  body: string[];
  why: string;
  trade?: { label: string; text: string };
  /** duo: peças na mesma altura. strip: linha do tempo, que desliza no celular. */
  layout?: "duo" | "strip";
  figures: StoryFigure[];
}

export interface StoryContent {
  product: string;
  status: string;
  title: string;
  summary: string;
  facts: { label: string; value: string }[];
  hero: StoryFigure[];
  context: {
    title: string;
    body: string[];
    /** Telas de celular, lado a lado. */
    figures?: StoryFigure[];
    stats?: { value: string; label: string }[];
    statsNote?: string;
    chart?: StoryChart;
    closing?: string;
  };
  bet?: { title: string; statement: string; note?: string };
  path?: {
    title: string;
    steps: { title: string; body: string }[];
    /** Recortes dos quadros de trabalho: pesquisa, mapas e análises. */
    figures?: StoryFigure[];
  };
  changes: {
    title: string;
    whyLabel: string;
    /** Quando os itens são só uma parte do trabalho, diz isso logo no início. */
    lead?: { text: string; link: string };
    items: StoryChange[];
    /** Lista completa, em texto, depois dos itens detalhados. */
    all?: {
      title: string;
      note: string;
      groups: { label: string; kinds: { label: string; items: string[] }[] }[];
    };
  };
  results: {
    title: string;
    items: { date: string; text: string }[];
    pendingTitle: string;
    pending: string;
  };
  lessons?: { title: string; items: { title: string; body: string }[] };
}

export interface CaseStory {
  slug: string;
  /** Sem capa quando o case ainda não tem telas. */
  cover?: string;
  screens: Record<string, StoryScreen>;
  content: Record<Locale, StoryContent>;
}
