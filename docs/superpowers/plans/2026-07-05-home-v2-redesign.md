# Home Page Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild `src/routes/$lang/index.tsx` to match `Claude Design/rodrigo-growth-designer/project/Rodrigo Anselmo v2.dc.html`, reusing the "Navy & Blood" foundation (`rga/` tokens, primitives, `RgaChrome`) built for the case-detail page redesign.

**Architecture:** New reusable motion hooks (`useWordRotator`, `useMagnetic`, `useParallaxFloat`, `useHorizontalScroll`) go in `src/components/rga/hooks/`, built on Framer Motion (already a dependency) rather than hand-rolled `requestAnimationFrame` loops. The page's 10 sections each get their own file under `src/routes/$lang/-components/`, composed by a thin rewritten `index.tsx`. The Services accordion reuses the existing Radix-based `src/components/ui/accordion.tsx`. The 4 real cases (`georgiapro`, `licitacoes`, `aion-solution`, `eadtech`) replace the prototype's placeholder case list (Licitacoes/EMS/MoodBe). No new image assets are needed — `assets/rodrigo-work.jpg` in the design bundle is byte-identical to the already-deployed `public/rodrigo.jpg`.

**Tech Stack:** React 19, TanStack Router, Tailwind CSS v4, Framer Motion (`motion/react`), Radix UI (`@radix-ui/react-accordion`), TypeScript (strict). No test runner — verification is `tsc --noEmit`, targeted `eslint`, `npm run build`, and a mandatory real-browser Playwright screenshot pass (the case-page work found a real production bug that `tsc`/`build`/`curl` alone missed).

---

### Task 1: i18n dictionary additions

**Files:**
- Modify: `src/i18n/types.ts`
- Modify: `src/i18n/dictionaries/pt.ts`
- Modify: `src/i18n/dictionaries/en.ts`
- Modify: `src/i18n/dictionaries/es.ts`

- [ ] **Step 1: Add new Dictionary sections**

In `src/i18n/types.ts`, add these new top-level fields to the `Dictionary` interface (alongside the existing ones — do not remove `hero`, `story`, `method`, `projects`, `principles`, `contact`, `topMeta`, `nav`, `footer`, per the spec's deferred-cleanup decision):

```ts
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
    titlePrefix: string;
    rotatorWords: string[];
    lead: string;
    locationLine: string;
    scrollCue: string;
  };
  manifesto: {
    eyebrow: string;
    titlePlain: string;
    titleItalic: string;
    lead: string;
    subtitlePlain: string;
    subtitleItalic: string;
  };
  casesV2: {
    eyebrow: string;
    countLabel: string;
  };
  diferencial: {
    eyebrow: string;
    title: string;
    body: string;
  };
  process: {
    eyebrow: string;
    title: string;
    scrollLabel: string;
    movementsLabel: string;
    steps: { num: string; title: string; body: string }[];
  };
  servicos: {
    eyebrow: string;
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
  };
  footerV2: {
    tagline: string;
  };
```

- [ ] **Step 2: Fill in Portuguese**

In `src/i18n/dictionaries/pt.ts`, add (as new top-level keys in the exported object, alongside the existing ones):

```ts
  homeNav: {
    process: "Processo",
    cases: "Cases",
    servicos: "Serviços",
    sobre: "Sobre",
    contato: "Contato",
    menuOpen: "Menu",
    menuClose: "Fechar",
    location: "Florianópolis, Brasil",
  },
  heroV2: {
    eyebrowGrowth: "Growth Designer",
    eyebrowLawDesign: "· Direito + Design",
    titlePrefix: "Rodrigo Anselmo é um",
    rotatorWords: ["designer", "estrategista", "sonhador", "humano"],
    lead: "Dedicado a desenhar soluções estratégicas onde negócio, narrativa e design se encontram. Do problema à execução.",
    locationLine: "atualmente em Florianópolis, Brasil",
    scrollCue: "rolar",
  },
  manifesto: {
    eyebrow: "Manifesto",
    titlePlain: "Trabalho extraordinário exige",
    titleItalic: "estratégia.",
    lead: "Sem ela, a diferença entre você e todos os outros é difícil de enxergar.",
    subtitlePlain: "Estou aqui para te ajudar a",
    subtitleItalic: "se destacar.",
  },
  casesV2: {
    eyebrow: "Cases selecionados",
    countLabel: "Quatro / quatro",
  },
  diferencial: {
    eyebrow: "O diferencial",
    title: "Alguém traçou o mapa. Alguém calculou o tesouro. Ninguém perguntou ao dragão.",
    body: "Bons produtos nascem das perguntas certas. Direção e velocidade não deveriam competir. Esse é o trabalho: usar lógica da experimentação, da descoberta e do desenvolvimento ágil, apoiado por IA para mover rápido sem perder a leitura de comportamento e negócio que decide para onde ir.",
  },
  process: {
    eyebrow: "Como trabalho",
    title: "O Processo",
    scrollLabel: "role",
    movementsLabel: "quatro movimentos",
    steps: [
      {
        num: "01",
        title: "A pergunta certa",
        body: "Kick-off com stakeholders, alinhamento de objetivos de negócio e definição de métricas de sucesso. Mapeamos importância vs. viabilidade de cada oportunidade, documentamos premissas e estabelecemos escopo antes de qualquer decisão criativa.",
      },
      {
        num: "02",
        title: "O sistema por trás",
        body: "Research de negócio e de usuários em paralelo. Entrevistas, análise de concorrência, geração de requisitos reais — o que as pessoas dizem que precisam, o que realmente precisam e o que não sabem que precisam. Resultado: direção documentada e priorização validada.",
      },
      {
        num: "03",
        title: "O que vai ao ar",
        body: "Arquitetura de informação, definição de caminhos de navegação, prototipação e testes com usuários. Validamos cada fluxo antes do lançamento — porque corrigir depois custa mais do que testar antes.",
      },
      {
        num: "04",
        title: "O que cresce depois",
        body: "Pós-lançamento é onde o Growth Design começa de verdade. Ciclos curtos de experimentação com IA, acompanhamento de KPIs definidos no kick-off — LTV, CAC, retenção, ticket médio — e identificação de novas oportunidades a partir do comportamento real dos usuários. O produto que foi ao ar é o ponto de partida, não o destino.",
      },
    ],
  },
  servicos: {
    eyebrow: "O que faço",
    title: "O que faço",
    countLabel: "Quatro disciplinas",
    items: [
      {
        title: "Estratégia",
        body: "Ler o negócio antes do pixel. Mapeio objetivos, defino métricas de sucesso e priorizo oportunidades pelo que realmente importa — não pelo que parece urgente. Saímos dessa etapa com uma direção que se sustenta antes de qualquer decisão criativa.",
        tags: ["Discovery & Research", "Métricas & Priorização", "Direção de Produto"],
      },
      {
        title: "Growth Design",
        body: "Testar se a direção está certa — em ciclos rápidos, com evidência. Defino hipóteses, estruturo experimentos e acompanho as métricas que indicam product-market fit: LTV, CAC, retenção, ticket médio. IA acelera a execução; o julgamento sobre o que vale testar continua sendo humano.",
        tags: ["Experimentação", "Product-Market Fit", "Otimização de Métricas"],
      },
      {
        title: "UX/UI Design",
        body: "Interfaces desenhadas para mover números, não só para agradar. Prototipação, testes com usuários e ciclos de validação — para que velocidade nunca custe a leitura de comportamento.",
        tags: ["Prototipação & Testes", "Design de Interação", "Validação com Usuários"],
      },
      {
        title: "Product Design",
        body: "Do sistema ao produto. Design systems, roadmap, produtos com IA e entrega end-to-end — para times que precisam de alguém que vê o produto inteiro, não só a tela atual.",
        tags: ["Design Systems", "Produtos com IA", "Roadmap & Entrega"],
      },
    ],
  },
  sobre: {
    eyebrow: "Sobre",
    paragraphs: [
      "A maioria dos produtos não falha por falta de design. Falha porque alguém tomou a decisão errada antes de qualquer pixel existir, e ninguém teve coragem de questionar.",
      "Estudei direito não para advogar, mas porque sempre quis entender como sistemas de poder, regras e comportamento humano se cruzam. Me formei estudando como a Argélia mediou a crise de reféns entre Irã e Estados Unidos, duas partes com interesses irreconciliáveis, e alguém no meio encontrando o único caminho que funcionava para os dois.",
      "É exatamente isso que faço em produto. Negócio, usuário e tecnologia raramente querem a mesma coisa. Meu trabalho é encontrar onde os três se encontram, antes que o orçamento decida por todo mundo.",
    ],
    quote: "Vivo pelo problema que ninguém resolveu ainda, e pelo produto que vai deixar marca depois de resolvê-lo.",
    photoLabel: "Rodrigo Anselmo",
  },
  contatoV2: {
    eyebrow: "Contato",
    title: "Tem um produto que quer crescer?",
    lead: "Vamos entender o que está entre ele e o próximo nível.",
    formName: "Nome",
    formEmail: "E-mail",
    formMessage: "Mensagem",
    formSubmit: "Enviar mensagem",
    whatsappLabel: "WhatsApp · +55 48 99130-4511",
  },
  footerV2: {
    tagline: "Growth Designer · Florianópolis, Brasil · 2025",
  },
```

- [ ] **Step 3: Fill in English**

In `src/i18n/dictionaries/en.ts`, add:

```ts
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
    eyebrow: "What I do",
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
  },
  footerV2: {
    tagline: "Growth Designer · Florianópolis, Brazil · 2025",
  },
```

- [ ] **Step 4: Fill in Spanish**

In `src/i18n/dictionaries/es.ts`, add:

```ts
  homeNav: {
    process: "Proceso",
    cases: "Casos",
    servicos: "Servicios",
    sobre: "Sobre mí",
    contato: "Contacto",
    menuOpen: "Menú",
    menuClose: "Cerrar",
    location: "Florianópolis, Brasil",
  },
  heroV2: {
    eyebrowGrowth: "Growth Designer",
    eyebrowLawDesign: "· Derecho + Diseño",
    titlePrefix: "Rodrigo Anselmo es un",
    rotatorWords: ["diseñador", "estratega", "soñador", "humano"],
    lead: "Dedicado a diseñar soluciones estratégicas donde negocio, narrativa y diseño se encuentran. Del problema a la ejecución.",
    locationLine: "actualmente en Florianópolis, Brasil",
    scrollCue: "desplazar",
  },
  manifesto: {
    eyebrow: "Manifiesto",
    titlePlain: "El trabajo extraordinario exige",
    titleItalic: "estrategia.",
    lead: "Sin ella, la diferencia entre tú y los demás es difícil de ver.",
    subtitlePlain: "Estoy aquí para ayudarte a",
    subtitleItalic: "destacar.",
  },
  casesV2: {
    eyebrow: "Casos seleccionados",
    countLabel: "Cuatro / cuatro",
  },
  diferencial: {
    eyebrow: "La diferencia",
    title: "Alguien trazó el mapa. Alguien calculó el tesoro. Nadie le preguntó al dragón.",
    body: "Los buenos productos nacen de las preguntas correctas. Dirección y velocidad no deberían competir. Ese es el trabajo: usar la lógica de la experimentación, el descubrimiento y el desarrollo ágil, apoyado por IA para moverse rápido sin perder la lectura de comportamiento y negocio que decide hacia dónde ir.",
  },
  process: {
    eyebrow: "Cómo trabajo",
    title: "El Proceso",
    scrollLabel: "desplazar",
    movementsLabel: "cuatro movimientos",
    steps: [
      {
        num: "01",
        title: "La pregunta correcta",
        body: "Kick-off con stakeholders, alineación de objetivos de negocio y definición de métricas de éxito. Mapeamos importancia vs. viabilidad de cada oportunidad, documentamos supuestos y establecemos alcance antes de cualquier decisión creativa.",
      },
      {
        num: "02",
        title: "El sistema detrás",
        body: "Investigación de negocio y de usuarios en paralelo. Entrevistas, análisis de competencia, requisitos reales — lo que las personas dicen que necesitan, lo que realmente necesitan y lo que no saben que necesitan. Resultado: dirección documentada y priorización validada.",
      },
      {
        num: "03",
        title: "Lo que sale al aire",
        body: "Arquitectura de información, definición de rutas de navegación, prototipado y pruebas con usuarios. Validamos cada flujo antes del lanzamiento — porque corregir después cuesta más que probar antes.",
      },
      {
        num: "04",
        title: "Lo que crece después",
        body: "Después del lanzamiento es donde el Growth Design realmente comienza. Ciclos cortos de experimentación con IA, seguimiento de los KPIs definidos en el kick-off — LTV, CAC, retención, ticket promedio — e identificación de nuevas oportunidades a partir del comportamiento real de los usuarios. Lo que salió al aire es el punto de partida, no el destino.",
      },
    ],
  },
  servicos: {
    eyebrow: "Lo que hago",
    title: "Lo que hago",
    countLabel: "Cuatro disciplinas",
    items: [
      {
        title: "Estrategia",
        body: "Leer el negocio antes del píxel. Mapeo objetivos, defino métricas de éxito y priorizo oportunidades por lo que realmente importa — no por lo que parece urgente. Salimos de esta etapa con una dirección que se sostiene antes de cualquier decisión creativa.",
        tags: ["Discovery & Research", "Métricas & Priorización", "Dirección de Producto"],
      },
      {
        title: "Growth Design",
        body: "Probar si la dirección es correcta — en ciclos rápidos, con evidencia. Defino hipótesis, estructuro experimentos y sigo las métricas que indican product-market fit: LTV, CAC, retención, ticket promedio. La IA acelera la ejecución; el juicio sobre qué vale la pena probar sigue siendo humano.",
        tags: ["Experimentación", "Product-Market Fit", "Optimización de Métricas"],
      },
      {
        title: "UX/UI Design",
        body: "Interfaces diseñadas para mover números, no solo para agradar. Prototipado, pruebas con usuarios y ciclos de validación — para que la velocidad nunca cueste la lectura del comportamiento.",
        tags: ["Prototipado & Pruebas", "Diseño de Interacción", "Validación con Usuarios"],
      },
      {
        title: "Product Design",
        body: "Del sistema al producto. Design systems, roadmap, productos con IA y entrega end-to-end — para equipos que necesitan a alguien que vea el producto completo, no solo la pantalla actual.",
        tags: ["Design Systems", "Productos con IA", "Roadmap & Entrega"],
      },
    ],
  },
  sobre: {
    eyebrow: "Sobre mí",
    paragraphs: [
      "La mayoría de los productos no fallan por falta de diseño. Fallan porque alguien tomó la decisión equivocada antes de que existiera un solo píxel, y nadie tuvo el coraje de cuestionarla.",
      "Estudié derecho no para ejercerlo, sino porque siempre quise entender cómo se cruzan los sistemas de poder, las reglas y el comportamiento humano. Me gradué estudiando cómo Argelia medió la crisis de rehenes entre Irán y Estados Unidos, dos partes con intereses irreconciliables, y alguien en el medio encontrando el único camino que funcionaba para ambos.",
      "Eso es exactamente lo que hago en producto. Negocio, usuario y tecnología rara vez quieren lo mismo. Mi trabajo es encontrar dónde se encuentran los tres, antes de que el presupuesto decida por todos.",
    ],
    quote: "Vivo por el problema que nadie ha resuelto todavía, y por el producto que dejará huella después de resolverlo.",
    photoLabel: "Rodrigo Anselmo",
  },
  contatoV2: {
    eyebrow: "Contacto",
    title: "¿Tienes un producto listo para crecer?",
    lead: "Entendamos qué hay entre él y el siguiente nivel.",
    formName: "Nombre",
    formEmail: "Correo",
    formMessage: "Mensaje",
    formSubmit: "Enviar mensaje",
    whatsappLabel: "WhatsApp · +55 48 99130-4511",
  },
  footerV2: {
    tagline: "Growth Designer · Florianópolis, Brasil · 2025",
  },
```

- [ ] **Step 5: Verify**

Run: `npx tsc --noEmit`
Expected: exit 0 for anything related to this task (all three dictionaries must satisfy the extended `Dictionary` type). Note: this repo currently has 1 pre-existing, unrelated tsc error in `src/components/LanguageSwitcher.tsx` (an intentionally-untouched implicit-`any` on a router callback param, from the earlier case-page redesign). Confirm that's still the only error.

- [ ] **Step 6: Commit**

```bash
git add src/i18n/types.ts src/i18n/dictionaries/pt.ts src/i18n/dictionaries/en.ts src/i18n/dictionaries/es.ts
git commit -m "feat: add i18n keys for the redesigned home page"
```

---

### Task 2: `useWordRotator` and `useMagnetic` hooks

**Files:**
- Create: `src/components/rga/hooks/useWordRotator.ts`
- Create: `src/components/rga/hooks/useMagnetic.ts`

- [ ] **Step 1: Create `useWordRotator`**

```ts
// src/components/rga/hooks/useWordRotator.ts
import { useEffect, useRef, useState } from "react";

export function useWordRotator(words: string[]) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"idle" | "out" | "in">("idle");
  const reduceRef = useRef(false);

  useEffect(() => {
    reduceRef.current = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceRef.current || words.length <= 1) return;

    const interval = setInterval(() => {
      setPhase("out");
      const outTimeout = setTimeout(() => {
        setIndex((i) => (i + 1) % words.length);
        setPhase("in");
        requestAnimationFrame(() => setPhase("idle"));
      }, 380);
      return () => clearTimeout(outTimeout);
    }, 2200);

    return () => clearInterval(interval);
  }, [words.length]);

  return { word: words[index] ?? "", phase };
}
```

- [ ] **Step 2: Create `useMagnetic`**

```ts
// src/components/rga/hooks/useMagnetic.ts
import { useEffect, useRef } from "react";

export function useMagnetic<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const strength = 0.35;
    const onMove = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const mx = e.clientX - (r.left + r.width / 2);
      const my = e.clientY - (r.top + r.height / 2);
      el.style.transition = "none";
      el.style.transform = `translate(${(mx * strength).toFixed(1)}px, ${(my * strength).toFixed(1)}px)`;
    };
    const reset = () => {
      el.style.transition = "transform 500ms cubic-bezier(0.16,1,0.3,1)";
      el.style.transform = "translate(0,0)";
    };
    el.addEventListener("mousemove", onMove);
    el.addEventListener("mouseleave", reset);

    return () => {
      el.removeEventListener("mousemove", onMove);
      el.removeEventListener("mouseleave", reset);
    };
  }, []);

  return ref;
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npx eslint src/components/rga/hooks/useWordRotator.ts src/components/rga/hooks/useMagnetic.ts`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 4: Commit**

```bash
git add src/components/rga/hooks/useWordRotator.ts src/components/rga/hooks/useMagnetic.ts
git commit -m "feat: add useWordRotator and useMagnetic hooks"
```

---

### Task 3: `useParallaxFloat` and `useHorizontalScroll` hooks (Framer Motion)

**Files:**
- Create: `src/components/rga/hooks/useParallaxFloat.ts`
- Create: `src/components/rga/hooks/useHorizontalScroll.ts`

- [ ] **Step 1: Create `useParallaxFloat`**

```ts
// src/components/rga/hooks/useParallaxFloat.ts
import { useEffect, useRef } from "react";
import { useMotionValue, useSpring, useMotionTemplate } from "motion/react";

export function useParallaxFloat<T extends Element = HTMLDivElement>(strength = 30) {
  const ref = useRef<T>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 20, stiffness: 60 });
  const springY = useSpring(y, { damping: 20, stiffness: 60 });
  const transform = useMotionTemplate`translate3d(${springX}px, ${springY}px, 0)`;

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce) return;

    const onMove = (e: MouseEvent) => {
      const mx = e.clientX / window.innerWidth - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      x.set(mx * strength * 2);
      y.set(my * strength);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [strength, x, y]);

  return { ref, transform };
}
```

- [ ] **Step 2: Create `useHorizontalScroll`**

```ts
// src/components/rga/hooks/useHorizontalScroll.ts
import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform } from "motion/react";

export function useHorizontalScroll() {
  const outerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [travel, setTravel] = useState(0);
  const [isFlat, setIsFlat] = useState(true);

  useEffect(() => {
    const evaluateFlat = () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const narrow = window.matchMedia("(max-width: 900px)").matches;
      const coarse = window.matchMedia("(pointer: coarse)").matches;
      setIsFlat(reduce || narrow || coarse);
    };
    evaluateFlat();
    window.addEventListener("resize", evaluateFlat);
    return () => window.removeEventListener("resize", evaluateFlat);
  }, []);

  useEffect(() => {
    if (isFlat) return;
    const measure = () => {
      if (!trackRef.current) return;
      const extra = trackRef.current.scrollWidth - window.innerWidth;
      setTravel(Math.max(0, extra));
    };
    measure();
    window.addEventListener("resize", measure);
    const t = setTimeout(measure, 400);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measure);
    }
    return () => {
      window.removeEventListener("resize", measure);
      clearTimeout(t);
    };
  }, [isFlat]);

  const { scrollYProgress } = useScroll({
    target: outerRef,
    offset: ["start start", "end end"],
  });
  const x = useTransform(scrollYProgress, [0, 1], [0, -travel]);
  const barWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return { outerRef, trackRef, x, barWidth, travel, isFlat };
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npx eslint src/components/rga/hooks/useParallaxFloat.ts src/components/rga/hooks/useHorizontalScroll.ts`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 4: Commit**

```bash
git add src/components/rga/hooks/useParallaxFloat.ts src/components/rga/hooks/useHorizontalScroll.ts
git commit -m "feat: add useParallaxFloat and useHorizontalScroll hooks (Framer Motion)"
```

---

### Task 4: Update the `rga` barrel export

**Files:**
- Modify: `src/components/rga/index.ts`

- [ ] **Step 1: Add the 4 new hooks to the barrel**

Replace the entire content of `src/components/rga/index.ts` with:

```ts
export { Eyebrow } from "./Eyebrow";
export { AccentLine } from "./AccentLine";
export { Tag } from "./Tag";
export { Button } from "./Button";
export { Card } from "./Card";
export { Reveal } from "./Reveal";
export { ImageReveal } from "./ImageReveal";
export { RgaChrome, useRgaNavigate } from "./RgaChrome";
export { useWordRotator } from "./hooks/useWordRotator";
export { useMagnetic } from "./hooks/useMagnetic";
export { useParallaxFloat } from "./hooks/useParallaxFloat";
export { useHorizontalScroll } from "./hooks/useHorizontalScroll";
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/components/rga/index.ts`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/components/rga/index.ts
git commit -m "feat: export new home-page hooks from the rga barrel"
```

---

### Task 5: `HomeLoader` — intro percentage-counter overlay

**Files:**
- Create: `src/routes/$lang/-components/HomeLoader.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/HomeLoader.tsx
import { useEffect, useRef, useState } from "react";

const TOTEM_PATHS = [
  "M509.575 416.767L454.184 320.826V449.239L539.764 534.82L625.345 449.239V320.826L569.953 416.767V303.114L601.728 248.077L539.764 140.752L477.8 248.077L509.575 303.114V416.767Z",
  "M539.793 940V742.214H497.807V814.539C450.575 848.487 405.968 902.116 404 940H539.793Z",
  "M539.793 940V742.214H581.779V814.539C629.011 848.487 673.618 902.116 675.586 940H539.793Z",
  "M445.328 653.139C445.824 653.11 446.323 653.094 446.826 653.094C460.904 653.094 472.317 664.482 472.317 678.531C472.317 692.579 460.904 703.967 446.826 703.967C446.323 703.967 445.824 703.951 445.328 703.922V777.285L485.813 736.886L497.809 736.929V801.254H539.793V552.843H521.8L445.328 476.531V653.139ZM493.31 590.249C513.184 590.249 529.297 606.327 529.297 626.16C529.297 645.993 513.184 662.072 493.31 662.072C473.435 662.071 457.323 645.993 457.323 626.16C457.323 606.328 473.435 590.249 493.31 590.249Z",
];
const TOTEM_BLOOD_PATH =
  "M634.258 653.139C633.762 653.11 633.263 653.094 632.76 653.094C618.682 653.094 607.269 664.482 607.269 678.531C607.269 692.579 618.682 703.967 632.76 703.967C633.263 703.967 633.762 703.951 634.258 703.922V777.285L593.772 736.886L581.777 736.929V801.254H539.793V552.843H557.786L634.258 476.531V653.139ZM586.276 590.249C566.402 590.249 550.289 606.327 550.289 626.16C550.289 645.993 566.401 662.072 586.276 662.072C606.151 662.071 622.263 645.993 622.263 626.16C622.263 606.328 606.151 590.249 586.276 590.249Z";

export function HomeLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [pct, setPct] = useState(0);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      setHidden(true);
      return;
    }

    const dur = 1500;
    const start = performance.now();
    let raf = 0;
    let hideTimeout: ReturnType<typeof setTimeout>;

    const step = (now: number) => {
      const t = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - t, 3);
      setPct(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(step);
      } else {
        el.style.transition = "transform 800ms cubic-bezier(0.76,0,0.24,1), opacity 600ms ease";
        el.style.transform = "translateY(-100%)";
        el.style.opacity = "0";
        hideTimeout = setTimeout(() => setHidden(true), 850);
      }
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(hideTimeout);
    };
  }, []);

  if (hidden) return null;

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 200,
        background: "#F8F5EF",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 30,
      }}
    >
      <svg
        viewBox="384 110 312 860"
        role="img"
        aria-label="Rodrigo Anselmo"
        style={{ width: "auto", height: 200, overflow: "visible" }}
      >
        {TOTEM_PATHS.map((d, i) => (
          <path key={i} d={d} fill="#0F1A2E" />
        ))}
        <path d={TOTEM_BLOOD_PATH} fill="#B8220E" />
      </svg>
      <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
        <span
          className="font-rga-display"
          style={{ fontWeight: 600, fontSize: 64, lineHeight: 1, color: "#0F1A2E", letterSpacing: "-0.01em" }}
        >
          {pct}
        </span>
        <span className="font-rga-display" style={{ fontWeight: 500, fontSize: 30, color: "#B8220E" }}>
          %
        </span>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/HomeLoader.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/HomeLoader.tsx
git commit -m "feat: add HomeLoader intro overlay"
```

---

### Task 6: `HomeNav` and `MobileMenu`

**Files:**
- Create: `src/routes/$lang/-components/HomeNav.tsx`
- Create: `src/routes/$lang/-components/MobileMenu.tsx`

- [ ] **Step 1: Create `HomeNav`**

```tsx
// src/routes/$lang/-components/HomeNav.tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/i18n/types";

const NAV_LINKS: { id: string; key: keyof Dictionary["homeNav"] }[] = [
  { id: "process", key: "process" },
  { id: "cases", key: "cases" },
  { id: "servicos", key: "servicos" },
  { id: "sobre", key: "sobre" },
  { id: "contato", key: "contato" },
];

export function HomeNav({
  t,
  onMenuToggle,
  menuOpen,
}: {
  t: Dictionary;
  onMenuToggle: () => void;
  menuOpen: boolean;
}) {
  return (
    <header className="fixed left-0 right-0 top-0 z-[100]" style={{ mixBlendMode: "difference" }}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-6 px-4 py-[22px] sm:px-6 md:px-10">
        <a
          href="#top"
          data-cursor-link="1"
          className="font-rga-display font-semibold text-rga-cream no-underline"
          style={{ fontSize: 21, letterSpacing: "0.01em" }}
        >
          Rodrigo Anselmo
        </a>
        <nav className="flex items-center gap-4 md:gap-6">
          {NAV_LINKS.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              data-cursor-link="1"
              className="hidden text-[11px] uppercase tracking-[0.16em] text-rga-cream no-underline opacity-70 sm:inline"
            >
              {t.homeNav[link.key]}
            </a>
          ))}
          <LanguageSwitcher
            activeClassName="text-rga-blood"
            inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
            separatorClassName="text-rga-cream/30"
            className="hidden sm:flex"
          />
          <button
            type="button"
            data-cursor-link="1"
            onClick={onMenuToggle}
            className="text-[12px] uppercase tracking-[0.18em] text-rga-cream sm:hidden"
          >
            {menuOpen ? t.homeNav.menuClose : t.homeNav.menuOpen}
          </button>
        </nav>
      </div>
    </header>
  );
}
```

- [ ] **Step 2: Create `MobileMenu`**

```tsx
// src/routes/$lang/-components/MobileMenu.tsx
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import type { Dictionary } from "@/i18n/types";

const NAV_LINKS: { id: string; key: keyof Dictionary["homeNav"] }[] = [
  { id: "process", key: "process" },
  { id: "cases", key: "cases" },
  { id: "servicos", key: "servicos" },
  { id: "sobre", key: "sobre" },
  { id: "contato", key: "contato" },
];

export function MobileMenu({
  t,
  open,
  onClose,
}: {
  t: Dictionary;
  open: boolean;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[95] flex flex-col justify-center bg-rga-navy text-rga-cream sm:hidden"
      style={{
        padding: "110px clamp(24px,7vw,48px) 56px",
        transform: open ? "translateY(0)" : "translateY(-100%)",
        opacity: open ? 1 : 0,
        pointerEvents: open ? "auto" : "none",
        transition: "transform 560ms cubic-bezier(0.76,0,0.24,1), opacity 400ms ease",
      }}
    >
      <nav className="flex flex-col gap-1.5">
        {NAV_LINKS.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            data-cursor-link="1"
            onClick={onClose}
            className="font-rga-display font-semibold text-rga-cream no-underline"
            style={{ fontSize: "clamp(38px,12vw,60px)", lineHeight: 1.16 }}
          >
            {t.homeNav[link.key]}
          </a>
        ))}
      </nav>
      <div className="mt-auto flex items-center justify-between gap-3 pt-10">
        <div className="flex items-center gap-3">
          <span className="inline-block h-[1.5px] w-7 bg-rga-blood" />
          <span className="text-[12px] uppercase tracking-[0.16em] text-rga-cream opacity-60">
            {t.homeNav.location}
          </span>
        </div>
        <LanguageSwitcher
          activeClassName="text-rga-blood"
          inactiveClassName="text-rga-cream/50 hover:text-rga-cream transition-colors"
          separatorClassName="text-rga-cream/30"
        />
      </div>
    </div>
  );
}
```

- [ ] **Step 3: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/HomeNav.tsx src/routes/\$lang/-components/MobileMenu.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 4: Commit**

```bash
git add src/routes/\$lang/-components/HomeNav.tsx src/routes/\$lang/-components/MobileMenu.tsx
git commit -m "feat: add HomeNav and MobileMenu components"
```

---

### Task 7: `Hero` section

**Files:**
- Create: `src/routes/$lang/-components/Hero.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Hero.tsx
import { Reveal, Eyebrow, useWordRotator } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Hero({ t }: { t: Dictionary }) {
  const { word } = useWordRotator(t.heroV2.rotatorWords);

  return (
    <section
      id="top"
      className="relative flex min-h-screen flex-col justify-center overflow-hidden bg-rga-cream-light px-4 sm:px-6 md:px-10"
      style={{ paddingTop: 140, paddingBottom: 80 }}
    >
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>
            {t.heroV2.eyebrowGrowth} {t.heroV2.eyebrowLawDesign}
          </Eyebrow>
        </Reveal>

        <h1
          className="m-0 font-rga-display font-semibold text-rga-navy"
          style={{ lineHeight: 1.08, letterSpacing: "-0.015em", fontSize: "clamp(44px,9vw,150px)" }}
        >
          <Reveal>
            <span className="inline-block">{t.heroV2.titlePrefix}</span>
          </Reveal>
          <Reveal>
            <span className="inline-block italic text-rga-blood">{word}</span>
          </Reveal>
        </h1>

        <div className="mt-8 flex flex-wrap items-end justify-between gap-8 md:mt-16">
          <Reveal className="max-w-[46ch]">
            <p
              className="m-0 text-rga-navy-mid"
              style={{ fontSize: "clamp(17px,1.6vw,21px)", lineHeight: 1.6 }}
            >
              {t.heroV2.lead}
            </p>
          </Reveal>
          <Reveal>
            <span className="text-[12px] uppercase tracking-[0.16em] text-rga-text-muted">
              {t.heroV2.locationLine}
            </span>
          </Reveal>
        </div>
      </div>

      <Reveal className="absolute bottom-[30px] left-1/2" >
        <span
          className="text-[11px] uppercase tracking-[0.24em] text-rga-text-muted"
          style={{ transform: "translateX(-50%)", display: "inline-block" }}
        >
          {t.heroV2.scrollCue}
        </span>
      </Reveal>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Hero.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Hero.tsx
git commit -m "feat: add Hero section for home v2"
```

---

### Task 8: `Manifesto` section

**Files:**
- Create: `src/routes/$lang/-components/Manifesto.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Manifesto.tsx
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
            style={{ lineHeight: 1.1, letterSpacing: "-0.01em", fontSize: "clamp(34px,5.6vw,86px)" }}
          >
            <Reveal>
              <span className="inline-block">
                {t.manifesto.titlePlain} <span className="italic text-rga-blood">{t.manifesto.titleItalic}</span>
              </span>
            </Reveal>
          </h2>

          <div>
            <Reveal className="mb-8">
              <p className="m-0 max-w-[34ch] text-rga-cream/[70%]" style={{ fontSize: "clamp(16px,1.5vw,20px)", lineHeight: 1.6 }}>
                {t.manifesto.lead}
              </p>
            </Reveal>
            <h3
              className="m-0 max-w-[16ch] font-rga-display font-medium"
              style={{ lineHeight: 1.14, fontSize: "clamp(24px,2.8vw,42px)" }}
            >
              <Reveal>
                <span className="inline-block">
                  {t.manifesto.subtitlePlain} <span className="italic text-rga-blood">{t.manifesto.subtitleItalic}</span>
                </span>
              </Reveal>
            </h3>
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Manifesto.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Manifesto.tsx
git commit -m "feat: add Manifesto section for home v2"
```

---

### Task 9: `Cases` section with hover-following preview

**Files:**
- Create: `src/routes/$lang/-components/Cases.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Cases.tsx
import { useEffect, useState } from "react";
import { Link, useRouter } from "@tanstack/react-router";
import { motion, useMotionValue, useSpring, useMotionTemplate } from "motion/react";
import { Reveal, Eyebrow, useRgaNavigate } from "@/components/rga";
import { cases, localizeCase } from "@/data/cases";
import type { Dictionary } from "@/i18n/types";
import type { Locale } from "@/i18n/config";

export function Cases({ t, locale, lang }: { t: Dictionary; locale: Locale; lang: string }) {
  const localizedCases = cases.map((c) => localizeCase(c, locale));
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const navigateWithWipe = useRgaNavigate();
  const router = useRouter();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { damping: 24, stiffness: 220 });
  const springY = useSpring(y, { damping: 24, stiffness: 220 });
  const transform = useMotionTemplate`translate(${springX}px, ${springY}px) translate(-50%, -50%) scale(${hoveredIndex !== null ? 1 : 0.92})`;

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!fine) return;
    const onMove = (e: MouseEvent) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [x, y]);

  return (
    <section id="cases" className="relative overflow-hidden bg-rga-cream-light px-4 text-rga-navy sm:px-6 md:px-10" style={{ padding: "clamp(90px,14vh,160px) clamp(16px,4vw,40px)" }}>
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <Reveal>
            <h2 className="m-0 font-rga-display font-medium" style={{ fontSize: "clamp(34px,5vw,72px)", lineHeight: 1, letterSpacing: "-0.01em" }}>
              {t.casesV2.eyebrow}
            </h2>
          </Reveal>
          <Reveal>
            <Eyebrow>{t.casesV2.countLabel}</Eyebrow>
          </Reveal>
        </div>

        <div>
          {localizedCases.map((c, i) => (
            <Link
              key={c.slug}
              to="/$lang/cases/$slug"
              params={{ lang, slug: c.slug }}
              data-cursor-link="1"
              className="grid items-center gap-4 border-t py-6 no-underline last:border-b md:gap-12 md:py-10"
              style={{
                gridTemplateColumns: "64px 1fr auto 44px",
                borderColor: "#D4CFC6",
                color: "inherit",
                opacity: hoveredIndex === null || hoveredIndex === i ? 1 : 0.35,
                paddingLeft: hoveredIndex === i ? 18 : 0,
                transition: "opacity 400ms ease, padding-left 500ms cubic-bezier(0.16,1,0.3,1)",
              }}
              onMouseEnter={() => setHoveredIndex(i)}
              onMouseLeave={() => setHoveredIndex(null)}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                e.preventDefault();
                navigateWithWipe(() =>
                  router.navigate({ to: "/$lang/cases/$slug", params: { lang, slug: c.slug } }),
                );
              }}
            >
              <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-text-muted">{c.n}</span>
              <span
                className="font-rga-display font-medium"
                style={{
                  fontSize: "clamp(30px,4.6vw,64px)",
                  lineHeight: 1.05,
                  letterSpacing: "-0.01em",
                  color: hoveredIndex === i ? "#B8220E" : undefined,
                  transition: "color 400ms ease",
                }}
              >
                {c.title}
              </span>
              <span className="hidden text-right text-[12px] uppercase tracking-[0.14em] text-rga-text-muted sm:inline">
                {c.roles.join(" · ")}
              </span>
              <span
                className="justify-self-end text-[20px] text-rga-blood"
                style={{
                  opacity: hoveredIndex === i ? 1 : 0,
                  transform: hoveredIndex === i ? "translateX(0)" : "translateX(-8px)",
                  transition: "all 400ms cubic-bezier(0.16,1,0.3,1)",
                }}
              >
                →
              </span>
            </Link>
          ))}
        </div>
      </div>

      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[80] overflow-hidden bg-rga-navy"
        style={{
          width: "clamp(260px,24vw,380px)",
          aspectRatio: "4/3",
          transform,
          opacity: hoveredIndex !== null ? 1 : 0,
          transition: "opacity 360ms ease",
        }}
      >
        {localizedCases.map((c, i) => (
          <img
            key={c.slug}
            src={`${import.meta.env.BASE_URL}cases/${c.slug}/${c.cover}`}
            alt={c.title}
            className="absolute inset-0 h-full w-full object-cover"
            style={{ opacity: hoveredIndex === i ? 1 : 0, transition: "opacity 260ms ease" }}
          />
        ))}
      </motion.div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Cases.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Cases.tsx
git commit -m "feat: add Cases section with hover-following preview"
```

---

### Task 10: `Diferencial` section

**Files:**
- Create: `src/routes/$lang/-components/Diferencial.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Diferencial.tsx
import { motion } from "motion/react";
import { Reveal, Eyebrow, useParallaxFloat } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Diferencial({ t }: { t: Dictionary }) {
  const { ref, transform } = useParallaxFloat<HTMLImageElement>(18);

  return (
    <section
      id="diferencial"
      className="relative flex min-h-[640px] items-center overflow-hidden border-t bg-rga-cream-light"
      style={{ borderColor: "#D4CFC6" }}
    >
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-[-4%] hidden w-[48%] overflow-hidden bg-rga-navy md:block"
        style={{ clipPath: "polygon(18% 0,100% 0,100% 100%,0 100%)" }}
      >
        <motion.img
          ref={ref}
          src={`${import.meta.env.BASE_URL}rodrigo.jpg`}
          alt="Rodrigo Anselmo"
          className="absolute h-[112%] w-[112%] object-cover"
          style={{ inset: "-6%", objectPosition: "52% 40%", filter: "grayscale(1) contrast(1.06)", transform }}
        />
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(103deg,#0F1A2E 0%,rgba(15,26,46,0.72) 12%,rgba(15,26,46,0) 34%)" }}
        />
      </div>
      <div className="relative z-[2] mx-auto w-full max-w-[1440px] px-4 sm:px-6 md:px-10" style={{ padding: "clamp(80px,12vh,128px) clamp(16px,4vw,40px)" }}>
        <div className="max-w-full md:max-w-[52%]" style={{ minWidth: 320 }}>
          <Reveal className="mb-6">
            <Eyebrow>{t.diferencial.eyebrow}</Eyebrow>
          </Reveal>
          <h2
            className="m-0 mb-7 font-rga-display font-semibold text-rga-navy"
            style={{ fontSize: "clamp(30px,4.4vw,58px)", lineHeight: 1.06, letterSpacing: "-0.008em" }}
          >
            <Reveal>
              <span className="inline-block">{t.diferencial.title}</span>
            </Reveal>
          </h2>
          <Reveal>
            <p className="m-0 max-w-[52ch] text-rga-navy-mid" style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: 1.7 }}>
              {t.diferencial.body}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Diferencial.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Diferencial.tsx
git commit -m "feat: add Diferencial section for home v2"
```

---

### Task 11: `Process` horizontal-scroll section

**Files:**
- Create: `src/routes/$lang/-components/Process.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Process.tsx
import { motion } from "motion/react";
import { Eyebrow, useHorizontalScroll } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Process({ t }: { t: Dictionary }) {
  const { outerRef, trackRef, x, barWidth, travel, isFlat } = useHorizontalScroll();

  const titlePanel = (
    <div className="flex-none" style={{ paddingRight: "clamp(0px,2vw,40px)" }}>
      <div className="mb-5">
        <Eyebrow className="text-rga-cream/60">{t.process.eyebrow}</Eyebrow>
      </div>
      <h2
        className="relative m-0 font-rga-display font-semibold text-rga-cream"
        style={{ fontSize: "clamp(64px,13vw,200px)", lineHeight: 0.9, letterSpacing: "-0.02em", whiteSpace: "nowrap" }}
      >
        {t.process.title}
      </h2>
      <div className="mt-9 flex items-center gap-3.5 text-[12px] uppercase tracking-[0.16em] text-rga-cream opacity-50">
        <span>{t.process.scrollLabel}</span>
        <span style={{ fontSize: 16 }}>→</span>
        <span>{t.process.movementsLabel}</span>
      </div>
    </div>
  );

  const steps = t.process.steps.map((step) => (
    <div
      key={step.num}
      className="flex-none self-start"
      style={{ flexBasis: "clamp(300px,40vw,540px)", paddingTop: isFlat ? 0 : "clamp(100px,22vh,220px)" }}
    >
      <span className="tabular-nums mb-5 block text-[14px] tracking-[0.12em] text-rga-blood">{step.num}</span>
      <h3
        className="m-0 mb-6 max-w-[14ch] font-rga-display font-semibold text-rga-cream"
        style={{ fontSize: "clamp(30px,3.6vw,54px)", lineHeight: 1.02, letterSpacing: "-0.01em" }}
      >
        {step.title}
      </h3>
      <p className="m-0 max-w-[44ch] text-rga-cream/[72%]" style={{ fontSize: "clamp(16px,1.4vw,18px)", lineHeight: 1.7 }}>
        {step.body}
      </p>
    </div>
  ));

  if (isFlat) {
    return (
      <section id="process" className="bg-rga-navy px-4 sm:px-6 md:px-10" style={{ padding: "clamp(56px,8vh,96px) clamp(16px,4vw,40px)" }}>
        <div className="flex flex-col gap-10 md:gap-16">
          {titlePanel}
          {steps}
        </div>
      </section>
    );
  }

  return (
    <section id="process" className="relative bg-rga-navy">
      <div ref={outerRef} className="relative" style={{ height: `calc(100vh + ${travel}px)` }}>
        <div className="sticky top-0 flex h-screen items-center overflow-hidden">
          <motion.div
            ref={trackRef}
            className="flex items-center"
            style={{ gap: "clamp(56px,7vw,140px)", padding: "0 clamp(16px,4vw,40px)", x }}
          >
            {titlePanel}
            {steps}
          </motion.div>
          <div
            className="absolute bottom-10"
            style={{ left: "clamp(16px,4vw,40px)", right: "clamp(16px,4vw,40px)", height: 1, background: "rgba(237,232,220,0.16)" }}
          >
            <motion.div className="h-full bg-rga-blood" style={{ width: barWidth }} />
          </div>
        </div>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Process.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Process.tsx
git commit -m "feat: add Process horizontal-scroll section for home v2"
```

---

### Task 12: `Servicos` accordion section

**Files:**
- Create: `src/routes/$lang/-components/Servicos.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Servicos.tsx
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Servicos({ t }: { t: Dictionary }) {
  return (
    <section id="servicos" className="relative overflow-hidden bg-rga-cream-light px-4 text-rga-navy sm:px-6 md:px-10" style={{ padding: "clamp(90px,14vh,160px) clamp(16px,4vw,40px)" }}>
      <div className="mx-auto w-full max-w-[1440px]">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6 md:mb-20">
          <Reveal>
            <h2 className="m-0 font-rga-display font-medium" style={{ fontSize: "clamp(34px,5vw,72px)", lineHeight: 1, letterSpacing: "-0.01em" }}>
              {t.servicos.title}
            </h2>
          </Reveal>
          <Reveal>
            <Eyebrow>{t.servicos.countLabel}</Eyebrow>
          </Reveal>
        </div>

        <Accordion type="single" collapsible defaultValue="item-0" style={{ borderTop: "1px solid #D4CFC6" }}>
          {t.servicos.items.map((service, i) => (
            <AccordionItem key={service.title} value={`item-${i}`} className="border-rga-border">
              <AccordionTrigger className="py-8 hover:no-underline">
                <div className="grid w-full items-center gap-4 md:gap-12" style={{ gridTemplateColumns: "64px 1fr" }}>
                  <span className="tabular-nums text-[13px] tracking-[0.12em] text-rga-blood">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-rga-display font-medium" style={{ fontSize: "clamp(24px,3.6vw,50px)", lineHeight: 1.08, letterSpacing: "-0.01em" }}>
                    {service.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="flex flex-wrap items-start gap-8 md:gap-16" style={{ paddingLeft: "clamp(80px,calc(64px + 3vw),112px)" }}>
                  <p className="m-0 max-w-[52ch] text-rga-navy-mid" style={{ fontSize: "clamp(16px,1.4vw,18px)", lineHeight: 1.7 }}>
                    {service.body}
                  </p>
                  <ul className="m-0 flex flex-col gap-2.5 p-0" style={{ listStyle: "none", minWidth: 180 }}>
                    {service.tags.map((tag) => (
                      <li key={tag} className="text-[12px] uppercase tracking-[0.12em] text-rga-text-muted">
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
```

Note: this reuses the project's existing `ChevronDown`-rotate-180 accordion icon instead of the
prototype's "+"-rotates-to-45° icon — a deliberate, small visual simplification traded for
reusing an already-accessible, keyboard-navigable primitive instead of hand-rolling a new one.

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Servicos.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Servicos.tsx
git commit -m "feat: add Servicos accordion section for home v2"
```

---

### Task 13: `Sobre` section

**Files:**
- Create: `src/routes/$lang/-components/Sobre.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Sobre.tsx
import { Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Sobre({ t }: { t: Dictionary }) {
  return (
    <section id="sobre" className="relative overflow-hidden border-t bg-rga-cream-light px-4 text-rga-navy sm:px-6 md:px-10" style={{ padding: "clamp(90px,14vh,160px) clamp(16px,4vw,40px)", borderColor: "#D4CFC6" }}>
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-24">
        <div>
          <Reveal className="mb-9">
            <Eyebrow>{t.sobre.eyebrow}</Eyebrow>
          </Reveal>
          {t.sobre.paragraphs.map((paragraph, i) => (
            <Reveal key={i} className="mb-6">
              <p className="m-0 max-w-[60ch] text-rga-navy-mid" style={{ fontSize: "clamp(16px,1.5vw,19px)", lineHeight: 1.7 }}>
                {paragraph}
              </p>
            </Reveal>
          ))}
          <Reveal>
            <p
              className="m-0 border-l-2 border-rga-blood font-rga-display italic text-rga-navy"
              style={{ fontSize: "clamp(22px,2.4vw,30px)", lineHeight: 1.4, paddingLeft: 22 }}
            >
              {t.sobre.quote}
            </p>
          </Reveal>
        </div>
        <Reveal>
          <div className="bg-rga-navy p-[18px]">
            <div className="relative overflow-hidden" style={{ aspectRatio: "4/5" }}>
              <img
                src={`${import.meta.env.BASE_URL}rodrigo.jpg`}
                alt={t.sobre.photoLabel}
                className="block h-full w-full object-cover"
                style={{ objectPosition: "60% 40%", filter: "grayscale(1) contrast(1.08)" }}
              />
            </div>
            <div className="mt-3.5 flex items-center gap-2.5">
              <span className="block h-[1.5px] w-6 bg-rga-blood" />
              <span className="text-[11px] uppercase tracking-[0.16em] text-rga-cream opacity-75">
                {t.sobre.photoLabel}
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Sobre.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Sobre.tsx
git commit -m "feat: add Sobre section for home v2"
```

---

### Task 14: `Contato` section with mailto form and footer

**Files:**
- Create: `src/routes/$lang/-components/Contato.tsx`

- [ ] **Step 1: Create the component**

```tsx
// src/routes/$lang/-components/Contato.tsx
import type { FormEvent } from "react";
import { useMagnetic, Reveal, Eyebrow } from "@/components/rga";
import type { Dictionary } from "@/i18n/types";

export function Contato({ t }: { t: Dictionary }) {
  const magneticRef = useMagnetic<HTMLButtonElement>();

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const nome = (form.elements.namedItem("nome") as HTMLInputElement)?.value.trim() ?? "";
    const email = (form.elements.namedItem("email") as HTMLInputElement)?.value.trim() ?? "";
    const mensagem = (form.elements.namedItem("mensagem") as HTMLTextAreaElement)?.value.trim() ?? "";
    const subject = encodeURIComponent(`Contato pelo site — ${nome || "sem nome"}`);
    const body = encodeURIComponent(`${mensagem}\n\n— ${nome}\n${email}`);
    window.location.href = `mailto:rodrigoanselmodasilva@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contato" className="relative overflow-hidden bg-rga-navy px-4 text-rga-cream sm:px-6 md:px-10" style={{ padding: "clamp(90px,14vh,170px) clamp(16px,4vw,40px) 0" }}>
      <div className="mx-auto w-full max-w-[1440px]">
        <Reveal className="mb-6">
          <Eyebrow>{t.contatoV2.eyebrow}</Eyebrow>
        </Reveal>
        <h2
          className="m-0 max-w-[16ch] font-rga-display font-medium"
          style={{ marginBottom: "clamp(48px,8vh,80px)", fontSize: "clamp(38px,7vw,110px)", lineHeight: 1, letterSpacing: "-0.015em" }}
        >
          <Reveal>
            <span className="inline-block">{t.contatoV2.title}</span>
          </Reveal>
        </h2>

        <div className="grid gap-10 md:grid-cols-2 md:gap-24" style={{ paddingBottom: "clamp(64px,10vh,110px)" }}>
          <Reveal>
            <p className="m-0 mb-11 max-w-[42ch] text-rga-cream/[78%]" style={{ fontSize: "clamp(17px,1.6vw,21px)", lineHeight: 1.6 }}>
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
                  style={{ borderColor: "rgba(237,232,220,0.3)", padding: "12px 0" }}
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
                  style={{ borderColor: "rgba(237,232,220,0.3)", padding: "12px 0" }}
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
                  style={{ borderColor: "rgba(237,232,220,0.3)", padding: "12px 0" }}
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

        <footer className="flex flex-wrap items-center justify-between gap-5 border-t py-8" style={{ borderColor: "rgba(237,232,220,0.14)" }}>
          <span className="font-rga-display font-semibold text-rga-cream" style={{ fontSize: 19 }}>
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
```

- [ ] **Step 2: Verify**

Run: `npx tsc --noEmit && npx eslint src/routes/\$lang/-components/Contato.tsx`
Expected: tsc shows only the 1 known pre-existing error; eslint clean.

- [ ] **Step 3: Commit**

```bash
git add src/routes/\$lang/-components/Contato.tsx
git commit -m "feat: add Contato section with mailto form for home v2"
```

---

### Task 15: Rewrite `index.tsx` to compose the new home page

**Files:**
- Modify: `src/routes/$lang/index.tsx` (full replacement)

- [ ] **Step 1: Replace the entire file**

Replace the entire content of `src/routes/$lang/index.tsx` with:

```tsx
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
    <RgaChrome wipeLabel="Rodrigo Anselmo">
      <HomeLoader />
      <div className="relative w-full overflow-x-clip bg-rga-cream-light font-rga-body text-rga-navy">
        <HomeNav t={t} menuOpen={menuOpen} onMenuToggle={() => setMenuOpen((v) => !v)} />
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
```

- [ ] **Step 2: Verify types**

Run: `npx tsc --noEmit`
Expected: exit 0 — only the 1 known pre-existing `LanguageSwitcher.tsx` error should remain.

- [ ] **Step 3: Verify lint**

Run: `npx eslint src/routes/\$lang/index.tsx`
Expected: clean.

- [ ] **Step 4: Manual smoke test**

Run: `npm run dev` (or use the already-running dev server) and fetch
`http://localhost:5173/portfolio/pt/` (adjust port/base path per the terminal output).
Confirm the page renders without console errors: intro loader counts up then wipes away, hero
title with rotating word, all 8 sections render in order, case list shows the 4 real cases.

- [ ] **Step 5: Commit**

```bash
git add src/routes/\$lang/index.tsx
git commit -m "feat: rebuild home page to match Rodrigo Anselmo v2.dc.html"
```

---

### Task 16: Full verification pass

**Files:** none (verification only)

- [ ] **Step 1: Type-check and lint the whole project**

Run: `npx tsc --noEmit`
Expected: only the 1 known pre-existing `LanguageSwitcher.tsx` error.

Run: `npx eslint src/routes/\$lang/ src/components/rga/`
Expected: clean (repo-wide `npm run lint` still fails on ~14,468 pre-existing errors in old,
untouched files — confirmed pre-existing during the case-page work — so scope the check to the
files this plan touches, same approach used throughout the case-page plan).

- [ ] **Step 2: Production build**

Run: `npm run build`
Expected: exit 0, `dist/` produced with no errors.

- [ ] **Step 3: Real-browser Playwright screenshot pass**

This step is mandatory, not optional — the case-page work found a real, severe production bug
(content permanently stuck invisible) that `tsc`/`build`/`curl` all missed, and only a real
rendered screenshot caught. Start `npm run preview`, then use Playwright (`npm install
playwright` in a scratch directory if not already available, `npx playwright install
chromium`) to:

1. Navigate to `/portfolio/pt/`, wait for `networkidle` plus ~2s for the loader to finish, and
   screenshot top/mid/bottom scroll positions across all 8 sections (Hero, Manifesto, Cases,
   Diferencial, Process, Servicos, Sobre, Contato).
2. Repeat with `reducedMotion: "reduce"` on the browser context.
3. Check `console --errors` / page console listeners for thrown errors at each step.
4. Confirm the Process section's horizontal-scroll actually moves the track as you scroll
   (compare a screenshot at 0% Process-section-scroll vs. 100%) and that its mobile/flat
   fallback (resize viewport to <900px width) renders as a static vertical stack instead.
5. Confirm the Cases section's hover-following preview shows the correct cover image per row
   (Playwright `hover()` on each case row, screenshot).
6. Confirm all text is actually visible (not stuck at `opacity: 0` / off-screen transforms) in
   normal motion mode — this is exactly the class of bug found last time.

If anything renders incorrectly, fix it in the relevant task's file, re-run `tsc`/`eslint`,
commit the fix with a `fix:` message describing the bug (not amending the original task
commit), and re-screenshot to confirm.

- [ ] **Step 4: Manual QA across locales**

Visit `/portfolio/en/` and `/portfolio/es/` and confirm all section copy is localized
correctly, the language switcher works, and the mobile menu / nav labels are translated.

- [ ] **Step 5: Reduced-motion and accessibility spot check**

With `prefers-reduced-motion: reduce` emulated: confirm the loader is skipped entirely, the
custom cursor is absent (native cursor visible), and text/images render immediately without
transform/opacity animation. Tab through the page and confirm focus reaches the nav links,
language switcher, case rows, accordion triggers, and the contact form fields/submit button in
a sensible order.

- [ ] **Step 6: Commit (if any fixes were needed)**

If Steps 1–5 required changes, commit them individually with messages describing the fix. If
everything passed with no changes, there is nothing to commit for this task.
