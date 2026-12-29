import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "portal-de-licitacoes",
  cover: "portal.webp",
  screens: {
    inicio: {
      file: "inicio.webp",
      width: 2400,
      height: 1900,
      frame: "desktop",
    },
    mesa: {
      file: "mesa.webp",
      width: 2400,
      height: 1269,
      frame: "plain",
      mobile: {
        file: "mesa-m.webp",
        width: 1240,
        height: 700,
      },
    },
    perfis: {
      file: "perfis.webp",
      width: 2415,
      height: 665,
      frame: "plain",
      mobile: {
        file: "perfis-m.webp",
        width: 840,
        height: 650,
      },
    },
    antes: {
      file: "antes.webp",
      width: 2400,
      height: 2500,
      frame: "desktop",
    },
    depois: {
      file: "depois.webp",
      width: 2400,
      height: 2500,
      frame: "desktop",
    },
    disputas: {
      file: "disputas.webp",
      width: 2400,
      height: 933,
      frame: "plain",
      mobile: {
        file: "disputas-m.webp",
        width: 840,
        height: 1880,
      },
    },
    documentos: {
      file: "documentos.webp",
      width: 1410,
      height: 990,
      frame: "card",
    },
    interesse: {
      file: "interesse.webp",
      width: 780,
      height: 1688,
    },
    andamento: {
      file: "andamento.webp",
      width: 780,
      height: 1688,
    },
    cadastro: {
      file: "cadastro.webp",
      width: 2400,
      height: 2260,
      frame: "desktop",
    },
    manuais: {
      file: "manuais.webp",
      width: 2400,
      height: 1590,
      frame: "desktop",
    },
    passo: {
      file: "passo.webp",
      width: 2400,
      height: 1590,
      frame: "desktop",
    },
    assistente: {
      file: "assistente.webp",
      width: 2400,
      height: 620,
      frame: "plain",
      mobile: {
        file: "assistente-m.webp",
        width: 840,
        height: 2260,
      },
    },
    atendimento: {
      file: "atendimento.webp",
      width: 2400,
      height: 933,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Portal de Licitações",
      status: "Entregue em design",
      title: "Um portal que o fornecedor entende",
      summary:
        "Uma grande companhia brasileira queria renovar o portal em que fornecedores disputam as suas licitações. O pedido era visual. A análise mostrou que o conteúdo estava agrupado de um jeito diferente de como as pessoas procuravam, e o portal inteiro foi reorganizado.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "2023",
        },
        {
          label: "Plataforma",
          value: "Web e celular",
        },
        {
          label: "Setor",
          value: "Setor público",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Início da área do fornecedor, com licitações, documentos, vistorias, contratos e pagamentos na mesma tela.",
          caption: "A área do fornecedor",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Participar de uma licitação já é difícil. São prazos curtos, linguagem jurídica e muitos documentos.",
          "Venho do direito, com atuação em direito tributário, e já conhecia o processo licitatório. Isso me ajudou a entender as dores dos fornecedores e a olhar a jornada pelo lado deles.",
          "Foi o meu primeiro projeto como UX designer depois da transição de carreira. Cuidei dele com o apoio ocasional de outro designer, da pesquisa aos protótipos e à conversa direta com o cliente.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Chegar de olhos vendados",
            body: "Analisamos 16 telas da proposta inicial com o teste do porta-malas, de Steve Krug: onde estou, como cheguei, o que posso fazer e para onde vou. Saíram mais de 40 comentários.",
          },
          {
            title: "Levar as dúvidas para a mesa",
            body: "Discutimos as telas com os times técnico, de licitações e de fornecedores do cliente. Dali veio um pedido central: o fornecedor precisava acompanhar o andamento.",
          },
          {
            title: "Testar com usuários reais",
            body: "Os protótipos navegáveis foram para o Maze, com 8 a 12 pessoas. A nova estrutura se confirmou, e os ajustes foram principalmente de navegação.",
          },
        ],
        figures: [
          {
            screen: "mesa",
            alt: "Tela da proposta inicial do portal cercada de comentários da análise, ligados por setas a cada parte.",
            caption: "A proposta inicial, com as perguntas da nossa análise",
          },
          {
            screen: "perfis",
            alt: "Quadro com o que o fornecedor e o revendedor ainda não qualificados precisam fazer no portal.",
            caption: "O que cada perfil precisa fazer antes de se qualificar",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "O conteúdo agrupado como as pessoas procuram",
            body: [
              "O que está em andamento vem primeiro. Cada licitação abre na própria lista, com a etapa, os prazos e o resumo do edital, e dali o fornecedor entra, baixa ou marca interesse.",
              "Licitações, qualificação técnica, manuais, perguntas e atendimento ganharam lugares próprios no menu.",
            ],
            why: "A informação já existia, mas não estava agrupada do jeito que o fornecedor procurava.",
            layout: "duo",
            figures: [
              {
                screen: "antes",
                alt: "Proposta inicial do portal, com totais, acesso ao pregão e lista geral de licitações.",
                caption: "Antes: a proposta inicial",
              },
              {
                screen: "depois",
                alt: "Novo portal, com totais no topo e as licitações em andamento abertas na lista.",
                caption: "Depois: o que está em andamento vem primeiro",
              },
            ],
          },
          {
            title: "Quatro disputas, um só padrão",
            body: [
              "Pregão, licitação, leilão e cotação eletrônica seguem a mesma base: número, modalidade e etapa no topo, abas logo abaixo e as ações sempre no mesmo lugar. Só muda o que é próprio de cada uma.",
            ],
            why: "Quem aprende a participar de uma já sabe se orientar nas outras.",
            figures: [
              {
                screen: "disputas",
                alt: "Topo das páginas de pregão, licitação, leilão e cotação eletrônica, com a mesma estrutura.",
                caption: "A mesma estrutura nas quatro modalidades",
              },
            ],
          },
          {
            title: "O mesmo documento serve de novo",
            body: [
              "O que o fornecedor envia fica guardado na área dele, com o status da análise, e vale para as próximas licitações.",
            ],
            why: "Fornecedores, e quem queria ser um, reclamavam de reunir e enviar tudo outra vez, mesmo tendo feito isso uma semana antes em outro processo.",
            figures: [
              {
                screen: "documentos",
                alt: "Lista de documentos com os status aprovado, em análise e rejeitado.",
                caption: "Cada documento com o seu status",
              },
            ],
          },
          {
            title: "Uma licitação que ele acompanha",
            body: [
              "O fornecedor salva as licitações que interessam, vê em que etapa cada uma está e recebe sugestões pelo seu histórico.",
              "Avisos mostram quando o cadastro precisa de atualização ou a qualificação está perto de vencer. No celular, tudo isso continua à mão.",
            ],
            why: "Achar a licitação é só o começo. O que tira alguém da disputa é perder um prazo ou um documento.",
            figures: [
              {
                screen: "interesse",
                alt: "No celular, licitações de interesse e um aviso para atualizar o cadastro.",
                caption: "As licitações salvas",
              },
              {
                screen: "andamento",
                alt: "No celular, página de um pregão com a linha de etapas.",
                caption: "A etapa de cada disputa",
              },
            ],
          },
          {
            title: "Um cadastro que mostra quanto falta",
            body: [
              "Dados da empresa, segmento, banco, credenciamento e revisão viraram etapas, com o progresso à vista.",
            ],
            why: "No teste, as pessoas ainda confundiam cadastro com credenciamento e não entendiam por que precisavam dos dois.",
            figures: [
              {
                screen: "cadastro",
                alt: "Cadastro em etapas, com os dados da empresa e do representante.",
                caption: "O cadastro em etapas",
              },
            ],
          },
          {
            title: "Tutoriais que falam a mesma língua",
            body: [
              "Reorganizei e padronizei as páginas de tutoriais, manuais, normas e legislação. Todas seguem o mesmo formato, e um passo a passo explica o processo da proposta ao encerramento.",
            ],
            why: "Cada etapa depende de regras que o fornecedor novo não conhece. Um formato só ajuda a achar a resposta sem reaprender a página.",
            layout: "duo",
            figures: [
              {
                screen: "manuais",
                alt: "Página de manuais e regulamentos, com busca, filtros e cartões por assunto.",
                caption: "Manuais e regulamentos em um só lugar",
              },
              {
                screen: "passo",
                alt: "Passo a passo de uma licitação, com a etapa de habilitação aberta.",
                caption: "O processo, passo a passo",
              },
            ],
          },
          {
            title: "Uma assistente que leva à resposta",
            body: [
              "Desenhei o que a assistente virtual responde, como responde e o caminho até cada resposta. Ela pergunta o segmento e o que a pessoa precisa, e leva direto à licitação. Se não resolver, passa para um atendente.",
            ],
            why: "O fornecedor chega com uma dúvida específica e um prazo correndo. Poucas perguntas, na ordem certa, ajudam mais do que uma conversa longa.",
            figures: [
              {
                screen: "assistente",
                alt: "Fluxo da assistente em quatro passos: segmento, necessidade, tipo de acesso e resposta.",
                caption: "O caminho até a resposta",
              },
              {
                screen: "atendimento",
                alt: "Página de atendimento com a personagem da assistente virtual.",
                caption: "A página de atendimento",
              },
            ],
          },
        ],
      },
      results: {
        title: "O que foi entregue",
        items: [
          {
            date: "Análise",
            text: "16 telas revistas, com mais de 40 comentários.",
          },
          {
            date: "Arquitetura",
            text: "Conteúdo reagrupado e navegação refeita em todo o portal.",
          },
          {
            date: "Interface",
            text: "Portal público, quatro modalidades, tutoriais, atendimento, cadastro e área do fornecedor, no computador e no celular.",
          },
          {
            date: "Teste",
            text: "Protótipos navegáveis no Maze, com 8 a 12 pessoas e os ajustes aplicados.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Medir quantos fornecedores novos participam por licitação, quantos param no meio do cadastro e quantos ficam de fora por prazo ou documento.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "O pedido é o começo da conversa",
            body: "Pediram uma cara nova. As perguntas que fiz para desenhar mostraram que faltava organização.",
          },
        ],
      },
    },
    en: {
      product: "Portal de Licitações",
      status: "Delivered in design",
      title: "A portal that suppliers understand",
      summary:
        "A large Brazilian company wanted to refresh the portal where suppliers compete for its tenders. The request was visual. Our review showed that content was grouped differently from how people looked for it, and the whole portal was reorganized.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "2023",
        },
        {
          label: "Platform",
          value: "Web and mobile",
        },
        {
          label: "Industry",
          value: "Public sector",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Supplier area home, with tenders, documents, inspections, contracts and payments on one screen.",
          caption: "The supplier area",
        },
      ],
      context: {
        title: "The context",
        body: [
          "Taking part in a tender is already hard. Deadlines are short, the language is legal and there are many documents.",
          "I come from law, with a background in tax law, and already knew how public tenders work. That helped me understand the suppliers' pain points and see the journey from their side.",
          "It was my first project as a UX designer after changing careers. I led it with occasional support from another designer, from research to prototypes and direct conversations with the client.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Arriving blindfolded",
            body: "We reviewed 16 screens of the initial proposal with Steve Krug's trunk test: where am I, how did I get here, what can I do and where can I go. It produced more than 40 comments.",
          },
          {
            title: "Bringing the questions to the table",
            body: "We discussed the screens with the client's technical, tenders and supplier teams. One central request came out of it: suppliers needed to follow progress.",
          },
          {
            title: "Testing with real users",
            body: "The clickable prototypes went to Maze, with 8 to 12 people. The new structure held up, and the adjustments were mostly about navigation.",
          },
        ],
        figures: [
          {
            screen: "mesa",
            alt: "Screen from the initial proposal surrounded by review comments, with arrows pointing to each part.",
            caption: "The initial proposal, with the questions from our review",
          },
          {
            screen: "perfis",
            alt: "Board with what suppliers and resellers who are not yet qualified need to do on the portal.",
            caption: "What each profile needs to do before qualifying",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Content grouped the way people look",
            body: [
              "What is in progress comes first. Each tender opens right in the list, with its stage, deadlines and summary, and from there suppliers can enter, download or mark their interest.",
              "Tenders, technical qualification, manuals, questions and support each got their own place in the menu.",
            ],
            why: "The information already existed, but it wasn't grouped the way suppliers looked for it.",
            layout: "duo",
            figures: [
              {
                screen: "antes",
                alt: "Initial portal proposal, with totals, auction access and a general list of tenders.",
                caption: "Before: the initial proposal",
              },
              {
                screen: "depois",
                alt: "New portal, with totals at the top and ongoing tenders open in the list.",
                caption: "After: what is in progress comes first",
              },
            ],
          },
          {
            title: "Four ways to compete, one pattern",
            body: [
              "Reverse auctions, tenders, auctions and electronic quotes share the same base: number, type and stage at the top, tabs right below and actions always in the same place. Only what is specific to each one changes.",
            ],
            why: "Once you learn to take part in one, you know your way around the others.",
            figures: [
              {
                screen: "disputas",
                alt: "Top of the reverse auction, tender, auction and electronic quote pages, with the same structure.",
                caption: "The same structure across all four types",
              },
            ],
          },
          {
            title: "The same document works again",
            body: [
              "What suppliers send stays in their area, with its review status, and is valid for the next tenders.",
            ],
            why: "Suppliers, and people who wanted to become one, complained about gathering and sending everything again, even after doing it a week earlier for another process.",
            figures: [
              {
                screen: "documentos",
                alt: "List of documents with approved, under review and rejected statuses.",
                caption: "Each document with its status",
              },
            ],
          },
          {
            title: "A tender they can follow",
            body: [
              "Suppliers save the tenders they care about, see what stage each one is in and get suggestions based on their history.",
              "Notices show when registration needs updating or a qualification is about to expire. On mobile, it all stays within reach.",
            ],
            why: "Finding the tender is only the start. What takes someone out of the running is a missed deadline or document.",
            figures: [
              {
                screen: "interesse",
                alt: "On mobile, tenders of interest and a notice to update registration.",
                caption: "Saved tenders",
              },
              {
                screen: "andamento",
                alt: "On mobile, a reverse auction page with its timeline of stages.",
                caption: "The stage of each process",
              },
            ],
          },
          {
            title: "A registration that shows what's left",
            body: [
              "Company data, segment, bank details, accreditation and review became steps, with visible progress.",
            ],
            why: "In the test, people still confused registration with accreditation and didn't understand why they needed both.",
            figures: [
              {
                screen: "cadastro",
                alt: "Registration in steps, with company and representative data.",
                caption: "Registration in steps",
              },
            ],
          },
          {
            title: "Tutorials that speak the same language",
            body: [
              "I reorganized and standardized the tutorial, manual, standards and legislation pages. They all follow the same format, and a step-by-step guide explains the process from proposal to closing.",
            ],
            why: "Each stage depends on rules a new supplier doesn't know. A single format helps them find the answer without relearning the page.",
            layout: "duo",
            figures: [
              {
                screen: "manuais",
                alt: "Manuals and regulations page, with search, filters and cards by topic.",
                caption: "Manuals and regulations in one place",
              },
              {
                screen: "passo",
                alt: "Step-by-step guide to a tender, with the qualification stage open.",
                caption: "The process, step by step",
              },
            ],
          },
          {
            title: "An assistant that leads to the answer",
            body: [
              "I designed what the virtual assistant answers, how it answers and the path to each answer. It asks for the segment and what the person needs, then leads straight to the tender. If that doesn't solve it, it hands over to a person.",
            ],
            why: "Suppliers arrive with a specific question and a deadline running. A few questions in the right order help more than a long conversation.",
            figures: [
              {
                screen: "assistente",
                alt: "Assistant flow in four steps: segment, need, type of access and answer.",
                caption: "The path to the answer",
              },
              {
                screen: "atendimento",
                alt: "Support page with the virtual assistant's character.",
                caption: "The support page",
              },
            ],
          },
        ],
      },
      results: {
        title: "What was delivered",
        items: [
          {
            date: "Review",
            text: "16 screens reviewed, with more than 40 comments.",
          },
          {
            date: "Architecture",
            text: "Content regrouped and navigation redone across the portal.",
          },
          {
            date: "Interface",
            text: "Public portal, four tender types, tutorials, support, registration and supplier area, on desktop and mobile.",
          },
          {
            date: "Testing",
            text: "Clickable prototypes on Maze, with 8 to 12 people and the adjustments applied.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Measure how many new suppliers take part per tender, how many stop midway through registration and how many are left out because of deadlines or documents.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "The request is where the conversation starts",
            body: "They asked for a new look. The questions I asked in order to design it showed that organization was missing.",
          },
        ],
      },
    },
    es: {
      product: "Portal de Licitações",
      status: "Entregado en diseño",
      title: "Un portal que el proveedor entiende",
      summary:
        "Una gran compañía brasileña quería renovar el portal donde los proveedores compiten por sus licitaciones. El pedido era visual. El análisis mostró que el contenido estaba agrupado de forma distinta a como las personas lo buscaban, y se reorganizó todo el portal.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "2023",
        },
        {
          label: "Plataforma",
          value: "Web y móvil",
        },
        {
          label: "Sector",
          value: "Sector público",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Inicio del área del proveedor, con licitaciones, documentos, inspecciones, contratos y pagos en la misma pantalla.",
          caption: "El área del proveedor",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Participar en una licitación ya es difícil. Son plazos cortos, lenguaje jurídico y muchos documentos.",
          "Vengo del derecho, con experiencia en derecho tributario, y ya conocía el proceso de licitación. Eso me ayudó a entender los dolores de los proveedores y a mirar el recorrido desde su lado.",
          "Fue mi primer proyecto como UX designer después de la transición de carrera. Lo llevé con el apoyo ocasional de otro diseñador, desde la investigación hasta los prototipos y la conversación directa con el cliente.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Llegar con los ojos vendados",
            body: "Analizamos 16 pantallas de la propuesta inicial con la prueba del maletero, de Steve Krug: dónde estoy, cómo llegué, qué puedo hacer y adónde puedo ir. Salieron más de 40 comentarios.",
          },
          {
            title: "Llevar las dudas a la mesa",
            body: "Discutimos las pantallas con los equipos técnico, de licitaciones y de proveedores del cliente. De ahí salió un pedido central: el proveedor necesitaba seguir el avance.",
          },
          {
            title: "Probar con usuarios reales",
            body: "Los prototipos navegables fueron a Maze, con 8 a 12 personas. La nueva estructura se confirmó, y los ajustes fueron sobre todo de navegación.",
          },
        ],
        figures: [
          {
            screen: "mesa",
            alt: "Pantalla de la propuesta inicial rodeada de comentarios del análisis, con flechas hacia cada parte.",
            caption:
              "La propuesta inicial, con las preguntas de nuestro análisis",
          },
          {
            screen: "perfis",
            alt: "Tablero con lo que el proveedor y el revendedor aún no calificados necesitan hacer en el portal.",
            caption: "Lo que cada perfil necesita hacer antes de calificarse",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "El contenido agrupado como las personas buscan",
            body: [
              "Lo que está en curso va primero. Cada licitación se abre en la propia lista, con la etapa, los plazos y el resumen del pliego, y desde ahí el proveedor entra, descarga o marca su interés.",
              "Licitaciones, calificación técnica, manuales, preguntas y atención tienen su propio lugar en el menú.",
            ],
            why: "La información ya existía, pero no estaba agrupada como el proveedor la buscaba.",
            layout: "duo",
            figures: [
              {
                screen: "antes",
                alt: "Propuesta inicial del portal, con totales, acceso al pregón y lista general de licitaciones.",
                caption: "Antes: la propuesta inicial",
              },
              {
                screen: "depois",
                alt: "Nuevo portal, con totales arriba y las licitaciones en curso abiertas en la lista.",
                caption: "Después: lo que está en curso va primero",
              },
            ],
          },
          {
            title: "Cuatro formas de competir, un solo patrón",
            body: [
              "Pregón, licitación, subasta y cotización electrónica siguen la misma base: número, modalidad y etapa arriba, pestañas justo debajo y las acciones siempre en el mismo lugar. Solo cambia lo propio de cada una.",
            ],
            why: "Quien aprende a participar en una ya sabe orientarse en las demás.",
            figures: [
              {
                screen: "disputas",
                alt: "Parte superior de las páginas de pregón, licitación, subasta y cotización electrónica, con la misma estructura.",
                caption: "La misma estructura en las cuatro modalidades",
              },
            ],
          },
          {
            title: "El mismo documento sirve otra vez",
            body: [
              "Lo que el proveedor envía queda guardado en su área, con el estado de la revisión, y vale para las próximas licitaciones.",
            ],
            why: "Los proveedores, y quienes querían serlo, se quejaban de reunir y enviar todo otra vez, aunque lo hubieran hecho una semana antes en otro proceso.",
            figures: [
              {
                screen: "documentos",
                alt: "Lista de documentos con los estados aprobado, en análisis y rechazado.",
                caption: "Cada documento con su estado",
              },
            ],
          },
          {
            title: "Una licitación que puede seguir",
            body: [
              "El proveedor guarda las licitaciones que le interesan, ve en qué etapa está cada una y recibe sugerencias según su historial.",
              "Los avisos muestran cuándo hay que actualizar el registro o cuándo la calificación está por vencer. En el móvil, todo sigue a mano.",
            ],
            why: "Encontrar la licitación es solo el comienzo. Lo que deja a alguien fuera es perder un plazo o un documento.",
            figures: [
              {
                screen: "interesse",
                alt: "En el móvil, licitaciones de interés y un aviso para actualizar el registro.",
                caption: "Las licitaciones guardadas",
              },
              {
                screen: "andamento",
                alt: "En el móvil, página de un pregón con la línea de etapas.",
                caption: "La etapa de cada proceso",
              },
            ],
          },
          {
            title: "Un registro que muestra cuánto falta",
            body: [
              "Datos de la empresa, segmento, banco, acreditación y revisión se volvieron etapas, con el progreso a la vista.",
            ],
            why: "En la prueba, las personas aún confundían registro con acreditación y no entendían por qué necesitaban ambos.",
            figures: [
              {
                screen: "cadastro",
                alt: "Registro por etapas, con los datos de la empresa y del representante.",
                caption: "El registro por etapas",
              },
            ],
          },
          {
            title: "Tutoriales que hablan el mismo idioma",
            body: [
              "Reorganicé y estandaricé las páginas de tutoriales, manuales, normas y legislación. Todas siguen el mismo formato, y un paso a paso explica el proceso desde la propuesta hasta el cierre.",
            ],
            why: "Cada etapa depende de reglas que el proveedor nuevo no conoce. Un solo formato ayuda a encontrar la respuesta sin reaprender la página.",
            layout: "duo",
            figures: [
              {
                screen: "manuais",
                alt: "Página de manuales y reglamentos, con búsqueda, filtros y tarjetas por tema.",
                caption: "Manuales y reglamentos en un solo lugar",
              },
              {
                screen: "passo",
                alt: "Paso a paso de una licitación, con la etapa de habilitación abierta.",
                caption: "El proceso, paso a paso",
              },
            ],
          },
          {
            title: "Una asistente que lleva a la respuesta",
            body: [
              "Diseñé qué responde la asistente virtual, cómo responde y el camino hasta cada respuesta. Pregunta el segmento y qué necesita la persona, y lleva directo a la licitación. Si no lo resuelve, pasa a una persona.",
            ],
            why: "El proveedor llega con una duda específica y un plazo corriendo. Pocas preguntas, en el orden correcto, ayudan más que una conversación larga.",
            figures: [
              {
                screen: "assistente",
                alt: "Flujo de la asistente en cuatro pasos: segmento, necesidad, tipo de acceso y respuesta.",
                caption: "El camino hasta la respuesta",
              },
              {
                screen: "atendimento",
                alt: "Página de atención con el personaje de la asistente virtual.",
                caption: "La página de atención",
              },
            ],
          },
        ],
      },
      results: {
        title: "Lo que se entregó",
        items: [
          {
            date: "Análisis",
            text: "16 pantallas revisadas, con más de 40 comentarios.",
          },
          {
            date: "Arquitectura",
            text: "Contenido reagrupado y navegación rehecha en todo el portal.",
          },
          {
            date: "Interfaz",
            text: "Portal público, cuatro modalidades, tutoriales, atención, registro y área del proveedor, en computadora y móvil.",
          },
          {
            date: "Prueba",
            text: "Prototipos navegables en Maze, con 8 a 12 personas y los ajustes aplicados.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Medir cuántos proveedores nuevos participan por licitación, cuántos se detienen a mitad del registro y cuántos quedan fuera por plazo o documento.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "El pedido es el comienzo de la conversación",
            body: "Pidieron una cara nueva. Las preguntas que hice para diseñar mostraron que faltaba organización.",
          },
        ],
      },
    },
  },
};

export default story;
