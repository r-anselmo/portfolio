export interface TimelineItem {
  year: string;
  title: string;
  body: string;
}

export interface MethodNode {
  id: string;
  label: string;
  body: string;
}

export interface Dictionary {
  meta: {
    title: string;
    description: string;
  };
  common: {
    backToTop: string;
  };
  topMeta: {
    archive: string; // "Arquivo · MMXXVI" or "Archive · MMXXVI"
  };
  nav: {
    sections: Array<{ id: string; label: string; num: string }>;
  };
  hero: {
    eyebrow: string;
    title: string;
    titleItalic: string; // the italic middle part
    titleHighlight: string; // the bronze-colored last word/phrase
    lead: string;
    cta: string;
  };
  story: {
    eyebrow: string;
    title: string;
    fragmentLabel: string; // "Fragment" or "Fragmento"
    timeline: TimelineItem[];
    scrollHint: string; // "Scroll"
  };
  method: {
    eyebrow: string;
    title: string;
    hoverHint: string; // "Hover each stage to reveal"
    nodes: MethodNode[];
  };
  projects: {
    eyebrow: string;
    title: string;
  };
  principles: {
    eyebrow: string;
    lines: string[];
  };
  contact: {
    eyebrow: string;
    titleLine1: string;
    titleItalic: string;
    titleHighlight: string;
    lead: string;
    cta: string;
    monolithLabel: string; // "Monolith · Complete"
  };
  footer: {
    copyright: string;
    location: string;
    archive: string;
  };
  case: {
    client: string;
    tools: string;
    year: string;
    role: string;
    platform: string;
    archive: string;
    previous: string;
    next: string;
    backToArchive: string;
    backToPortfolio: string;
    notFound: string;
    caseLabel: string;
    processTitle: string;
    ctaEyebrow: string;
    ctaTitle: string;
    ctaLead: string;
    ctaEmail: string;
    ctaWhatsapp: string;
    openImage: string;
    nextCaseLabel: string;
    prevCaseLabel: string;
    footerLine: string;
  };
  homeNav: {
    process: string;
    cases: string;
    servicos: string;
    sobre: string;
    contato: string;
    menuOpen: string;
    menuClose: string;
    location: string;
  };
  heroV2: {
    eyebrowGrowth: string;
    eyebrowLawDesign: string;
    titlePlain: string;
    titleItalic: string;
    lead: string;
    locationLine: string;
    scrollCue: string;
  };
  manifesto: {
    eyebrow: string;
    titlePlain: string;
    titleItalic: string;
    lead: string;
  };
  casesV2: {
    eyebrow: string;
    countLabel: string;
    soon: string;
  };
  diferencial: {
    eyebrow: string;
    title: string;
    body: string;
  };
  process: {
    eyebrow: string;
    title: string;
    lead: string;
    scrollLabel: string;
    movementsLabel: string;
    steps: { num: string; title: string; body: string }[];
    example: { label: string; body: string; note: string };
  };
  servicos: {
    title: string;
    countLabel: string;
    items: { title: string; body: string; tags: string[] }[];
  };
  sobre: {
    eyebrow: string;
    paragraphs: string[];
    quote: string;
    photoLabel: string;
  };
  contatoV2: {
    eyebrow: string;
    title: string;
    lead: string;
    formName: string;
    formEmail: string;
    formMessage: string;
    formSubmit: string;
    whatsappLabel: string;
    mailSubjectPrefix: string;
    mailNoName: string;
  };
  footerV2: {
    tagline: string;
  };
}
