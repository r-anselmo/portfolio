import type { Locale } from "./config";

export interface HomeCopy {
  skip: string;
  nav: { label: string; cases: string; about: string; contact: string };
  languages: string;
  photoAlt: string;
  role: string;
  lead: string;
  seeCases: string;
  resume: string;
  resumeFile: string;
  downloading: string;
  said: string;
  done: string;
  /** Cada título vem em duas partes: a segunda recebe a cor. */
  featured: [string, string];
  open: string;
  cards: Record<
    "mydose-dose-scale" | "mydose-dose-habits" | "mercado-farma" | "pier-x",
    string
  >;
  more: [string, string];
  others: Record<string, string>;
  about: [string, string];
  aboutText: string;
  beliefs: { title: string; items: { title: string; text: string }[] };
  /** Trabalho e estudo têm nós diferentes na linha do tempo. */
  path: {
    kind: "work" | "study";
    when: string;
    what: string;
    text?: string;
    courses?: [name: string, from: string][];
  }[];
  how: [string, string];
  steps: { title: string; text: string }[];
  talk: [string, string];
  talkText: string;
  whatsapp: string;
  copy: string;
  copied: string;
  now: string;
  story: { context: string; changes: string; results: string };
  toTop: string;
  allCases: string;
  opening: string;
  imageFailed: string;
  retry: string;
}

export const homeCopy: Record<Locale, HomeCopy> = {
  pt: {
    skip: "Ir para os cases",
    nav: {
      label: "Principal",
      cases: "Cases",
      about: "Sobre",
      contact: "Contato",
    },
    languages: "Idioma",
    photoAlt: "Rodrigo Anselmo trabalhando, de óculos, em perfil.",
    role: "Product Manager · Product Designer · Growth Designer",
    lead: "Desenho soluções onde negócio, narrativa e design se encontram, do problema à execução.",
    seeCases: "Ver os cases",
    resume: "Baixar currículo",
    resumeFile: "rodrigo-anselmo-curriculo.pdf",
    downloading: "Baixando",
    said: "Todo mundo tem estratégia",
    done: "Eu coloco no ar",
    featured: ["Cases em", "destaque"],
    open: "Ver o case",
    cards: {
      "mydose-dose-scale":
        "Uma IA de marketing que vendia, mas não segurava os clientes. Refizemos o produto em torno de uma conversa.",
      "mydose-dose-habits":
        "De rede social de hábitos a parceiro do consultório, com prontuário de validade jurídica.",
      "mercado-farma":
        "Mais farmácias comprando on-line, com feiras e liveshops que chegaram a R$ 2 milhões em uma edição.",
      "pier-x":
        "Toda a gestão da inovação em uma só plataforma, das horas de trabalho ao formulário da Lei do Bem.",
    },
    more: ["Mais nove", "projetos"],
    others: {
      "vitamine-se":
        "O funil de um e-commerce de suplementos transformado em hipóteses para testar.",
      pieracciani:
        "Site novo para uma consultoria de inovação que mudava de marca.",
      "radar-da-inovacao":
        "Editais em um só lugar, com uma nota que mostra quais combinam com cada empresa.",
      moodbe: "Um app de encontros que quer tirar as pessoas do app.",
      sara: "A bula de papel vira busca, tópicos e vídeo.",
      georgiapro:
        "Uma loja americana com três meses para vender on-line antes de estrear na TV.",
      "aion-solution":
        "Dados de lucratividade do varejo traduzidos em próximas ações.",
      eadtech: "Uma plataforma de ensino refeita em um mês.",
      "portal-de-licitacoes":
        "Licitações que o fornecedor encontra a tempo e entende rápido.",
    },
    about: ["Do Direito", "ao design"],
    aboutText:
      "Estudei Direito por paixão por história, sociedade e comportamento humano. Cheguei ao design sem saber nada de tecnologia, mas trouxe sociologia, filosofia, leis e mediação. Por isso, não olho só para o usuário: olho para o acordo entre pessoas e negócio, e para o que um produto muda na sociedade.",
    beliefs: {
      title: "No que acredito",
      items: [
        {
          title: "O UX Designer de antes não existe mais",
          text: "A IA já ajuda a pesquisar, desenhar e montar protótipos. Nosso papel agora é estudar pessoas e mercados, encontrar as oportunidades e dar direção. É ser a empatia que a máquina não consegue.",
        },
        {
          title: "Velocidade sem direção vira retrabalho",
          text: "Com IA, qualquer pessoa pode criar qualquer coisa. Pesquisa, ideação e validação continuam, mas em um caminho flexível, com testes controlados e em ritmo acelerado. É por isso que trabalho com Growth Design.",
        },
        {
          title: "UX é mediação",
          text: "Defender só o usuário não basta. Meu trabalho é mediar o que o negócio precisa e o que as pessoas precisam, até funcionar para os dois.",
        },
        {
          title: "Um bom produto muda a sociedade",
          text: "A Uber mudou como entendemos o transporte. O Airbnb, como planejamos uma viagem. Quero ajudar a criar experiências com impacto financeiro, social e histórico.",
        },
      ],
    },
    path: [
      {
        kind: "study",
        when: "Em andamento, até jul 2027",
        what: "Pós-graduação em UX",
        text: "User Experience Design and Beyond, na PUCRS.",
      },
      {
        kind: "work",
        when: "Out 2025 – hoje",
        what: "MyDOSE",
        text: "Product Manager e Product Designer em uma healthtech com IA. Da pesquisa ao código em produção.",
      },
      {
        kind: "study",
        when: "2025",
        what: "Certificações",
        courses: [
          ["Foundations of UX Design", "Google, set"],
          ["Start the UX Design Process", "Google, set"],
          ["AI for Designers", "IxDF, jun"],
          ["Journey Mapping", "IxDF, abr"],
        ],
      },
      {
        kind: "study",
        when: "2024",
        what: "Certificações",
        courses: [
          ["Gamification", "IxDF, jul"],
          ["Data-Driven Design", "IxDF, mai"],
          ["Mobile UI Design", "IxDF, fev"],
          ["Object-Oriented UX", "IxDF, fev"],
          ["Agile Methods for UX Design", "IxDF, jan"],
        ],
      },
      {
        kind: "work",
        when: "Ago 2023 – hoje",
        what: "Deploy UX",
        text: "UX/UI e growth para EMS, Pieracciani, Pier X, GeorgiaPro, MoodBe e outros clientes.",
      },
      {
        kind: "study",
        when: "2023",
        what: "Certificações",
        courses: [
          ["LUPA, UX Research", "ResearchPro, jul"],
          ["D.Strava, UI Design", "Deploy UX, jul"],
          ["UX & Web Design Master Course", "Udemy, jun"],
          ["Building Design System in Figma", "Udemy, jun"],
          ["Design Rules", "Udemy, mar"],
          ["User Experience Design Fundamentals", "Udemy, mar"],
          ["Lean Six Sigma Yellow Belt", "FM2S, fev"],
          ["User Experience", "FIAP, fev"],
          ["Design Thinking", "FIAP, fev"],
          ["Big Data", "FIAP, fev"],
          ["Design Thinking na Prática", "Udemy, jan"],
          ["UX para quem (ainda) não é de UX", "Udemy, jan"],
        ],
      },
      {
        kind: "study",
        when: "Jul 2022 – ago 2023",
        what: "Pós-graduação em Direito Tributário",
        text: "Escola Nacional da Advocacia.",
      },
      {
        kind: "work",
        when: "Jan 2020 – jul 2023",
        what: "Advocacia",
        text: "Pesquisa jurídica, contratos e adequação à LGPD.",
      },
      {
        kind: "study",
        when: "Jan 2015 – mar 2020",
        what: "Bacharelado em Direito",
        text: "Faculdade CESUSC.",
      },
    ],
    how: ["Como", "trabalho"],
    steps: [
      {
        title: "Ler os números",
        text: "Começo pela North Star e pelo funil, para ver onde as pessoas avançam, param ou somem.",
      },
      {
        title: "Entender o porquê",
        text: "O dado aponta o lugar, e a conversa explica o motivo. Entrevisto e observo o uso.",
      },
      {
        title: "Apostar e testar",
        text: "Cada oportunidade vira hipótese com métrica. Escolho o menor teste que responde.",
      },
      {
        title: "Entregar e medir",
        text: "Levo até a produção com os eventos de medição definidos. O aprendizado abre o próximo ciclo.",
      },
    ],
    talk: ["Vamos", "conversar?"],
    talkText: "Me conta sobre a vaga ou o produto que você quer fazer crescer.",
    whatsapp: "Chamar no WhatsApp",
    copy: "Copiar e-mail",
    copied: "Copiado",
    now: "agora em Florianópolis, Brasil",
    story: { context: "Contexto", changes: "Mudanças", results: "Resultado" },
    toTop: "Voltar ao topo",
    allCases: "Ver todos os cases",
    opening: "Abrindo a página",
    imageFailed: "A imagem não carregou.",
    retry: "Tentar de novo",
  },
  en: {
    skip: "Skip to case studies",
    nav: { label: "Main", cases: "Work", about: "About", contact: "Contact" },
    languages: "Language",
    photoAlt: "Rodrigo Anselmo at work, wearing glasses, in profile.",
    role: "Product Manager · Product Designer · Growth Designer",
    lead: "I design solutions where business, narrative and design meet, from problem to execution.",
    seeCases: "See my work",
    resume: "Download résumé",
    resumeFile: "rodrigo-anselmo-resume.pdf",
    downloading: "Downloading",
    said: "Everyone has a strategy",
    done: "I ship it",
    featured: ["Featured", "work"],
    open: "View case study",
    cards: {
      "mydose-dose-scale":
        "A marketing AI that sold but didn't keep its clients. We rebuilt the product around a conversation.",
      "mydose-dose-habits":
        "From a social network for habits to a partner in the consulting room, with a legally valid health record.",
      "mercado-farma":
        "More pharmacies buying online, with trade fairs and live shopping that reached R$ 2 million in a single edition.",
      "pier-x":
        "All innovation management on a single platform, from working hours to Brazil's R&D tax incentive form.",
    },
    more: ["Nine more", "projects"],
    others: {
      "vitamine-se":
        "A supplements e-commerce funnel turned into hypotheses to test.",
      pieracciani:
        "A new website for an innovation consultancy going through a rebrand.",
      "radar-da-inovacao":
        "Funding calls in one place, with a score that shows which ones fit each company.",
      moodbe: "A dating app that wants to get people off the app.",
      sara: "The paper medicine leaflet becomes search, topics and video.",
      georgiapro:
        "An American store with three months to start selling online before its TV debut.",
      "aion-solution":
        "Retail profitability data translated into next actions.",
      eadtech: "A learning platform rebuilt in one month.",
      "portal-de-licitacoes":
        "Public tenders that suppliers find in time and understand quickly.",
    },
    about: ["From law", "to design"],
    aboutText:
      "I studied law out of a passion for history, society and human behavior. I came to design knowing nothing about technology, but I brought sociology, philosophy, law and mediation. That is why I don't look only at the user: I look at the agreement between people and business, and at what a product changes in society.",
    beliefs: {
      title: "What I believe",
      items: [
        {
          title: "The UX Designer of the past is gone",
          text: "AI already helps with research, design and prototypes. Our role now is to study people and markets, find the opportunities and set direction. It is to be the empathy a machine cannot be.",
        },
        {
          title: "Speed without direction becomes rework",
          text: "With AI, anyone can create anything. Research, ideation and validation remain, but on a flexible path, with controlled tests at a fast pace. That is why I work with Growth Design.",
        },
        {
          title: "UX is mediation",
          text: "Standing up only for the user is not enough. My job is to mediate between what the business needs and what people need, until it works for both.",
        },
        {
          title: "A good product changes society",
          text: "Uber changed how we understand transportation. Airbnb, how we plan a trip. I want to help create experiences with financial, social and historical impact.",
        },
      ],
    },
    path: [
      {
        kind: "study",
        when: "In progress, until Jul 2027",
        what: "Postgraduate degree in UX",
        text: "User Experience Design and Beyond, at PUCRS.",
      },
      {
        kind: "work",
        when: "Oct 2025 – today",
        what: "MyDOSE",
        text: "Product Manager and Product Designer at an AI healthtech. From research to code in production.",
      },
      {
        kind: "study",
        when: "2025",
        what: "Certifications",
        courses: [
          ["Foundations of UX Design", "Google, Sep"],
          ["Start the UX Design Process", "Google, Sep"],
          ["AI for Designers", "IxDF, Jun"],
          ["Journey Mapping", "IxDF, Apr"],
        ],
      },
      {
        kind: "study",
        when: "2024",
        what: "Certifications",
        courses: [
          ["Gamification", "IxDF, Jul"],
          ["Data-Driven Design", "IxDF, May"],
          ["Mobile UI Design", "IxDF, Feb"],
          ["Object-Oriented UX", "IxDF, Feb"],
          ["Agile Methods for UX Design", "IxDF, Jan"],
        ],
      },
      {
        kind: "work",
        when: "Aug 2023 – today",
        what: "Deploy UX",
        text: "UX/UI and growth for EMS, Pieracciani, Pier X, GeorgiaPro, MoodBe and other clients.",
      },
      {
        kind: "study",
        when: "2023",
        what: "Certifications",
        courses: [
          ["LUPA, UX Research", "ResearchPro, Jul"],
          ["D.Strava, UI Design", "Deploy UX, Jul"],
          ["UX & Web Design Master Course", "Udemy, Jun"],
          ["Building Design System in Figma", "Udemy, Jun"],
          ["Design Rules", "Udemy, Mar"],
          ["User Experience Design Fundamentals", "Udemy, Mar"],
          ["Lean Six Sigma Yellow Belt", "FM2S, Feb"],
          ["User Experience", "FIAP, Feb"],
          ["Design Thinking", "FIAP, Feb"],
          ["Big Data", "FIAP, Feb"],
          ["Design Thinking na Prática", "Udemy, Jan"],
          ["UX para quem (ainda) não é de UX", "Udemy, Jan"],
        ],
      },
      {
        kind: "study",
        when: "Jul 2022 – Aug 2023",
        what: "Postgraduate degree in Tax Law",
        text: "Escola Nacional da Advocacia.",
      },
      {
        kind: "work",
        when: "Jan 2020 – Jul 2023",
        what: "Law practice",
        text: "Legal research, contracts and data protection.",
      },
      {
        kind: "study",
        when: "Jan 2015 – Mar 2020",
        what: "Bachelor of Laws",
        text: "Faculdade CESUSC.",
      },
    ],
    how: ["How I", "work"],
    steps: [
      {
        title: "Read the numbers",
        text: "I start with the North Star and the funnel, to see where people move forward, stop or disappear.",
      },
      {
        title: "Understand why",
        text: "Data points to the place, and conversation explains the reason. I interview people and watch them use it.",
      },
      {
        title: "Bet and test",
        text: "Each opportunity becomes a hypothesis with a metric. I choose the smallest test that gives an answer.",
      },
      {
        title: "Ship and measure",
        text: "I take it to production with the tracking events defined. What we learn opens the next cycle.",
      },
    ],
    talk: ["Shall we", "talk?"],
    talkText: "Tell me about the role, or the product you want to grow.",
    whatsapp: "Message on WhatsApp",
    copy: "Copy email",
    copied: "Copied",
    now: "right now in Florianópolis, Brazil",
    story: { context: "Context", changes: "Changes", results: "Results" },
    toTop: "Back to top",
    allCases: "See all case studies",
    opening: "Opening the page",
    imageFailed: "The image didn't load.",
    retry: "Try again",
  },
  es: {
    skip: "Ir a los casos",
    nav: {
      label: "Principal",
      cases: "Casos",
      about: "Sobre mí",
      contact: "Contacto",
    },
    languages: "Idioma",
    photoAlt: "Rodrigo Anselmo trabajando, con gafas, de perfil.",
    role: "Product Manager · Product Designer · Growth Designer",
    lead: "Diseño soluciones donde negocio, narrativa y diseño se encuentran, del problema a la ejecución.",
    seeCases: "Ver los casos",
    resume: "Descargar CV (EN)",
    resumeFile: "rodrigo-anselmo-resume.pdf",
    downloading: "Descargando",
    said: "Todo el mundo tiene estrategia",
    done: "Yo la pongo en marcha",
    featured: ["Casos", "destacados"],
    open: "Ver el caso",
    cards: {
      "mydose-dose-scale":
        "Una IA de marketing que se vendía, pero no retenía a sus clientes. Rehicimos el producto en torno a una conversación.",
      "mydose-dose-habits":
        "De red social de hábitos a aliado del consultorio, con historia clínica de validez jurídica.",
      "mercado-farma":
        "Más farmacias comprando online, con ferias y liveshops que llegaron a R$ 2 millones en una edición.",
      "pier-x":
        "Toda la gestión de la innovación en una sola plataforma, de las horas de trabajo al formulario de la Lei do Bem.",
    },
    more: ["Nueve proyectos", "más"],
    others: {
      "vitamine-se":
        "El embudo de un e-commerce de suplementos convertido en hipótesis para probar.",
      pieracciani:
        "Sitio nuevo para una consultora de innovación que cambiaba de marca.",
      "radar-da-inovacao":
        "Convocatorias en un solo lugar, con un puntaje que muestra cuáles encajan con cada empresa.",
      moodbe: "Una app de citas que quiere sacar a las personas de la app.",
      sara: "El prospecto en papel se vuelve búsqueda, temas y video.",
      georgiapro:
        "Una tienda estadounidense con tres meses para vender online antes de estrenarse en la TV.",
      "aion-solution":
        "Datos de rentabilidad del comercio traducidos en próximas acciones.",
      eadtech: "Una plataforma de enseñanza rehecha en un mes.",
      "portal-de-licitacoes":
        "Licitaciones que el proveedor encuentra a tiempo y entiende rápido.",
    },
    about: ["Del Derecho", "al diseño"],
    aboutText:
      "Estudié Derecho por pasión por la historia, la sociedad y el comportamiento humano. Llegué al diseño sin saber nada de tecnología, pero traje sociología, filosofía, leyes y mediación. Por eso no miro solo al usuario: miro el acuerdo entre las personas y el negocio, y lo que un producto cambia en la sociedad.",
    beliefs: {
      title: "En qué creo",
      items: [
        {
          title: "El UX Designer de antes ya no existe",
          text: "La IA ya ayuda a investigar, diseñar y armar prototipos. Nuestro papel ahora es estudiar personas y mercados, encontrar las oportunidades y dar dirección. Es ser la empatía que la máquina no logra ser.",
        },
        {
          title: "La velocidad sin dirección se vuelve retrabajo",
          text: "Con IA, cualquier persona puede crear cualquier cosa. La investigación, la ideación y la validación siguen, pero en un camino flexible, con pruebas controladas y a ritmo acelerado. Por eso trabajo con Growth Design.",
        },
        {
          title: "UX es mediación",
          text: "Defender solo al usuario no basta. Mi trabajo es mediar entre lo que necesita el negocio y lo que necesitan las personas, hasta que funcione para ambos.",
        },
        {
          title: "Un buen producto cambia la sociedad",
          text: "Uber cambió cómo entendemos el transporte. Airbnb, cómo planeamos un viaje. Quiero ayudar a crear experiencias con impacto financiero, social e histórico.",
        },
      ],
    },
    path: [
      {
        kind: "study",
        when: "En curso, hasta jul 2027",
        what: "Posgrado en UX",
        text: "User Experience Design and Beyond, en la PUCRS.",
      },
      {
        kind: "work",
        when: "Oct 2025 – hoy",
        what: "MyDOSE",
        text: "Product Manager y Product Designer en una healthtech con IA. De la investigación al código en producción.",
      },
      {
        kind: "study",
        when: "2025",
        what: "Certificaciones",
        courses: [
          ["Foundations of UX Design", "Google, sep"],
          ["Start the UX Design Process", "Google, sep"],
          ["AI for Designers", "IxDF, jun"],
          ["Journey Mapping", "IxDF, abr"],
        ],
      },
      {
        kind: "study",
        when: "2024",
        what: "Certificaciones",
        courses: [
          ["Gamification", "IxDF, jul"],
          ["Data-Driven Design", "IxDF, may"],
          ["Mobile UI Design", "IxDF, feb"],
          ["Object-Oriented UX", "IxDF, feb"],
          ["Agile Methods for UX Design", "IxDF, ene"],
        ],
      },
      {
        kind: "work",
        when: "Ago 2023 – hoy",
        what: "Deploy UX",
        text: "UX/UI y growth para EMS, Pieracciani, Pier X, GeorgiaPro, MoodBe y otros clientes.",
      },
      {
        kind: "study",
        when: "2023",
        what: "Certificaciones",
        courses: [
          ["LUPA, UX Research", "ResearchPro, jul"],
          ["D.Strava, UI Design", "Deploy UX, jul"],
          ["UX & Web Design Master Course", "Udemy, jun"],
          ["Building Design System in Figma", "Udemy, jun"],
          ["Design Rules", "Udemy, mar"],
          ["User Experience Design Fundamentals", "Udemy, mar"],
          ["Lean Six Sigma Yellow Belt", "FM2S, feb"],
          ["User Experience", "FIAP, feb"],
          ["Design Thinking", "FIAP, feb"],
          ["Big Data", "FIAP, feb"],
          ["Design Thinking na Prática", "Udemy, ene"],
          ["UX para quem (ainda) não é de UX", "Udemy, ene"],
        ],
      },
      {
        kind: "study",
        when: "Jul 2022 – ago 2023",
        what: "Posgrado en Derecho Tributario",
        text: "Escola Nacional da Advocacia.",
      },
      {
        kind: "work",
        when: "Ene 2020 – jul 2023",
        what: "Abogacía",
        text: "Investigación jurídica, contratos y protección de datos.",
      },
      {
        kind: "study",
        when: "Ene 2015 – mar 2020",
        what: "Licenciatura en Derecho",
        text: "Faculdade CESUSC.",
      },
    ],
    how: ["Cómo", "trabajo"],
    steps: [
      {
        title: "Leer los números",
        text: "Empiezo por la North Star y el embudo, para ver dónde las personas avanzan, se detienen o desaparecen.",
      },
      {
        title: "Entender el porqué",
        text: "El dato señala el lugar, y la conversación explica el motivo. Entrevisto y observo el uso.",
      },
      {
        title: "Apostar y probar",
        text: "Cada oportunidad se vuelve una hipótesis con métrica. Elijo la prueba más pequeña que responde.",
      },
      {
        title: "Entregar y medir",
        text: "Lo llevo a producción con los eventos de medición definidos. El aprendizaje abre el próximo ciclo.",
      },
    ],
    talk: ["", "¿Hablamos?"],
    talkText:
      "Cuéntame sobre la vacante o el producto que quieres hacer crecer.",
    whatsapp: "Escribir por WhatsApp",
    copy: "Copiar email",
    copied: "Copiado",
    now: "ahora en Florianópolis, Brasil",
    story: { context: "Contexto", changes: "Cambios", results: "Resultado" },
    toTop: "Volver arriba",
    allCases: "Ver todos los casos",
    opening: "Abriendo la página",
    imageFailed: "La imagen no se cargó.",
    retry: "Intentar de nuevo",
  },
};
