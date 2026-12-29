import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "radar-da-inovacao",
  cover: "editais.webp",
  screens: {
    "mapa-de-calor": {
      file: "mapa-de-calor.webp",
      width: 3600,
      height: 1300,
      frame: "plain",
      mobile: { file: "mapa-de-calor-m.webp", width: 1080, height: 1260 },
    },
    "nota-de-compatibilidade": {
      file: "nota-de-compatibilidade.webp",
      width: 2110,
      height: 440,
      frame: "plain",
      mobile: {
        file: "nota-de-compatibilidade-m.webp",
        width: 600,
        height: 310,
      },
    },
    editais: {
      file: "editais.webp",
      width: 2400,
      height: 1800,
      frame: "desktop",
      mobile: {
        file: "editais-m.webp",
        width: 1200,
        height: 1444,
      },
    },
    projeto: {
      file: "projeto.webp",
      width: 2400,
      height: 1873,
      frame: "desktop",
    },
    edital: {
      file: "edital.webp",
      width: 2400,
      height: 1947,
      frame: "desktop",
    },
    avisos: {
      file: "avisos.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
    hub: {
      file: "hub.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Radar da Inovação",
      status: "No ar",
      title: "O edital certo encontra a empresa",
      summary:
        "O Radar da Inovação reúne editais de fomento e mostra a cada empresa os que combinam com ela. Nasceu em paralelo ao Pier X, como outro produto do mesmo Hub da Inovação.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "2024",
        },
        {
          label: "Plataforma",
          value: "Web",
        },
        {
          label: "Setor",
          value: "Fomento à inovação",
        },
      ],
      hero: [
        {
          screen: "editais",
          alt: "Busca de editais com filtros por data, empresa, instrumento, órgão, tema e localidade.",
          caption: "Busca de editais",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Por trás de cada edital havia muito trabalho manual. A equipe pesquisava em vários sites, cadastrava em uma planilha, resumia em um PowerPoint e avisava por e-mail.",
          "Quem assinava o Radar também se perdia. A lista trazia editais que não combinavam com a empresa, os filtros confundiam e, para saber mais, era preciso ler o edital inteiro no site oficial.",
          "No design, éramos a mesma dupla do Pier X: eu e outra UX/UI designer.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Seguir a jornada",
            body: "Mapeamos o caminho de quem assina, da primeira busca ao pedido de ajuda no WhatsApp, e o que a pessoa sentia em cada passo.",
          },
          {
            title: "Entender o edital",
            body: "Estudamos como Finep, CNPq, Fapesp e outros órgãos publicam os editais, para achar os dados que todos têm em comum.",
          },
          {
            title: "Testar várias vezes",
            body: "Fizemos muitos testes, com protótipos no Figma e o Maze. Em um deles, 13 das 14 pessoas clicaram fora do lugar na primeira tela do cadastro de projeto.",
          },
        ],
        figures: [
          {
            screen: "mapa-de-calor",
            alt: "Três telas do cadastro de projeto com o mapa de calor dos cliques e as anotações do teste.",
            caption: "Onde as pessoas clicaram no teste do Maze, tela a tela",
          },
          {
            screen: "nota-de-compatibilidade",
            alt: "Diagrama com os pontos de cada critério: tema, tipo de empresa e endereço.",
            caption: "Como a nota de compatibilidade é calculada",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Uma nota para cada combinação",
            body: [
              "A empresa conta quem é e o que quer desenvolver, e cada edital ganha uma porcentagem de compatibilidade. O tema vale 50 pontos, o tipo de empresa 30 e a localização 20.",
            ],
            why: "Uma lista com tudo deixa a triagem para o cliente, e é por ela que ele paga.",
            figures: [],
          },
          {
            title: "Pedir só o necessário",
            body: [
              "Entre as versões do cadastro, ficamos com a menor. O começo pede só o que faz a combinação funcionar, e o resto aparece conforme fica necessário.",
            ],
            why: "Um formulário longo logo na entrada faz a pessoa desistir antes de ver o primeiro edital.",
            figures: [
              {
                screen: "projeto",
                alt: "Cadastro de projeto com título, objetivo e temas relacionados.",
                caption: "Os dados do projeto que alimentam a combinação",
              },
            ],
          },
          {
            title: "Decidir em uma página se vale a pena",
            body: [
              "Cada edital abre com o que decide a participação: valor, prazo, localidade e público. Dali dá para guardar na lista ou falar com um consultor.",
            ],
            why: "Ler um edital inteiro para descobrir que não serve custa horas.",
            figures: [
              {
                screen: "edital",
                alt: "Página de um edital da Finep com recursos, datas, objetivo, temas e público-alvo.",
                caption: "O resumo do edital",
              },
            ],
          },
          {
            title: "O radar avisa",
            body: [
              "A pessoa escolhe o ritmo: um aviso a cada edital novo, um resumo semanal ou só o que combina com o interesse dela.",
            ],
            why: "O e-mail antigo avisava de tudo. Quem recebe o que não serve para de abrir.",
            figures: [
              {
                screen: "avisos",
                alt: "Preferências de notificação: instantâneas, semanais ou apenas do interesse.",
                caption: "Preferências de aviso",
              },
            ],
          },
          {
            title: "Um Hub, cada produto no seu lugar",
            body: [
              "O Hub da Inovação abre com os produtos separados: Lei do Bem de um lado, Radar do outro. Os avisos dos dois ficam juntos.",
            ],
            why: "Quem só tinha o Radar via um menu cheio de opções que não podia usar.",
            figures: [
              {
                screen: "hub",
                alt: "Página inicial do Hub com os cartões Lei do Bem e Radar da Inovação e uma coluna de avisos.",
                caption: "A entrada do Hub",
              },
            ],
          },
        ],
      },
      results: {
        title: "O que foi entregue",
        items: [
          {
            date: "No ar",
            text: "Radar em uso, com a nota de compatibilidade funcionando.",
          },
          {
            date: "Radar",
            text: "Busca, página do edital, lista, avisos e painel.",
          },
          {
            date: "Combinação",
            text: "Regra de compatibilidade e cadastro curto de projeto.",
          },
          {
            date: "Hub",
            text: "Entrada única para os produtos de inovação.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Acompanhar quanto tempo passa entre a publicação do edital e a primeira visita da empresa, e quantos editais guardados viram conversa com um consultor. É isso que mostra se a nota de compatibilidade acerta.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Mostrar menos vale mais",
            body: "O Radar antigo mostrava todos os editais e deixava a triagem com o cliente. O valor está no contrário: abrir e ver só os poucos que merecem o seu tempo.",
          },
        ],
      },
    },
    en: {
      product: "Innovation Radar",
      status: "Live",
      title: "The right funding call finds the company",
      summary:
        "Innovation Radar gathers public funding calls and shows each company the ones that fit. It was born alongside Pier X, as another product in the same Innovation Hub.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "2024",
        },
        {
          label: "Platform",
          value: "Web",
        },
        {
          label: "Industry",
          value: "Innovation funding",
        },
      ],
      hero: [
        {
          screen: "editais",
          alt: "Search for funding calls with filters by date, company, instrument, agency, topic and location.",
          caption: "Funding call search",
        },
      ],
      context: {
        title: "The context",
        body: [
          "Behind every funding call there was a lot of manual work. The team searched several websites, logged calls in a spreadsheet, summarized them in a PowerPoint and sent out an email.",
          "Radar subscribers got lost too. The list showed calls that didn't fit the company, the filters were confusing and, to learn more, people had to read the entire call on the official website.",
          "On design, it was the same pair as on Pier X: me and another UX/UI designer.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Following the journey",
            body: "We mapped the subscriber's path, from the first search to asking for help on WhatsApp, and how people felt at each step.",
          },
          {
            title: "Understanding the calls",
            body: "We studied how Finep, CNPq, Fapesp and other Brazilian agencies publish their calls, to find the data they all share.",
          },
          {
            title: "Testing again and again",
            body: "We ran many tests, with Figma prototypes and Maze. In one of them, 13 of 14 people clicked in the wrong place on the first screen of the project form.",
          },
        ],
        figures: [
          {
            screen: "mapa-de-calor",
            alt: "Three screens of the project sign-up with the click heat map and the test notes.",
            caption: "Where people clicked in the Maze test, screen by screen",
          },
          {
            screen: "nota-de-compatibilidade",
            alt: "Diagram with the points for each criterion: topic, company type and address.",
            caption: "How the match score is calculated",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "A score for every match",
            body: [
              "Companies say who they are and what they want to develop, and each call gets a compatibility percentage. Topic is worth 50 points, company type 30 and location 20.",
            ],
            why: "A list of everything leaves the screening to clients, and screening is what they pay for.",
            figures: [],
          },
          {
            title: "Ask only for what's needed",
            body: [
              "Among the versions of the form, we kept the shortest one. It starts with only what the match needs to work, and the rest appears as it becomes necessary.",
            ],
            why: "A long form right at the door makes people give up before seeing their first call.",
            figures: [
              {
                screen: "projeto",
                alt: "Project form with title, goal and related topics.",
                caption: "The project details that feed the match",
              },
            ],
          },
          {
            title: "Decide on one page if it's worth it",
            body: [
              "Each call opens with what decides participation: amount, deadline, location and audience. From there, people can save it or talk to a consultant.",
            ],
            why: "Reading an entire call to find out it doesn't fit costs hours.",
            figures: [
              {
                screen: "edital",
                alt: "Page of a Finep call with funds, dates, goal, topics and target audience.",
                caption: "The call summary",
              },
            ],
          },
          {
            title: "The radar tells you",
            body: [
              "People choose the pace: an alert for every new call, a weekly summary or only what matches their interests.",
            ],
            why: "The old email announced everything. People who get what doesn't fit stop opening it.",
            figures: [
              {
                screen: "avisos",
                alt: "Notification preferences: instant, weekly or only matching interests.",
                caption: "Alert preferences",
              },
            ],
          },
          {
            title: "One Hub, each product in its place",
            body: [
              "The Innovation Hub opens with the products apart: Lei do Bem on one side, Radar on the other. Alerts from both stay together.",
            ],
            why: "People who only had Radar saw a menu full of options they couldn't use.",
            figures: [
              {
                screen: "hub",
                alt: "Hub home page with Lei do Bem and Innovation Radar cards and a column of alerts.",
                caption: "The Hub entry page",
              },
            ],
          },
        ],
      },
      results: {
        title: "What was delivered",
        items: [
          {
            date: "Live",
            text: "Radar in use, with the compatibility score working.",
          },
          {
            date: "Radar",
            text: "Search, call page, saved list, alerts and dashboard.",
          },
          {
            date: "Matching",
            text: "Compatibility rule and a short project form.",
          },
          {
            date: "Hub",
            text: "One entry point for the innovation products.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Track how long it takes from a call being published to the company's first visit, and how many saved calls become a conversation with a consultant. That is what shows whether the compatibility score gets it right.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Showing less is worth more",
            body: "The old Radar showed every call and left the screening to clients. The value lies in the opposite: opening it and seeing only the few that deserve their time.",
          },
        ],
      },
    },
    es: {
      product: "Radar de la Innovación",
      status: "En producción",
      title: "La convocatoria correcta encuentra a la empresa",
      summary:
        "El Radar de la Innovación reúne convocatorias de financiación y le muestra a cada empresa las que encajan con ella. Nació en paralelo a Pier X, como otro producto del mismo Hub de la Innovación.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "2024",
        },
        {
          label: "Plataforma",
          value: "Web",
        },
        {
          label: "Sector",
          value: "Financiación de la innovación",
        },
      ],
      hero: [
        {
          screen: "editais",
          alt: "Búsqueda de convocatorias con filtros por fecha, empresa, instrumento, organismo, tema y localidad.",
          caption: "Búsqueda de convocatorias",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Detrás de cada convocatoria había mucho trabajo manual. El equipo buscaba en varios sitios, cargaba todo en una planilla, lo resumía en un PowerPoint y avisaba por email.",
          "Quien pagaba el Radar también se perdía. La lista traía convocatorias que no encajaban con la empresa, los filtros confundían y, para saber más, había que leer la convocatoria entera en el sitio oficial.",
          "En diseño, éramos la misma dupla de Pier X: yo y otra diseñadora UX/UI.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Seguir el recorrido",
            body: "Mapeamos el camino de quien se suscribe, de la primera búsqueda al pedido de ayuda por WhatsApp, y qué sentía en cada paso.",
          },
          {
            title: "Entender las convocatorias",
            body: "Estudiamos cómo Finep, CNPq, Fapesp y otros organismos brasileños publican sus convocatorias, para encontrar los datos que todas comparten.",
          },
          {
            title: "Probar muchas veces",
            body: "Hicimos muchas pruebas, con prototipos en Figma y Maze. En una de ellas, 13 de 14 personas hicieron clic en el lugar equivocado en la primera pantalla del registro de proyecto.",
          },
        ],
        figures: [
          {
            screen: "mapa-de-calor",
            alt: "Tres pantallas del registro de proyecto con el mapa de calor de los clics y las notas de la prueba.",
            caption:
              "Dónde hicieron clic las personas en la prueba de Maze, pantalla a pantalla",
          },
          {
            screen: "nota-de-compatibilidade",
            alt: "Diagrama con los puntos de cada criterio: tema, tipo de empresa y dirección.",
            caption: "Cómo se calcula la nota de compatibilidad",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Un puntaje para cada combinación",
            body: [
              "La empresa cuenta quién es y qué quiere desarrollar, y cada convocatoria recibe un porcentaje de compatibilidad. El tema vale 50 puntos, el tipo de empresa 30 y la ubicación 20.",
            ],
            why: "Una lista con todo le deja el filtrado al cliente, y es justo eso lo que paga.",
            figures: [],
          },
          {
            title: "Pedir solo lo necesario",
            body: [
              "Entre las versiones del registro, nos quedamos con la más corta. El comienzo pide solo lo que hace funcionar la combinación, y el resto aparece a medida que hace falta.",
            ],
            why: "Un formulario largo en la entrada hace que la persona abandone antes de ver la primera convocatoria.",
            figures: [
              {
                screen: "projeto",
                alt: "Registro de proyecto con título, objetivo y temas relacionados.",
                caption: "Los datos del proyecto que alimentan la combinación",
              },
            ],
          },
          {
            title: "Decidir en una página si vale la pena",
            body: [
              "Cada convocatoria abre con lo que decide la participación: monto, plazo, localidad y público. Desde ahí se puede guardar en la lista o hablar con un consultor.",
            ],
            why: "Leer una convocatoria entera para descubrir que no sirve cuesta horas.",
            figures: [
              {
                screen: "edital",
                alt: "Página de una convocatoria de Finep con recursos, fechas, objetivo, temas y público objetivo.",
                caption: "El resumen de la convocatoria",
              },
            ],
          },
          {
            title: "El radar avisa",
            body: [
              "La persona elige el ritmo: un aviso por cada convocatoria nueva, un resumen semanal o solo lo que coincide con su interés.",
            ],
            why: "El email anterior avisaba de todo. Quien recibe lo que no le sirve deja de abrirlo.",
            figures: [
              {
                screen: "avisos",
                alt: "Preferencias de notificación: instantáneas, semanales o solo del interés.",
                caption: "Preferencias de aviso",
              },
            ],
          },
          {
            title: "Un Hub, cada producto en su lugar",
            body: [
              "El Hub de la Innovación abre con los productos separados: Lei do Bem de un lado, Radar del otro. Los avisos de ambos quedan juntos.",
            ],
            why: "Quien solo tenía el Radar veía un menú lleno de opciones que no podía usar.",
            figures: [
              {
                screen: "hub",
                alt: "Página de inicio del Hub con las tarjetas Lei do Bem y Radar de la Innovación y una columna de avisos.",
                caption: "La entrada del Hub",
              },
            ],
          },
        ],
      },
      results: {
        title: "Lo que se entregó",
        items: [
          {
            date: "En producción",
            text: "Radar en uso, con el puntaje de compatibilidad funcionando.",
          },
          {
            date: "Radar",
            text: "Búsqueda, página de la convocatoria, lista, avisos y panel.",
          },
          {
            date: "Combinación",
            text: "Regla de compatibilidad y registro corto de proyecto.",
          },
          {
            date: "Hub",
            text: "Una entrada única para los productos de innovación.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Seguir cuánto tiempo pasa entre la publicación de la convocatoria y la primera visita de la empresa, y cuántas convocatorias guardadas se vuelven conversación con un consultor. Eso muestra si el puntaje de compatibilidad acierta.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Mostrar menos vale más",
            body: "El Radar anterior mostraba todas las convocatorias y le dejaba el filtrado al cliente. El valor está en lo contrario: abrir y ver solo las pocas que merecen su tiempo.",
          },
        ],
      },
    },
  },
};

export default story;
