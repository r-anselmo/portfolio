import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "portal-de-licitacoes",
  cover: "portal.webp",
  screens: {
    perfis: {
      file: "perfis.webp",
      width: 2415,
      height: 665,
      frame: "plain",
      mobile: { file: "perfis-m.webp", width: 840, height: 650 },
    },
    portal: {
      file: "portal.webp",
      width: 2400,
      height: 1420,
      frame: "desktop",
    },
    detalhe: {
      file: "detalhe.webp",
      width: 2400,
      height: 1773,
      frame: "desktop",
    },
    cadastro: {
      file: "cadastro.webp",
      width: 2400,
      height: 2260,
      frame: "desktop",
    },
    licitacoes: {
      file: "licitacoes.webp",
      width: 2400,
      height: 1430,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Portal de Licitações",
      status: "Entregue em design",
      title: "Um portal de licitações fácil de entender",
      summary:
        "Uma grande companhia brasileira queria renovar o portal em que fornecedores disputam as suas licitações. O pedido era visual. A pesquisa mostrou que o problema estava na estrutura, e o projeto virou um trabalho completo de UX.",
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
          screen: "portal",
          alt: "Portal de Licitações e Contratos com totais por situação e a lista das que estão em andamento.",
          caption: "Portal de licitações",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Foi o meu primeiro projeto como UX designer depois da transição de carreira. Na prática, já era trabalho de product designer: pesquisa, protótipos navegáveis e conversa direta com o cliente. Cuidei do projeto com o apoio ocasional de outro designer.",
          "Participar de uma licitação já é difícil. As informações ficavam espalhadas, em linguagem jurídica, e a falta de um documento podia tirar alguém da disputa.",
          "Venho do direito, com atuação em direito tributário, e já conhecia o processo licitatório. Isso me ajudou a entender as dores dos fornecedores e a olhar a jornada deles com mais empatia.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Desconfiar do que veio pronto",
            body: "Recebemos a arquitetura como definida, só para aplicar o visual. Ao desenhar, sobraram dúvidas e caminhos que não fechavam. Ela precisou ser refeita.",
          },
          {
            title: "Ouvir os dois lados",
            body: "Fizemos várias reuniões com o cliente e pesquisa com usuários reais. O difícil não era achar uma licitação. Era achar a tempo e entender como participar.",
          },
          {
            title: "Testar antes de construir",
            body: "Levamos protótipos navegáveis para testes no Maze. A nova arquitetura se confirmou, e os ajustes que fizemos foram principalmente de navegação.",
          },
        ],
        figures: [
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
            title: "O edital resumido no que decide",
            body: [
              "Cada licitação abre na própria lista e mostra a etapa em que está, os prazos e um resumo simples. Dali o fornecedor acessa, baixa o edital ou marca que tem interesse.",
            ],
            why: "O fornecedor precisa saber em pouco tempo se ainda dá para entrar e se vale a pena.",
            figures: [
              {
                screen: "detalhe",
                alt: "Licitação aberta na lista, com etapas, prazos, resumo do edital e botões de ação.",
                caption: "Etapa, prazos e resumo sem sair da lista",
              },
            ],
          },
          {
            title: "Um cadastro que mostra quanto falta",
            body: [
              "Dados da empresa, segmento, banco, credenciamento e revisão viraram etapas, com o progresso à vista. Um passo a passo separado explica o caminho antes de começar.",
            ],
            why: "No teste de usabilidade, as pessoas ainda confundiam cadastro com credenciamento e não entendiam por que precisavam dos dois.",
            figures: [
              {
                screen: "cadastro",
                alt: "Cadastro em etapas, com os dados da empresa e do representante.",
                caption: "O cadastro em etapas",
              },
            ],
          },
          {
            title: "Uma área para acompanhar tudo",
            body: [
              "Depois de entrar, o fornecedor encontra as licitações que marcou, as recomendadas, os documentos, os contratos e a qualificação técnica. Um aviso no topo diz quando algo precisa ser atualizado.",
            ],
            why: "Quem está decidindo participar precisa de dados diferentes de quem já está na disputa.",
            figures: [
              {
                screen: "licitacoes",
                alt: "Área do fornecedor com licitações de interesse e aviso para atualizar o cadastro.",
                caption: "A área do fornecedor",
              },
            ],
          },
        ],
      },
      results: {
        title: "O que foi entregue",
        items: [
          {
            date: "Pesquisa",
            text: "Usuários reais, dores dos fornecedores e o que pesa em cada etapa.",
          },
          {
            date: "Arquitetura",
            text: "Estrutura do portal refeita, com protótipos navegáveis.",
          },
          {
            date: "Interface",
            text: "Portal público, cadastro e área do fornecedor.",
          },
          {
            date: "Teste",
            text: "Testes no Maze, com os ajustes de navegação aplicados.",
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
            body: "Pediram uma cara nova. As perguntas que fiz para desenhar mostraram que faltava estrutura.",
          },
        ],
      },
    },
    en: {
      product: "Portal de Licitações",
      status: "Delivered in design",
      title: "A tenders portal that is easy to understand",
      summary:
        "A large Brazilian company wanted to refresh the portal where suppliers compete for its tenders. The request was visual. Research showed that the problem was in the structure, and the project became a full UX effort.",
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
          screen: "portal",
          alt: "Tenders and Contracts portal with totals by status and the list of ongoing tenders.",
          caption: "Tenders portal",
        },
      ],
      context: {
        title: "The context",
        body: [
          "It was my first project as a UX designer after changing careers. In practice, it was already product design work: research, clickable prototypes and direct conversations with the client. I led the project with occasional support from another designer.",
          "Taking part in a tender is already hard. Information was scattered, in legal language, and one missing document could take someone out of the running.",
          "I come from law, with a background in tax law, and already knew how public tenders work. That helped me understand the suppliers' pain points and look at their journey with more empathy.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Questioning what came ready-made",
            body: "We received the architecture as final, just to apply the visuals. As we designed, questions remained and some paths led nowhere. It had to be redone.",
          },
          {
            title: "Listening to both sides",
            body: "We held many meetings with the client and did research with real users. The hard part wasn't finding a tender. It was finding it in time and understanding how to take part.",
          },
          {
            title: "Testing before building",
            body: "We took clickable prototypes to tests on Maze. The new architecture held up, and the adjustments we made were mostly about navigation.",
          },
        ],
        figures: [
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
            title: "The tender summed up in what matters",
            body: [
              "Each tender opens right in the list and shows its current stage, deadlines and a simple summary. From there, suppliers can open it, download the notice or mark their interest.",
            ],
            why: "Suppliers need to know quickly whether there's still time and whether it's worth it.",
            figures: [
              {
                screen: "detalhe",
                alt: "Tender expanded in the list, with stages, deadlines, summary and action buttons.",
                caption:
                  "Stage, deadlines and summary without leaving the list",
              },
            ],
          },
          {
            title: "A registration that shows what's left",
            body: [
              "Company data, segment, bank details, accreditation and review became steps, with visible progress. A separate walkthrough explains the path before starting.",
            ],
            why: "In the usability test, people still confused registration with accreditation and didn't understand why they needed both.",
            figures: [
              {
                screen: "cadastro",
                alt: "Registration in steps, with company and representative data.",
                caption: "Registration in steps",
              },
            ],
          },
          {
            title: "One area to follow everything",
            body: [
              "After signing in, suppliers find the tenders they marked, recommended ones, documents, contracts and technical qualification. A notice at the top says when something needs updating.",
            ],
            why: "Someone deciding whether to take part needs different data from someone already competing.",
            figures: [
              {
                screen: "licitacoes",
                alt: "Supplier area with tenders of interest and a notice to update registration.",
                caption: "The supplier area",
              },
            ],
          },
        ],
      },
      results: {
        title: "What was delivered",
        items: [
          {
            date: "Research",
            text: "Real users, supplier pain points and what matters at each stage.",
          },
          {
            date: "Architecture",
            text: "Portal structure redone, with clickable prototypes.",
          },
          {
            date: "Interface",
            text: "Public portal, registration and supplier area.",
          },
          {
            date: "Testing",
            text: "Tests on Maze, with the navigation adjustments applied.",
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
            body: "They asked for a new look. The questions I asked in order to design it showed that structure was missing.",
          },
        ],
      },
    },
    es: {
      product: "Portal de Licitações",
      status: "Entregado en diseño",
      title: "Un portal de licitaciones fácil de entender",
      summary:
        "Una gran compañía brasileña quería renovar el portal donde los proveedores compiten por sus licitaciones. El pedido era visual. La investigación mostró que el problema estaba en la estructura, y el proyecto se volvió un trabajo completo de UX.",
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
          screen: "portal",
          alt: "Portal de Licitaciones y Contratos con totales por estado y la lista de las que están en curso.",
          caption: "Portal de licitaciones",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Fue mi primer proyecto como UX designer después de la transición de carrera. En la práctica, ya era trabajo de product designer: investigación, prototipos navegables y conversación directa con el cliente. Llevé el proyecto con el apoyo ocasional de otro diseñador.",
          "Participar en una licitación ya es difícil. La información estaba dispersa, en lenguaje jurídico, y la falta de un documento podía dejar a alguien fuera.",
          "Vengo del derecho, con experiencia en derecho tributario, y ya conocía el proceso de licitación. Eso me ayudó a entender los dolores de los proveedores y a mirar su recorrido con más empatía.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Dudar de lo que vino listo",
            body: "Recibimos la arquitectura como definida, solo para aplicar lo visual. Al diseñar, quedaron dudas y caminos que no cerraban. Hubo que rehacerla.",
          },
          {
            title: "Escuchar a los dos lados",
            body: "Hicimos varias reuniones con el cliente e investigación con usuarios reales. Lo difícil no era encontrar una licitación. Era encontrarla a tiempo y entender cómo participar.",
          },
          {
            title: "Probar antes de construir",
            body: "Llevamos prototipos navegables a pruebas en Maze. La nueva arquitectura se confirmó, y los ajustes que hicimos fueron sobre todo de navegación.",
          },
        ],
        figures: [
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
            title: "El pliego resumido en lo que decide",
            body: [
              "Cada licitación se abre en la propia lista y muestra la etapa en que está, los plazos y un resumen simple. Desde ahí el proveedor accede, descarga el pliego o marca su interés.",
            ],
            why: "El proveedor necesita saber en poco tiempo si todavía puede entrar y si vale la pena.",
            figures: [
              {
                screen: "detalhe",
                alt: "Licitación abierta en la lista, con etapas, plazos, resumen del pliego y botones de acción.",
                caption: "Etapa, plazos y resumen sin salir de la lista",
              },
            ],
          },
          {
            title: "Un registro que muestra cuánto falta",
            body: [
              "Datos de la empresa, segmento, banco, acreditación y revisión se volvieron etapas, con el progreso a la vista. Un paso a paso aparte explica el camino antes de empezar.",
            ],
            why: "En la prueba de usabilidad, las personas aún confundían registro con acreditación y no entendían por qué necesitaban ambos.",
            figures: [
              {
                screen: "cadastro",
                alt: "Registro por etapas, con los datos de la empresa y del representante.",
                caption: "El registro por etapas",
              },
            ],
          },
          {
            title: "Un área para seguir todo",
            body: [
              "Después de entrar, el proveedor encuentra las licitaciones que marcó, las recomendadas, los documentos, los contratos y la calificación técnica. Un aviso arriba dice cuándo hay que actualizar algo.",
            ],
            why: "Quien está decidiendo participar necesita datos distintos de quien ya está compitiendo.",
            figures: [
              {
                screen: "licitacoes",
                alt: "Área del proveedor con licitaciones de interés y aviso para actualizar el registro.",
                caption: "El área del proveedor",
              },
            ],
          },
        ],
      },
      results: {
        title: "Lo que se entregó",
        items: [
          {
            date: "Investigación",
            text: "Usuarios reales, dolores de los proveedores y lo que pesa en cada etapa.",
          },
          {
            date: "Arquitectura",
            text: "Estructura del portal rehecha, con prototipos navegables.",
          },
          {
            date: "Interfaz",
            text: "Portal público, registro y área del proveedor.",
          },
          {
            date: "Prueba",
            text: "Pruebas en Maze, con los ajustes de navegación aplicados.",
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
            body: "Pidieron una cara nueva. Las preguntas que hice para diseñar mostraron que faltaba estructura.",
          },
        ],
      },
    },
  },
};

export default story;
