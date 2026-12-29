import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "sara",
  cover: "inicio.webp",
  screens: {
    prioridades: {
      file: "prioridades.webp",
      width: 1594,
      height: 2074,
      frame: "plain",
    },
    "matriz-prioridades": {
      file: "matriz-prioridades.webp",
      width: 1847,
      height: 2086,
      frame: "plain",
    },
    "bula-video": {
      file: "bula-video.webp",
      width: 1170,
      height: 2532,
    },
    inicio: {
      file: "inicio.webp",
      width: 1170,
      height: 2532,
    },
    lembretes: {
      file: "lembretes.webp",
      width: 1170,
      height: 2532,
    },
    bula: {
      file: "bula.webp",
      width: 1170,
      height: 2532,
    },
    "busca-na-bula": {
      file: "busca-na-bula.webp",
      width: 1170,
      height: 2532,
    },
    formatos: {
      file: "formatos.webp",
      width: 1080,
      height: 2337,
    },
    "site-hoje": {
      file: "site-hoje.webp",
      width: 780,
      height: 1688,
    },
    catalogo: {
      file: "catalogo.webp",
      width: 1170,
      height: 2532,
    },
    lembrete: {
      file: "lembrete.webp",
      width: 1170,
      height: 2532,
    },
    recall: {
      file: "recall.webp",
      width: 1170,
      height: 2532,
    },
  },
  content: {
    pt: {
      product: "Sara",
      status: "Lançado",
      title: "A bula que responde o que você quer saber",
      summary:
        "A Sara nasceu para o dia em que a bula de papel deixasse de existir. Leva a informação do remédio para o celular, em tópicos, vídeo e PDF, e lembra a hora de tomar pelo WhatsApp. A ideia era ser uma Wikipédia dos medicamentos, fácil para qualquer pessoa.",
      facts: [
        {
          label: "Papel",
          value: "Head de design, UX/UI e QA",
        },
        {
          label: "Período",
          value: "Set 2023 – ago 2024",
        },
        {
          label: "Plataforma",
          value: "Web, no celular",
        },
        {
          label: "Setor",
          value: "Saúde",
        },
      ],
      hero: [
        {
          screen: "bula-video",
          alt: "Bula com vídeo explicativo e botão para criar lembrete.",
          caption: "Bula em vídeo",
        },
        {
          screen: "inicio",
          alt: "Início da Sara com busca de medicamento.",
          caption: "Início",
        },
        {
          screen: "lembretes",
          alt: "Lembretes do dia, com medicamento e horário.",
          caption: "Lembretes",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Corria no legislativo a conversa de que a bula física podia acabar, e o Grupo NC quis se antecipar. A Sara fazia parte desse plano maior. Foi também o nosso primeiro contato com o grupo, antes do Mercado Farma.",
          "A bula de papel tem tudo, em letra pequena e em linguagem técnica. Quem abre costuma ter uma pergunta só: posso tomar, quanto, e o que faço se esquecer?",
          "E quem pergunta muda muito. Idosos, mães e pessoas com enfermidades agem, pesquisam e buscam de formas diferentes. Por isso, a maior preocupação era a acessibilidade e a hierarquia da informação.",
          "Entramos com o design: éramos três designers, e eu liderava como head. O desenvolvimento e a PO eram da própria Sara.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Listar o que podia melhorar",
            body: "Reunimos em uma lista os problemas e as oportunidades: da busca e da página do produto aos lembretes pelo WhatsApp.",
          },
          {
            title: "Dar nota a cada ideia",
            body: "Cada item recebeu uma nota de importância e outra de viabilidade.",
          },
          {
            title: "Ver o que não podia faltar",
            body: "As notas foram para um gráfico. Conhecer o público e a entrada pelo QR code ficaram entre o que era fundamental.",
          },
        ],
        figures: [
          {
            screen: "prioridades",
            alt: "Tabela com os problemas e as oportunidades, cada um com nota de importância e de viabilidade.",
            caption: "Cada oportunidade com a sua nota",
          },
          {
            screen: "matriz-prioridades",
            alt: "Gráfico que posiciona as oportunidades por importância e marca o que é fundamental incluir.",
            caption: "As notas no gráfico, para ver o que não podia faltar",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "A bula vira perguntas",
            body: [
              "“Como este medicamento funciona?”, “Quando não devo usar?”: cada tópico abre só a resposta procurada. Também dá para buscar dentro da bula. Quem está grávida digita “grávida” e não precisa ler o resto.",
            ],
            why: "A pessoa chega com uma dúvida, não com vontade de ler a bula.",
            figures: [
              {
                screen: "bula",
                alt: "Bula em perguntas que abrem com um toque.",
                caption: "Para ir direto ao ponto",
              },
              {
                screen: "busca-na-bula",
                alt: "Bula eletrônica com a palavra grávida no campo de busca, vídeo e perguntas.",
                caption: "Buscar dentro da bula",
              },
            ],
          },
          {
            title: "Ler, ouvir ou assistir",
            body: [
              "A mesma bula está em mais de um formato: texto em tópicos, vídeo, áudio e PDF. A pessoa escolhe o que funciona para ela.",
            ],
            why: "Letra pequena e linguagem técnica afastam justamente quem mais precisa da informação.",
            figures: [
              {
                screen: "formatos",
                alt: "Bula do Toragesic com botões para PDF, vídeo e áudio.",
                caption: "Três formatos à mão",
              },
              {
                screen: "site-hoje",
                alt: "Página atual da Sara com os recursos tamanho dos textos, zoom, audiobula e Libras.",
                caption: "O site hoje",
              },
            ],
          },
          {
            title: "Uma Wikipédia de remédios",
            body: [
              "O catálogo vai de A a Z e também pode ser percorrido por classe, princípio ativo e laboratório. Quem tem a caixa na mão aponta a câmera para o QR code e cai direto na bula.",
            ],
            why: "Nem todo mundo lembra o nome do remédio. Cada caminho a mais é uma pessoa a menos sem resposta.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo com atalhos por letra e lista de medicamentos em ordem alfabética.",
                caption: "Catálogo de A a Z",
              },
            ],
          },
          {
            title: "O lembrete chega onde a pessoa já está",
            body: [
              "A partir da bula, ela cria o lembrete com datas, frequência e horários. O aviso vem pelo WhatsApp, e a tela do dia reúne os próximos.",
            ],
            why: "Ninguém precisa instalar mais um aplicativo para lembrar do remédio.",
            figures: [
              {
                screen: "lembrete",
                alt: "Formulário de lembrete com medicamento, datas, frequência e horário.",
                caption: "Criar",
              },
              {
                screen: "lembretes",
                alt: "Lista de lembretes do dia.",
                caption: "Acompanhar",
              },
            ],
          },
          {
            title: "Conferir o lote sem sair de casa",
            body: [
              "Quando há um recolhimento, a pessoa informa o número do lote e descobre se o remédio dela está incluído. Um desenho mostra onde achar o número na caixa.",
            ],
            why: "Uma notícia de recolhimento assusta. Uma resposta sobre a caixa que está na mão acalma ou orienta.",
            figures: [
              {
                screen: "recall",
                alt: "Consulta de recall com ilustração da caixa e campo para o lote.",
                caption: "Consulta por lote",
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
            text: "A sara.com.br é hoje a plataforma de bulas digitais do Grupo EMS, com audiobula e Libras.",
          },
          {
            date: "Interface",
            text: "Busca, catálogo, bula, favoritos, lembretes e consulta de lote.",
          },
          {
            date: "QA",
            text: "Revisão das telas com o desenvolvimento: cores, espaçamento, grade e validações.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Descobrir quais perguntas são mais abertas em cada remédio, quantas buscas terminam sem resultado e quantos lembretes continuam ativos até o fim do tratamento.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Acessibilidade também é hierarquia",
            body: "Ela vai além do leitor de tela e do tamanho da letra. Pessoas diferentes pesquisam o mesmo medicamento de jeitos diferentes e se importam com informações diferentes. A chave foi a hierarquia da informação: decidir o que aparece primeiro e deixar o resto fácil de encontrar.",
          },
        ],
      },
    },
    en: {
      product: "Sara",
      status: "Launched",
      title: "The leaflet that answers what you want to know",
      summary:
        "Sara was created for the day paper leaflets would no longer exist. It brings medicine information to the phone, in topics, video and PDF, and reminds people when to take it over WhatsApp. The idea was to be a Wikipedia of medicines, easy for anyone.",
      facts: [
        {
          label: "Role",
          value: "Head of design, UX/UI and QA",
        },
        {
          label: "Period",
          value: "Sep 2023 – Aug 2024",
        },
        {
          label: "Platform",
          value: "Mobile web",
        },
        {
          label: "Industry",
          value: "Healthcare",
        },
      ],
      hero: [
        {
          screen: "bula-video",
          alt: "Leaflet with an explanatory video and a button to create a reminder.",
          caption: "Video leaflet",
        },
        {
          screen: "inicio",
          alt: "Sara home with medicine search.",
          caption: "Home",
        },
        {
          screen: "lembretes",
          alt: "Today's reminders, with medicine and time.",
          caption: "Reminders",
        },
      ],
      context: {
        title: "The context",
        body: [
          "There was talk among Brazilian lawmakers that printed leaflets could come to an end, and Grupo NC wanted to get ahead. Sara was part of that larger plan. It was also our first contact with the group, before Mercado Farma.",
          "The paper leaflet has everything, in small print and technical language. Whoever opens it usually has one question: can I take it, how much, and what if I forget?",
          "And the person asking varies a lot. Older people, mothers and people living with an illness act, research and search in different ways. That is why accessibility and information hierarchy were the main concern.",
          "We came in with design: we were three designers, and I led as head. The developers and the product owner were from Sara itself.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Listing what could improve",
            body: "We gathered the problems and opportunities in one list: from search and the product page to WhatsApp reminders.",
          },
          {
            title: "Scoring each idea",
            body: "Each item received one score for importance and another for viability.",
          },
          {
            title: "Seeing what could not be missing",
            body: "The scores went onto a chart. Knowing the audience and the QR code entry were among the essentials.",
          },
        ],
        figures: [
          {
            screen: "prioridades",
            alt: "Table with the problems and opportunities, each scored for importance and viability.",
            caption: "Each opportunity with its score",
          },
          {
            screen: "matriz-prioridades",
            alt: "Chart that places the opportunities by importance and marks what is essential to include.",
            caption: "The scores on a chart, to see what could not be missing",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "The leaflet becomes questions",
            body: [
              "“How does this medicine work?”, “When should I not use it?”: each topic opens only the answer needed. People can also search inside the leaflet. Someone who is pregnant types “pregnant” and doesn't have to read the rest.",
            ],
            why: "People arrive with a question, not a wish to read the leaflet.",
            figures: [
              {
                screen: "bula",
                alt: "Leaflet as questions that open with one tap.",
                caption: "To get to the point",
              },
              {
                screen: "busca-na-bula",
                alt: "Electronic leaflet with the word pregnant in the search field, a video and questions.",
                caption: "Search inside the leaflet",
              },
            ],
          },
          {
            title: "Read, listen or watch",
            body: [
              "The same leaflet comes in more than one format: text in topics, video, audio and PDF. People choose what works for them.",
            ],
            why: "Small print and technical language push away the very people who need the information most.",
            figures: [
              {
                screen: "formatos",
                alt: "Toragesic leaflet with buttons for PDF, video and audio.",
                caption: "Three formats at hand",
              },
              {
                screen: "site-hoje",
                alt: "Current Sara page with the features text size, zoom, audio leaflet and Libras, Brazilian Sign Language.",
                caption: "The website today",
              },
            ],
          },
          {
            title: "A Wikipedia of medicines",
            body: [
              "The catalog goes from A to Z and can also be browsed by class, active ingredient and manufacturer. People holding the box point the camera at the QR code and land right on the leaflet.",
            ],
            why: "Not everyone remembers the name of their medicine. Each extra path is one less person without an answer.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catalog with letter shortcuts and an alphabetical list of medicines.",
                caption: "A to Z catalog",
              },
            ],
          },
          {
            title: "The reminder arrives where people already are",
            body: [
              "From the leaflet, they create a reminder with dates, frequency and times. The alert comes over WhatsApp, and the daily screen gathers the next ones.",
            ],
            why: "Nobody needs to install another app to remember their medicine.",
            figures: [
              {
                screen: "lembrete",
                alt: "Reminder form with medicine, dates, frequency and time.",
                caption: "Create",
              },
              {
                screen: "lembretes",
                alt: "List of today's reminders.",
                caption: "Follow",
              },
            ],
          },
          {
            title: "Check the batch from home",
            body: [
              "When there's a recall, people enter the batch number and find out if their medicine is included. A drawing shows where to find the number on the box.",
            ],
            why: "Recall news is alarming. An answer about the box in your hand reassures or guides.",
            figures: [
              {
                screen: "recall",
                alt: "Recall lookup with an illustration of the box and a batch field.",
                caption: "Batch lookup",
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
            text: "Today sara.com.br is Grupo EMS's digital leaflet platform, with audio and Brazilian Sign Language.",
          },
          {
            date: "Interface",
            text: "Search, catalog, leaflet, favorites, reminders and batch lookup.",
          },
          {
            date: "QA",
            text: "Review of the screens with developers: colors, spacing, grid and validations.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Find out which questions are opened most for each medicine, how many searches end with no result and how many reminders stay active until the end of treatment.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Accessibility is hierarchy too",
            body: "It goes beyond screen readers and type size. Different people search for the same medicine in different ways and care about different information. The key was information hierarchy: deciding what comes first and making the rest easy to find.",
          },
        ],
      },
    },
    es: {
      product: "Sara",
      status: "Lanzado",
      title: "El prospecto que responde lo que quieres saber",
      summary:
        "Sara nació para el día en que el prospecto en papel dejara de existir. Lleva la información del medicamento al celular, en temas, video y PDF, y recuerda la hora de tomarlo por WhatsApp. La idea era ser una Wikipedia de los medicamentos, fácil para cualquier persona.",
      facts: [
        {
          label: "Rol",
          value: "Head de diseño, UX/UI y QA",
        },
        {
          label: "Período",
          value: "Sep 2023 – ago 2024",
        },
        {
          label: "Plataforma",
          value: "Web móvil",
        },
        {
          label: "Sector",
          value: "Salud",
        },
      ],
      hero: [
        {
          screen: "bula-video",
          alt: "Prospecto con video explicativo y botón para crear recordatorio.",
          caption: "Prospecto en video",
        },
        {
          screen: "inicio",
          alt: "Inicio de Sara con búsqueda de medicamento.",
          caption: "Inicio",
        },
        {
          screen: "lembretes",
          alt: "Recordatorios del día, con medicamento y horario.",
          caption: "Recordatorios",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "En el legislativo brasileño se hablaba de que el prospecto impreso podía terminar, y el Grupo NC quiso anticiparse. Sara era parte de ese plan mayor. Fue también nuestro primer contacto con el grupo, antes de Mercado Farma.",
          "El prospecto en papel tiene todo, en letra pequeña y lenguaje técnico. Quien lo abre suele tener una sola pregunta: ¿puedo tomarlo, cuánto, y qué hago si me olvido?",
          "Y quien pregunta cambia mucho. Personas mayores, madres y personas con enfermedades actúan, investigan y buscan de formas distintas. Por eso, la mayor preocupación era la accesibilidad y la jerarquía de la información.",
          "Entramos con el diseño: éramos tres diseñadores, y yo lideraba como head. El desarrollo y la PO eran de la propia Sara.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Listar lo que podía mejorar",
            body: "Reunimos en una lista los problemas y las oportunidades: de la búsqueda y la página del producto a los recordatorios por WhatsApp.",
          },
          {
            title: "Dar nota a cada idea",
            body: "Cada punto recibió una nota de importancia y otra de viabilidad.",
          },
          {
            title: "Ver lo que no podía faltar",
            body: "Las notas pasaron a un gráfico. Conocer al público y la entrada por el código QR quedaron entre lo fundamental.",
          },
        ],
        figures: [
          {
            screen: "prioridades",
            alt: "Tabla con los problemas y las oportunidades, cada uno con nota de importancia y de viabilidad.",
            caption: "Cada oportunidad con su nota",
          },
          {
            screen: "matriz-prioridades",
            alt: "Gráfico que ubica las oportunidades por importancia y marca lo que es fundamental incluir.",
            caption: "Las notas en el gráfico, para ver lo que no podía faltar",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "El prospecto se vuelve preguntas",
            body: [
              "“¿Cómo funciona este medicamento?”, “¿Cuándo no debo usarlo?”: cada tema abre solo la respuesta buscada. También se puede buscar dentro del prospecto. Quien está embarazada escribe “embarazada” y no necesita leer el resto.",
            ],
            why: "La persona llega con una duda, no con ganas de leer el prospecto.",
            figures: [
              {
                screen: "bula",
                alt: "Prospecto en preguntas que se abren con un toque.",
                caption: "Para ir al grano",
              },
              {
                screen: "busca-na-bula",
                alt: "Prospecto electrónico con la palabra embarazada en el campo de búsqueda, video y preguntas.",
                caption: "Buscar dentro del prospecto",
              },
            ],
          },
          {
            title: "Leer, escuchar o mirar",
            body: [
              "El mismo prospecto está en más de un formato: texto en temas, video, audio y PDF. La persona elige lo que le funciona.",
            ],
            why: "La letra pequeña y el lenguaje técnico alejan justamente a quien más necesita la información.",
            figures: [
              {
                screen: "formatos",
                alt: "Prospecto de Toragesic con botones para PDF, video y audio.",
                caption: "Tres formatos a mano",
              },
              {
                screen: "site-hoje",
                alt: "Página actual de Sara con los recursos tamaño del texto, zoom, prospecto en audio y Libras, la lengua de señas brasileña.",
                caption: "El sitio hoy",
              },
            ],
          },
          {
            title: "Una Wikipedia de medicamentos",
            body: [
              "El catálogo va de la A a la Z y también se puede recorrer por clase, principio activo y laboratorio. Quien tiene la caja en la mano apunta la cámara al código QR y llega directo al prospecto.",
            ],
            why: "No todos recuerdan el nombre del medicamento. Cada camino más es una persona menos sin respuesta.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo con atajos por letra y lista alfabética de medicamentos.",
                caption: "Catálogo de la A a la Z",
              },
            ],
          },
          {
            title: "El recordatorio llega donde la persona ya está",
            body: [
              "Desde el prospecto, crea el recordatorio con fechas, frecuencia y horarios. El aviso llega por WhatsApp, y la pantalla del día reúne los próximos.",
            ],
            why: "Nadie necesita instalar otra aplicación para acordarse del medicamento.",
            figures: [
              {
                screen: "lembrete",
                alt: "Formulario de recordatorio con medicamento, fechas, frecuencia y horario.",
                caption: "Crear",
              },
              {
                screen: "lembretes",
                alt: "Lista de recordatorios del día.",
                caption: "Seguir",
              },
            ],
          },
          {
            title: "Verificar el lote sin salir de casa",
            body: [
              "Cuando hay un retiro, la persona informa el número de lote y descubre si su medicamento está incluido. Un dibujo muestra dónde encontrar el número en la caja.",
            ],
            why: "Una noticia de retiro asusta. Una respuesta sobre la caja que tienes en la mano calma u orienta.",
            figures: [
              {
                screen: "recall",
                alt: "Consulta de retiro con ilustración de la caja y campo para el lote.",
                caption: "Consulta por lote",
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
            text: "Hoy sara.com.br es la plataforma de prospectos digitales del Grupo EMS, con audio y lengua de señas brasileña.",
          },
          {
            date: "Interfaz",
            text: "Búsqueda, catálogo, prospecto, favoritos, recordatorios y consulta de lote.",
          },
          {
            date: "QA",
            text: "Revisión de las pantallas con desarrollo: colores, espaciado, grilla y validaciones.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Descubrir qué preguntas se abren más en cada medicamento, cuántas búsquedas terminan sin resultado y cuántos recordatorios siguen activos hasta el final del tratamiento.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "La accesibilidad también es jerarquía",
            body: "Va más allá del lector de pantalla y del tamaño de la letra. Personas diferentes buscan el mismo medicamento de formas diferentes y les importa información diferente. La clave fue la jerarquía de la información: decidir qué aparece primero y dejar el resto fácil de encontrar.",
          },
        ],
      },
    },
  },
};

export default story;
