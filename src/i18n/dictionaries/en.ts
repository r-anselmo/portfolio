import type { Dictionary } from "../types";

const en: Dictionary = {
  meta: {
    title: "Rodrigo Anselmo — Product & Design Strategist",
    description:
      "Product and design strategist. Building systems, products and ideas at the intersection of strategy, narrative and design.",
  },
  common: {
    backToTop: "Back to top",
  },
  topMeta: {
    archive: "Archive · MMXXVI",
  },
  nav: {
    sections: [
      { id: "vision", label: "Vision", num: "I" },
      { id: "story", label: "Story", num: "II" },
      { id: "method", label: "Method", num: "III" },
      { id: "projects", label: "Projects", num: "IV" },
      { id: "legacy", label: "Principles", num: "V" },
      { id: "contact", label: "Contact", num: "VI" },
    ],
  },
  hero: {
    eyebrow: "Ch. I — Vision",
    title: "Strategy, narrative",
    titleItalic: "and design",
    titleHighlight: "in the same place.",
    lead: "I design products and strategies at the intersection of business, narrative and design — from problem to execution.",
    cta: "See projects",
  },
  story: {
    eyebrow: "Ch. II — Story",
    title: "A path built from disciplines that compound.",
    fragmentLabel: "Fragment",
    timeline: [
      {
        year: "2008",
        title: "Law",
        body: "Learned that every system rests on a framework of language and argument.",
      },
      {
        year: "2012",
        title: "Marketing",
        body: "Translated abstract value into stories audiences could hold. Strategy without narrative collapses on contact.",
      },
      {
        year: "2015",
        title: "UX",
        body: "Studied the geometry of behavior. Every click is a sentence; every flow, a paragraph in a longer text.",
      },
      {
        year: "2018",
        title: "Product",
        body: "Built products as living organisms — composed of trade-offs, vision, and discipline measured in shipped iterations.",
      },
      {
        year: "2021",
        title: "Strategy",
        body: "Connected business architecture to creative intention. Moved from making things to deciding which things deserve to be made.",
      },
      {
        year: "Today",
        title: "Product & Design",
        body: "I connect business strategy and design intention to build products that last.",
      },
    ],
    scrollHint: "Scroll",
  },
  method: {
    eyebrow: "Ch. III — Method",
    title: "More than a process: decisions with consequence.",
    hoverHint: "Hover each stage to reveal",
    nodes: [
      { id: "research", label: "Research", body: "Inhabit the territory before drawing the map." },
      { id: "insight", label: "Insight", body: "Compress the noise into a single load-bearing truth." },
      { id: "strategy", label: "Strategy", body: "Sequence the moves that compound." },
      { id: "design", label: "Design", body: "Translate intention into form, ritual and constraint." },
      { id: "execution", label: "Execution", body: "Ship with the discipline of someone who must live with it." },
      { id: "scale", label: "Scale", body: "Build the structure that lets the system grow without losing its shape." },
    ],
  },
  projects: {
    eyebrow: "Ch. IV — Projects",
    title: "Real cases, not portfolio entries.",
  },
  principles: {
    eyebrow: "Ch. V — Principles",
    lines: [
      "Every system tells a story.",
      "Every product leaves a mark.",
      "Every good idea starts simple — and is refined until it becomes inevitable.",
    ],
  },
  contact: {
    eyebrow: "Ch. VI — Contact",
    titleLine1: "Let's build something",
    titleItalic: "worth ",
    titleHighlight: "remembering.",
    lead: "For collaborations, advisory work and long-arc projects where the outcome matters more than the cycle.",
    cta: "Start a conversation",
    monolithLabel: "Monolith · Complete",
  },
  footer: {
    copyright: "© MMXXVI · Rodrigo Anselmo",
    location: "Lat 23°33′44″S · Lon 46°38′20″W · São Paulo",
    archive: "Archive · v.1",
  },
  case: {
    client: "Client",
    tools: "Tools",
    year: "Year",
    role: "Role",
    platform: "Platform",
    archive: "Archive",
    previous: "Previous",
    next: "Next",
    backToArchive: "← Archive",
    backToPortfolio: "Back to portfolio",
    notFound: "Case not found.",
    caseLabel: "Case",
    processTitle: "The Process",
    ctaEyebrow: "Let's talk",
    ctaTitle: "You made it this far. The next case could be yours.",
    ctaLead: "Tell me what you're building — I reply fast.",
    ctaEmail: "Send an email",
    ctaWhatsapp: "WhatsApp",
    nextCaseLabel: "Next case",
    prevCaseLabel: "Previous case",
    footerLine: "Growth Designer · Florianópolis, Brazil · 2025",
  },
  homeNav: {
    process: "Process",
    cases: "Work",
    servicos: "Services",
    sobre: "About",
    contato: "Contact",
    menuOpen: "Menu",
    menuClose: "Close",
    location: "Florianópolis, Brazil",
  },
  heroV2: {
    eyebrowGrowth: "Growth Designer",
    eyebrowLawDesign: "· Law + Design",
    titlePrefix: "Rodrigo Anselmo is a",
    rotatorWords: ["designer", "strategist", "dreamer", "human"],
    lead: "Dedicated to crafting strategic solutions where business, narrative and design meet. From the problem to what ships.",
    locationLine: "currently in Florianópolis, Brazil",
    scrollCue: "scroll",
  },
  manifesto: {
    eyebrow: "Manifesto",
    titlePlain: "Truly great work requires",
    titleItalic: "strategy.",
    lead: "Without it, the difference between you and everyone else is hard to see.",
    subtitlePlain: "I'm here to help you",
    subtitleItalic: "stand out.",
  },
  casesV2: {
    eyebrow: "Selected work",
    countLabel: "Four / four",
  },
  diferencial: {
    eyebrow: "The edge",
    title: "Someone maps it. Someone counts the treasure. Nobody asked the dragon.",
    body: "Good products are born from the right questions. Direction and speed shouldn't compete. That's the work: using the logic of experimentation, discovery and agile development, backed by AI to move fast without losing the read on behavior and business that decides where to go.",
  },
  process: {
    eyebrow: "How I work",
    title: "The Process",
    scrollLabel: "scroll",
    movementsLabel: "four movements",
    steps: [
      {
        num: "01",
        title: "The right question",
        body: "Kick-off with stakeholders, alignment on business goals and definition of success metrics. We map importance vs. feasibility of each opportunity, document assumptions and set scope before any creative decision.",
      },
      {
        num: "02",
        title: "The system behind it",
        body: "Business and user research in parallel. Interviews, competitive analysis, real requirements — what people say they need, what they actually need, and what they don't know they need. Result: documented direction and validated prioritization.",
      },
      {
        num: "03",
        title: "What goes live",
        body: "Information architecture, navigation paths, prototyping and user testing. We validate every flow before launch — because fixing later costs more than testing before.",
      },
      {
        num: "04",
        title: "What grows after",
        body: "Post-launch is where Growth Design truly begins. Short experimentation cycles with AI, tracking the KPIs defined at kick-off — LTV, CAC, retention, average ticket — and finding new opportunities from real user behavior. What shipped is the starting point, not the destination.",
      },
    ],
  },
  servicos: {
    title: "What I do",
    countLabel: "Four disciplines",
    items: [
      {
        title: "Strategy",
        body: "Reading the business before the pixel. I map goals, define success metrics and prioritize opportunities by what truly matters — not by what looks urgent. We leave this stage with a direction that holds, before any creative decision.",
        tags: ["Discovery & Research", "Metrics & Prioritization", "Product Direction"],
      },
      {
        title: "Growth Design",
        body: "Testing whether the direction is right — in fast cycles, with evidence. I define hypotheses, structure experiments and track the metrics that signal product-market fit: LTV, CAC, retention, average ticket. AI speeds up execution; the judgment on what's worth testing stays human.",
        tags: ["Experimentation", "Product-Market Fit", "Metrics Optimization"],
      },
      {
        title: "UX/UI Design",
        body: "Interfaces designed to move numbers, not just to please. Prototyping, user testing and validation cycles — so speed never costs the read on behavior.",
        tags: ["Prototyping & Testing", "Interaction Design", "User Validation"],
      },
      {
        title: "Product Design",
        body: "From system to product. Design systems, roadmap, AI products and end-to-end delivery — for teams that need someone who sees the whole product, not just the current screen.",
        tags: ["Design Systems", "AI Products", "Roadmap & Delivery"],
      },
    ],
  },
  sobre: {
    eyebrow: "About",
    paragraphs: [
      "Most products don't fail for lack of design. They fail because someone made the wrong decision before a single pixel existed — and nobody had the courage to question it.",
      "I studied law not to practice it, but because I always wanted to understand how systems of power, rules and human behavior intersect. I graduated studying how Algeria mediated the hostage crisis between Iran and the United States — two sides with irreconcilable interests, and someone in the middle finding the only path that worked for both.",
      "That's exactly what I do in product. Business, user and technology rarely want the same thing. My job is to find where the three meet — before the budget decides for everyone.",
    ],
    quote: "I live for the problem no one has solved yet — and for the product that will leave a mark after solving it.",
    photoLabel: "Rodrigo Anselmo",
  },
  contatoV2: {
    eyebrow: "Contact",
    title: "Got a product ready to grow?",
    lead: "Let's understand what's between it and the next level.",
    formName: "Name",
    formEmail: "Email",
    formMessage: "Message",
    formSubmit: "Send message",
    whatsappLabel: "WhatsApp · +55 48 99130-4511",
    mailSubjectPrefix: "Contact via the site",
    mailNoName: "no name",
  },
  footerV2: {
    tagline: "Growth Designer · Florianópolis, Brazil · 2025",
  },
};

export default en;
