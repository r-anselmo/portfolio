import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "pier-x",
  cover: "horas.webp",
  screens: {
    "fluxo-da-planilha": {
      file: "fluxo-da-planilha.webp",
      width: 2379,
      height: 1339,
      frame: "plain",
      mobile: { file: "fluxo-da-planilha-m.webp", width: 585, height: 936 },
    },
    "mapa-de-acessos": {
      file: "mapa-de-acessos.webp",
      width: 1183,
      height: 994,
      frame: "plain",
    },
    horas: {
      file: "horas.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
    individual: {
      file: "individual.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
    planilha: {
      file: "planilha.webp",
      width: 2400,
      height: 1693,
      frame: "desktop",
    },
    formulario: {
      file: "formulario.webp",
      width: 1584,
      height: 1652,
      frame: "card",
    },
    acessos: {
      file: "acessos.webp",
      width: 2400,
      height: 1761,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Pier X",
      status: "No ar",
      title: "Toda a gestão da inovação em uma só plataforma",
      summary:
        "O Pier X é a plataforma em que empresas gerenciam seus programas de inovação para a Lei do Bem, incentivo fiscal à pesquisa e ao desenvolvimento. Era completo, mas difícil de usar. O trabalho foi facilitar o registro de horas, o formulário anual e o controle de acessos.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "Nov 2023 – mar 2025",
        },
        {
          label: "Plataforma",
          value: "Web",
        },
        {
          label: "Setor",
          value: "Gestão da inovação",
        },
      ],
      hero: [
        {
          screen: "horas",
          alt: "Painel de gestão de horas com total do mês, comparativo por projeto e horas por colaborador.",
          caption: "Gestão de horas, com dados fictícios",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Usar a Lei do Bem pede controle de muita coisa: horas da equipe, projetos, notas fiscais, quadro de pesquisadores, acessos e um formulário por ano-base. O Pier X reunia tudo isso, e com tudo isso vinha a complexidade.",
          "O cliente nos procurou com uma dor clara: estava difícil de usar. Muita gente com acesso não entrava na plataforma e mandava tudo para os consultores da Pieracciani, a empresa-mãe, que preenchiam no lugar dela.",
          "Os consultores também resistiam. A cultura do Excel era forte, e eles achavam que a plataforma demorava mais do que ajudava.",
          "No design, éramos eu e outra UX/UI designer. Testamos as mudanças ao longo do projeto, com protótipos no Figma e testes no Maze.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Achar onde a planilha travava",
            body: "Já dava para enviar as horas por planilha. O problema aparecia quando o arquivo não seguia os campos fixos do sistema.",
          },
          {
            title: "Desenhar o caminho do arquivo",
            body: "Da leitura à importação, definimos o que o sistema confere sozinho: linhas vazias, informações duplicadas, dados em conflito e limite de horas.",
          },
          {
            title: "Mapear os acessos",
            body: "Listamos as áreas da plataforma e separamos quem só visualiza de quem também edita.",
          },
        ],
        figures: [
          {
            screen: "fluxo-da-planilha",
            alt: "Parte do quadro: fluxo do envio da planilha, com o que o sistema lê, mapeia e confere em cada etapa.",
            caption:
              "O caminho da planilha, com o que o sistema confere sozinho",
          },
          {
            screen: "mapa-de-acessos",
            alt: "Parte do mapa de acessos: cada área da plataforma se divide em visualizar e editar.",
            caption: "O mapa de acessos: quem só visualiza e quem também edita",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Horas registradas por quem trabalhou",
            body: [
              "Começamos pela gestão de horas. O próprio colaborador passou a registrar as dele em um clique, em uma tela que mostra só o que é seu: o histórico, os projetos e quanto falta no mês.",
            ],
            why: "As horas sustentam o benefício fiscal. Quando outra pessoa preenche no seu lugar, o dado chega tarde e com erro.",
            figures: [
              {
                screen: "individual",
                alt: "Histórico de apontamentos de uma colaboradora, com status de cada registro e aviso de horas apontadas com sucesso.",
                caption: "A visão do colaborador, com dados fictícios",
              },
            ],
          },
          {
            title: "O Excel entra na plataforma",
            body: [
              "Quem responde pela equipe pode enviar a própria planilha. O sistema lê o arquivo, destaca linhas duplicadas, vazias ou em conflito com horas já registradas e deixa corrigir ali mesmo. Também dá para repetir o mês anterior.",
            ],
            why: "Pedir que todos largassem o Excel seria brigar com o hábito. Era melhor começar por ele.",
            figures: [
              {
                screen: "planilha",
                alt: "Apontamento coletivo preenchido a partir de um arquivo csv, com duas linhas da mesma pessoa destacadas para revisão.",
                caption: "Planilha importada, com linhas a revisar em destaque",
              },
            ],
          },
          {
            title: "Um formulário que aparece aos poucos",
            body: [
              "Depois veio o formulário da Lei do Bem. Os campos aparecem quando o projeto chega à fase de respondê-los ou revisitá-los, e não todos de uma vez.",
              "Revisamos também os textos. A lei é difícil, e muitos termos confundem. Os vídeos que a equipe já tinha, explicando cada ponto, foram para dentro da plataforma, ao lado do campo que explicam.",
            ],
            why: "Quem trava em um termo para de preencher e devolve o trabalho para o consultor.",
            figures: [
              {
                screen: "formulario",
                alt: "Perguntas do formulário com ícones de ajuda e vídeo.",
                caption: "Ajuda em cada pergunta e vídeo em várias delas",
              },
            ],
          },
          {
            title: "Cada pessoa vê o que precisa",
            body: [
              "Redesenhamos cargos e acessos. Cada perfil define o que a pessoa pode ver, criar, editar e exportar, e clientes com várias unidades de negócio separam o acesso por empresa.",
            ],
            why: "A plataforma guarda salários, notas fiscais e projetos ainda em sigilo. Segurança também é mostrar menos.",
            figures: [
              {
                screen: "acessos",
                alt: "Controle de acessos com permissões de ver, criar, editar e exportar por área da plataforma.",
                caption: "Permissões por perfil",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "No ar",
            text: "Nova interface, funcionalidades novas e formulário por fases.",
          },
          {
            date: "Horas",
            text: "Registro individual, coletivo, por planilha e pelo histórico.",
          },
          {
            date: "Formulário",
            text: "Campos por fase, textos revisados e vídeos no contexto.",
          },
          {
            date: "Acessos",
            text: "Perfis e permissões para clientes com várias empresas.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "O formulário já foi desenhado para receber um assistente de IA que ajude a preencher os campos. Junto com ele, vale acompanhar quantos registros o próprio cliente faz e quantos ainda chegam pelo consultor.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "O concorrente era o Excel",
            body: "A plataforma disputava espaço com uma planilha que todo mundo já dominava. Quando ela passou a aceitar essa planilha, mudar de ferramenta deixou de significar começar do zero.",
          },
          {
            title: "Explicar também é desenhar",
            body: "Na Lei do Bem, a dúvida quase nunca é onde clicar. É o que o campo está pedindo. A resposta precisa estar ali, ao lado dele, na língua de quem preenche.",
          },
        ],
      },
    },
    en: {
      product: "Pier X",
      status: "Live",
      title: "All innovation management on a single platform",
      summary:
        "Pier X is the platform where companies manage their innovation programs for Lei do Bem, Brazil's R&D tax incentive. It was complete but hard to use. The work was to simplify time tracking, the yearly form and access control.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "Nov 2023 – Mar 2025",
        },
        {
          label: "Platform",
          value: "Web",
        },
        {
          label: "Industry",
          value: "Innovation management",
        },
      ],
      hero: [
        {
          screen: "horas",
          alt: "Time tracking dashboard with monthly total, comparison by project and hours per employee.",
          caption: "Time tracking, with fictional data",
        },
      ],
      context: {
        title: "The context",
        body: [
          "Using Lei do Bem means keeping track of a lot: team hours, projects, invoices, the researcher roster, access and a form for each base year. Pier X brought it all together, and with it came the complexity.",
          "The client came to us with a clear pain: it was hard to use. Many people with access never logged in and sent everything to the consultants at Pieracciani, the parent company, who filled it in for them.",
          "The consultants resisted too. The Excel culture was strong, and they felt the platform took more time than it saved.",
          "On design, it was me and another UX/UI designer. We tested the changes throughout the project, with Figma prototypes and Maze tests.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Finding where the spreadsheet got stuck",
            body: "Hours could already be sent by spreadsheet. The problem came when the file did not follow the system’s fixed fields.",
          },
          {
            title: "Designing the file’s path",
            body: "From reading to import, we defined what the system checks on its own: empty rows, duplicate information, conflicting data and hour limits.",
          },
          {
            title: "Mapping access",
            body: "We listed the areas of the platform and separated who can only view from who can also edit.",
          },
        ],
        figures: [
          {
            screen: "fluxo-da-planilha",
            alt: "Part of the board: spreadsheet upload flow, with what the system reads, maps and checks at each step.",
            caption:
              "The spreadsheet’s path, with what the system checks on its own",
          },
          {
            screen: "mapa-de-acessos",
            alt: "Part of the access map: each area of the platform splits into view and edit.",
            caption: "The access map: who can only view and who can also edit",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Hours recorded by those who worked them",
            body: [
              "We started with time tracking. Employees could now record their own hours in one click, on a screen that shows only what is theirs: history, projects and how much is left in the month.",
            ],
            why: "Hours support the tax benefit. When someone else fills them in for you, the data arrives late and with mistakes.",
            figures: [
              {
                screen: "individual",
                alt: "An employee's time history, with the status of each entry and a success message.",
                caption: "The employee view, with fictional data",
              },
            ],
          },
          {
            title: "Excel comes into the platform",
            body: [
              "Team leads can upload their own spreadsheet. The system reads the file, highlights rows that are duplicated, empty or in conflict with recorded hours and lets people fix them right there. They can also repeat the previous month.",
            ],
            why: "Asking everyone to drop Excel would mean fighting the habit. It was better to start from it.",
            figures: [
              {
                screen: "planilha",
                alt: "Collective time entry filled from a csv file, with two rows for the same person highlighted for review.",
                caption:
                  "Imported spreadsheet, with rows to review highlighted",
              },
            ],
          },
          {
            title: "A form that unfolds step by step",
            body: [
              "Then came the Lei do Bem form. Fields appear when the project reaches the stage to answer or revisit them, not all at once.",
              "We also revised the copy. The law is hard, and many terms are confusing. The videos the team already had, explaining each point, moved into the platform, next to the field they explain.",
            ],
            why: "People who get stuck on a term stop filling in the form and hand the work back to the consultant.",
            figures: [
              {
                screen: "formulario",
                alt: "Form questions with help and video icons.",
                caption: "Help on each question and video on several of them",
              },
            ],
          },
          {
            title: "Everyone sees what they need",
            body: [
              "We redesigned roles and access. Each profile defines what a person can view, create, edit and export, and clients with several business units separate access by company.",
            ],
            why: "The platform holds salaries, invoices and projects still under wraps. Security also means showing less.",
            figures: [
              {
                screen: "acessos",
                alt: "Access control with view, create, edit and export permissions for each area of the platform.",
                caption: "Permissions by profile",
              },
            ],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Live",
            text: "New interface, new features and a form that unfolds by stage.",
          },
          {
            date: "Hours",
            text: "Individual, collective, spreadsheet and history-based entry.",
          },
          {
            date: "Form",
            text: "Fields by stage, revised copy and videos in context.",
          },
          {
            date: "Access",
            text: "Profiles and permissions for clients with several companies.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "The form was already designed to receive an AI assistant that helps fill in the fields. Alongside it, the measure to follow is how many entries clients make themselves and how many still come through the consultant.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "The competitor was Excel",
            body: "The platform was competing with a spreadsheet everyone had already mastered. Once it accepted that spreadsheet, switching tools no longer meant starting from scratch.",
          },
          {
            title: "Explaining is design too",
            body: "With Lei do Bem, the question is rarely where to click. It's what the field is asking for. The answer has to be right there, next to it, in the words of the person filling it in.",
          },
        ],
      },
    },
    es: {
      product: "Pier X",
      status: "En producción",
      title: "Toda la gestión de la innovación en una sola plataforma",
      summary:
        "Pier X es la plataforma donde las empresas gestionan sus programas de innovación para la Lei do Bem, el incentivo fiscal brasileño a la I+D. Era completa, pero difícil de usar. El trabajo fue facilitar el registro de horas, el formulario anual y el control de accesos.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "Nov 2023 – mar 2025",
        },
        {
          label: "Plataforma",
          value: "Web",
        },
        {
          label: "Sector",
          value: "Gestión de la innovación",
        },
      ],
      hero: [
        {
          screen: "horas",
          alt: "Panel de gestión de horas con total del mes, comparativo por proyecto y horas por colaborador.",
          caption: "Gestión de horas, con datos ficticios",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Usar la Lei do Bem exige controlar muchas cosas: horas del equipo, proyectos, facturas, plantel de investigadores, accesos y un formulario por año base. Pier X reunía todo eso, y con todo eso venía la complejidad.",
          "El cliente nos buscó con un dolor claro: era difícil de usar. Mucha gente con acceso no entraba a la plataforma y enviaba todo a los consultores de Pieracciani, la empresa matriz, que lo completaban en su lugar.",
          "Los consultores también se resistían. La cultura del Excel era fuerte, y sentían que la plataforma demoraba más de lo que ayudaba.",
          "En diseño, éramos yo y otra diseñadora UX/UI. Probamos los cambios a lo largo del proyecto, con prototipos en Figma y pruebas en Maze.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Encontrar dónde se trababa la planilla",
            body: "Ya se podían enviar las horas por planilla. El problema aparecía cuando el archivo no seguía los campos fijos del sistema.",
          },
          {
            title: "Diseñar el camino del archivo",
            body: "De la lectura a la importación, definimos lo que el sistema revisa solo: filas vacías, información duplicada, datos en conflicto y límite de horas.",
          },
          {
            title: "Mapear los accesos",
            body: "Listamos las áreas de la plataforma y separamos a quien solo visualiza de quien también edita.",
          },
        ],
        figures: [
          {
            screen: "fluxo-da-planilha",
            alt: "Parte del tablero: flujo del envío de la planilla, con lo que el sistema lee, mapea y revisa en cada etapa.",
            caption:
              "El camino de la planilla, con lo que el sistema revisa solo",
          },
          {
            screen: "mapa-de-acessos",
            alt: "Parte del mapa de accesos: cada área de la plataforma se divide en visualizar y editar.",
            caption:
              "El mapa de accesos: quién solo visualiza y quién también edita",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Horas registradas por quien las trabajó",
            body: [
              "Empezamos por la gestión de horas. El propio colaborador pasó a registrar las suyas en un clic, en una pantalla que muestra solo lo suyo: el historial, los proyectos y cuánto falta en el mes.",
            ],
            why: "Las horas sostienen el beneficio fiscal. Cuando otra persona las completa en tu lugar, el dato llega tarde y con errores.",
            figures: [
              {
                screen: "individual",
                alt: "Historial de registros de una colaboradora, con el estado de cada uno y aviso de horas registradas con éxito.",
                caption: "La vista del colaborador, con datos ficticios",
              },
            ],
          },
          {
            title: "El Excel entra en la plataforma",
            body: [
              "Quien responde por el equipo puede enviar su propia planilla. El sistema lee el archivo, destaca filas duplicadas, vacías o en conflicto con horas ya registradas y permite corregirlas ahí mismo. También se puede repetir el mes anterior.",
            ],
            why: "Pedir que todos dejaran el Excel sería pelear con el hábito. Era mejor empezar por él.",
            figures: [
              {
                screen: "planilha",
                alt: "Registro colectivo completado a partir de un archivo csv, con dos filas de la misma persona destacadas para revisión.",
                caption: "Planilla importada, con filas a revisar destacadas",
              },
            ],
          },
          {
            title: "Un formulario que aparece de a poco",
            body: [
              "Después vino el formulario de la Lei do Bem. Los campos aparecen cuando el proyecto llega a la fase de responderlos o revisarlos, y no todos de una vez.",
              "También revisamos los textos. La ley es difícil, y muchos términos confunden. Los videos que el equipo ya tenía, explicando cada punto, pasaron a la plataforma, al lado del campo que explican.",
            ],
            why: "Quien se traba en un término deja de completar y le devuelve el trabajo al consultor.",
            figures: [
              {
                screen: "formulario",
                alt: "Preguntas del formulario con íconos de ayuda y video.",
                caption: "Ayuda en cada pregunta y video en varias de ellas",
              },
            ],
          },
          {
            title: "Cada persona ve lo que necesita",
            body: [
              "Rediseñamos cargos y accesos. Cada perfil define qué puede ver, crear, editar y exportar la persona, y los clientes con varias unidades de negocio separan el acceso por empresa.",
            ],
            why: "La plataforma guarda salarios, facturas y proyectos todavía confidenciales. Seguridad también es mostrar menos.",
            figures: [
              {
                screen: "acessos",
                alt: "Control de accesos con permisos de ver, crear, editar y exportar por área de la plataforma.",
                caption: "Permisos por perfil",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "En producción",
            text: "Nueva interfaz, funcionalidades nuevas y formulario por fases.",
          },
          {
            date: "Horas",
            text: "Registro individual, colectivo, por planilla y por historial.",
          },
          {
            date: "Formulario",
            text: "Campos por fase, textos revisados y videos en contexto.",
          },
          {
            date: "Accesos",
            text: "Perfiles y permisos para clientes con varias empresas.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "El formulario ya fue diseñado para recibir un asistente de IA que ayude a completar los campos. Junto con él, conviene seguir cuántos registros hace el propio cliente y cuántos todavía llegan por el consultor.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "El competidor era el Excel",
            body: "La plataforma competía con una planilla que todos ya dominaban. Cuando empezó a aceptar esa planilla, cambiar de herramienta dejó de significar empezar de cero.",
          },
          {
            title: "Explicar también es diseñar",
            body: "En la Lei do Bem, la duda casi nunca es dónde hacer clic. Es qué está pidiendo el campo. La respuesta tiene que estar ahí, al lado, en el idioma de quien completa.",
          },
        ],
      },
    },
  },
};

export default story;
