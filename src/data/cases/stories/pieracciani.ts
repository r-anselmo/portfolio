import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "pieracciani",
  cover: "inicio.webp",
  screens: {
    "jornada-antiga": {
      file: "jornada-antiga.webp",
      width: 2784,
      height: 1368,
      frame: "plain",
      mobile: { file: "jornada-antiga-m.webp", width: 1272, height: 312 },
    },
    personas: {
      file: "personas.webp",
      width: 2352,
      height: 1273,
      frame: "plain",
      mobile: { file: "personas-m.webp", width: 1152, height: 648 },
    },
    inicio: {
      file: "inicio.webp",
      width: 2400,
      height: 1330,
      frame: "desktop",
    },
    consultoria: {
      file: "consultoria.webp",
      width: 2400,
      height: 1643,
      frame: "desktop",
    },
    quiz: {
      file: "quiz.webp",
      width: 2400,
      height: 1111,
      frame: "desktop",
      mobile: {
        file: "quiz-m.webp",
        width: 1200,
        height: 838,
      },
    },
  },
  content: {
    pt: {
      product: "Pieracciani",
      status: "No ar",
      title: "Muitos serviços, três portas de entrada",
      summary:
        "A Pieracciani, hoje Piera, ajuda empresas a inovar com consultoria, educação e fomento. O projeto trocou um site conceitual e disperso por um que explica o que a empresa faz, leva ao contato e pode ser editado sem código.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "Mai – out 2025",
        },
        {
          label: "Plataforma",
          value: "Web, em Framer",
        },
        {
          label: "Setor",
          value: "Consultoria em inovação",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Página inicial com três entradas: Consultoria, Fomento e Lab-Educação.",
          caption: "Página inicial",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "O projeto veio por indicação. Eu já trabalhava no Pier X, plataforma que é um braço da Pieracciani, e foi de lá que surgiu o convite para redesenhar o site da empresa. No design, éramos eu e outro UX/UI designer.",
          "O site antigo não trazia clientes. A navegação era conceitual e confusa, muitos links não levavam a lugar algum e nada convidava a contratar. Parte do conteúdo vivia em landing pages separadas, sem ligação com o site oficial.",
          "Ao mesmo tempo, a empresa mudava de liderança e de marca: a Pieracciani virava Piera. O site precisava mostrar essa mudança.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Ouvir quem está dentro",
            body: "Nas entrevistas com sócios e lideranças, uma queixa se repetia: o visitante não entendia o que a empresa fazia. Muitos chegavam pelo fomento e nem sabiam que havia consultoria.",
          },
          {
            title: "Refazer o caminho do cliente",
            body: "Mapeamos a jornada de contratação pelo site antigo, clique a clique, e marcamos onde ela parava ou saía para outro endereço.",
          },
          {
            title: "Olhar para as grandes",
            body: "Comparamos as páginas iniciais de KPMG, Deloitte, Bain e BCG para ver como apresentam muitos serviços a quem chega pela primeira vez.",
          },
          {
            title: "Dar um rosto a quem chega",
            body: "Quatro personas guiaram a estrutura: a diretora de inovação, a gerente de projetos, o analista de RH e o CEO de empresa familiar.",
          },
        ],
        figures: [
          {
            screen: "jornada-antiga",
            alt: "Parte do mapa do site antigo: o clique em Consultoria não leva a lugar nenhum, e os cursos saem para outros endereços.",
            caption:
              "O site antigo, clique a clique: Consultoria não levava a lugar nenhum",
          },
          {
            screen: "personas",
            alt: "Quatro personas ilustradas, com idade, setor, desafios e o que cada uma busca.",
            caption: "As quatro personas que guiaram a estrutura do site",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Três frentes, uma estrutura",
            body: [
              "Consultoria, Lab-Educação e Fomento organizam todo o portfólio. Cada frente tem a própria página, no mesmo formato, com atalhos para os serviços. O que estava espalhado passou a ter lugar no site oficial.",
            ],
            why: "Quem aprende a ler uma página já sabe usar as outras.",
            figures: [
              {
                screen: "consultoria",
                alt: "Página de Consultoria com título, foto e texto de abertura.",
                caption: "Página de Consultoria",
              },
            ],
          },
          {
            title: "O desafio vem antes do serviço",
            body: [
              "Um quiz curto pergunta “Qual é o seu desafio hoje?” e sugere a solução. As respostas são frases do dia a dia, como “reduzir impostos” e “capacitar meu time”.",
            ],
            why: "Quem não sabe o nome do serviço ainda sabe o problema que tem.",
            figures: [
              {
                screen: "quiz",
                alt: "Quiz com a pergunta Qual é o seu desafio hoje? e opções por área.",
                caption: "A primeira pergunta do quiz, no projeto",
              },
            ],
          },
          {
            title: "Um site que a equipe edita",
            body: [
              "A empresa pediu autonomia para mudar o site sem depender de código. Sugerimos o Framer, que ainda estava surgindo na época, e eu montei o site nele junto com o desenvolvedor.",
            ],
            why: "Programas de fomento mudam de regra e de nome. Se cada ajuste depende de um desenvolvedor, o site envelhece de novo.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "No ar",
            text: "Site publicado em piera.com.br, com a marca nova e as três frentes no menu.",
          },
          {
            date: "Contato",
            text: "Quiz na página inicial e “Fale conosco” sempre no topo.",
          },
          {
            date: "Autonomia",
            text: "Edição sem código, em Framer.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Os indicadores ficaram definidos: leads qualificados que vêm do site, conversão de cada botão e até onde as pessoas rolam a página. O próximo passo é cruzar as respostas do quiz com as conversas que viram contrato.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Um site confuso custa confiança",
            body: "A Pieracciani cuida de inovação, incentivos fiscais e planejamento estratégico. Quem procura esse tipo de ajuda precisa confiar antes de ligar. Se o site confunde, a dúvida passa para a empresa, e o cliente vai embora.",
          },
          {
            title: "Escolher a ferramenta também é design",
            body: "Ela define quem consegue manter o site vivo depois da entrega.",
          },
        ],
      },
    },
    en: {
      product: "Pieracciani",
      status: "Live",
      title: "Many services, three ways in",
      summary:
        "Pieracciani, now Piera, helps companies innovate through consulting, education and funding. The project replaced a conceptual, scattered website with one that explains what the company does, leads to contact and can be edited without code.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "May – Oct 2025",
        },
        {
          label: "Platform",
          value: "Web, on Framer",
        },
        {
          label: "Industry",
          value: "Innovation consulting",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Home page with three entry points: Consulting, Funding and Education Lab.",
          caption: "Home page",
        },
      ],
      context: {
        title: "The context",
        body: [
          "The project came by referral. I was already working on Pier X, a platform that is an arm of Pieracciani, and that led to the invitation to redesign the company's website. The design team was me and another UX/UI designer.",
          "The old website brought in no clients. Navigation was conceptual and confusing, many links led nowhere and nothing invited people to hire. Part of the content lived on separate landing pages, with no link to the official site.",
          "At the same time, the company was changing its leadership and its brand: Pieracciani was becoming Piera. The website had to show that change.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Listening to the inside",
            body: "In interviews with partners and leaders, one complaint kept coming back: visitors didn't understand what the company did. Many came for funding and didn't even know there was consulting.",
          },
          {
            title: "Retracing the client's path",
            body: "We mapped the hiring journey on the old website, click by click, and marked where it stopped or left for another address.",
          },
          {
            title: "Looking at the big ones",
            body: "We compared the home pages of KPMG, Deloitte, Bain and BCG to see how they present many services to first-time visitors.",
          },
          {
            title: "Putting a face to visitors",
            body: "Four personas guided the structure: the innovation director, the project manager, the HR analyst and the CEO of a family business.",
          },
        ],
        figures: [
          {
            screen: "jornada-antiga",
            alt: "Part of the old site map: the click on Consulting leads nowhere, and the courses go to other addresses.",
            caption: "The old site, click by click: Consulting led nowhere",
          },
          {
            screen: "personas",
            alt: "Four illustrated personas, with age, industry, challenges and what each one looks for.",
            caption: "The four personas that guided the site structure",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Three areas, one structure",
            body: [
              "Consulting, Education Lab and Funding organize the whole portfolio. Each area has its own page in the same format, with shortcuts to its services. What was scattered now has a place on the official website.",
            ],
            why: "Once you learn to read one page, you know how to use the others.",
            figures: [
              {
                screen: "consultoria",
                alt: "Consulting page with title, photo and opening text.",
                caption: "Consulting page",
              },
            ],
          },
          {
            title: "The challenge comes before the service",
            body: [
              "A short quiz asks “What is your challenge today?” and suggests a solution. The answers are everyday phrases such as “reduce taxes” and “train my team”.",
            ],
            why: "People who don't know the name of the service still know the problem they have.",
            figures: [
              {
                screen: "quiz",
                alt: "Quiz asking What is your challenge today? with options by area.",
                caption: "The first quiz question, as designed",
              },
            ],
          },
          {
            title: "A website the team can edit",
            body: [
              "The company wanted the freedom to change the website without relying on code. We suggested Framer, which was still emerging at the time, and I built the website on it together with the developer.",
            ],
            why: "Funding programs change their rules and names. If every edit depends on a developer, the website gets old again.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Live",
            text: "Website published at piera.com.br, with the new brand and the three areas in the menu.",
          },
          {
            date: "Contact",
            text: "Quiz on the home page and “Contact us” always at the top.",
          },
          {
            date: "Autonomy",
            text: "No-code editing, on Framer.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "The indicators are defined: qualified leads coming from the website, conversion of each button and how far people scroll. The next step is to match quiz answers with the conversations that become contracts.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "A confusing website costs trust",
            body: "Pieracciani handles innovation, tax incentives and strategic planning. People looking for that kind of help need to trust before they call. If the website confuses them, the doubt spreads to the company, and the client leaves.",
          },
          {
            title: "Choosing the tool is design too",
            body: "It defines who can keep the website alive after delivery.",
          },
        ],
      },
    },
    es: {
      product: "Pieracciani",
      status: "En producción",
      title: "Muchos servicios, tres puertas de entrada",
      summary:
        "Pieracciani, hoy Piera, ayuda a las empresas a innovar con consultoría, educación y financiación. El proyecto cambió un sitio conceptual y disperso por uno que explica qué hace la empresa, lleva al contacto y puede editarse sin código.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "May – oct 2025",
        },
        {
          label: "Plataforma",
          value: "Web, en Framer",
        },
        {
          label: "Sector",
          value: "Consultoría en innovación",
        },
      ],
      hero: [
        {
          screen: "inicio",
          alt: "Página de inicio con tres entradas: Consultoría, Financiación y Lab-Educación.",
          caption: "Página de inicio",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "El proyecto llegó por recomendación. Yo ya trabajaba en Pier X, plataforma que es un brazo de Pieracciani, y de ahí surgió la invitación para rediseñar el sitio de la empresa. En diseño, éramos yo y otro UX/UI designer.",
          "El sitio antiguo no traía clientes. La navegación era conceptual y confusa, muchos enlaces no llevaban a ningún lado y nada invitaba a contratar. Parte del contenido vivía en landing pages separadas, sin conexión con el sitio oficial.",
          "Al mismo tiempo, la empresa cambiaba de liderazgo y de marca: Pieracciani pasaba a ser Piera. El sitio tenía que mostrar ese cambio.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Escuchar a quienes están adentro",
            body: "En las entrevistas con socios y líderes, una queja se repetía: el visitante no entendía qué hacía la empresa. Muchos llegaban por la financiación y ni sabían que había consultoría.",
          },
          {
            title: "Rehacer el camino del cliente",
            body: "Mapeamos la jornada de contratación en el sitio antiguo, clic a clic, y marcamos dónde se detenía o salía hacia otra dirección.",
          },
          {
            title: "Mirar a las grandes",
            body: "Comparamos las páginas de inicio de KPMG, Deloitte, Bain y BCG para ver cómo presentan muchos servicios a quien llega por primera vez.",
          },
          {
            title: "Ponerle rostro a quien llega",
            body: "Cuatro personas guiaron la estructura: la directora de innovación, la gerente de proyectos, el analista de RR. HH. y el CEO de una empresa familiar.",
          },
        ],
        figures: [
          {
            screen: "jornada-antiga",
            alt: "Parte del mapa del sitio antiguo: el clic en Consultoría no lleva a ningún lugar, y los cursos salen a otras direcciones.",
            caption:
              "El sitio antiguo, clic a clic: Consultoría no llevaba a ningún lugar",
          },
          {
            screen: "personas",
            alt: "Cuatro personas ilustradas, con edad, sector, desafíos y lo que busca cada una.",
            caption: "Las cuatro personas que guiaron la estructura del sitio",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Tres frentes, una estructura",
            body: [
              "Consultoría, Lab-Educación y Financiación organizan todo el portafolio. Cada frente tiene su propia página, con el mismo formato y atajos a los servicios. Lo que estaba disperso pasó a tener lugar en el sitio oficial.",
            ],
            why: "Quien aprende a leer una página ya sabe usar las demás.",
            figures: [
              {
                screen: "consultoria",
                alt: "Página de Consultoría con título, foto y texto de apertura.",
                caption: "Página de Consultoría",
              },
            ],
          },
          {
            title: "El desafío viene antes que el servicio",
            body: [
              "Un quiz corto pregunta “¿Cuál es tu desafío hoy?” y sugiere la solución. Las respuestas son frases cotidianas, como “reducir impuestos” y “capacitar a mi equipo”.",
            ],
            why: "Quien no sabe el nombre del servicio igual sabe el problema que tiene.",
            figures: [
              {
                screen: "quiz",
                alt: "Quiz con la pregunta ¿Cuál es tu desafío hoy? y opciones por área.",
                caption: "La primera pregunta del quiz, en el proyecto",
              },
            ],
          },
          {
            title: "Un sitio que el equipo edita",
            body: [
              "La empresa pidió autonomía para cambiar el sitio sin depender de código. Sugerimos Framer, que todavía estaba surgiendo en ese momento, y armé el sitio ahí junto con el desarrollador.",
            ],
            why: "Los programas de financiación cambian de reglas y de nombre. Si cada ajuste depende de un desarrollador, el sitio vuelve a envejecer.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "En producción",
            text: "Sitio publicado en piera.com.br, con la marca nueva y los tres frentes en el menú.",
          },
          {
            date: "Contacto",
            text: "Quiz en la página de inicio y “Contáctenos” siempre arriba.",
          },
          {
            date: "Autonomía",
            text: "Edición sin código, en Framer.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Los indicadores quedaron definidos: leads calificados que vienen del sitio, conversión de cada botón y hasta dónde se desplazan las personas. El próximo paso es cruzar las respuestas del quiz con las conversaciones que se vuelven contrato.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Un sitio confuso cuesta confianza",
            body: "Pieracciani se ocupa de innovación, incentivos fiscales y planificación estratégica. Quien busca ese tipo de ayuda necesita confiar antes de llamar. Si el sitio confunde, la duda pasa a la empresa, y el cliente se va.",
          },
          {
            title: "Elegir la herramienta también es diseño",
            body: "Define quién puede mantener vivo el sitio después de la entrega.",
          },
        ],
      },
    },
  },
};

export default story;
