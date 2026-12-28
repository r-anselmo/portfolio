import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "aion-solution",
  cover: "painel.webp",
  screens: {
    painel: {
      file: "painel.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
      mobile: {
        file: "painel-m.webp",
        width: 1156,
        height: 1432,
      },
    },
    atividades: {
      file: "atividades.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
    calculo: {
      file: "calculo.webp",
      width: 1400,
      height: 2320,
      frame: "card",
    },
    substituicao: {
      file: "substituicao.webp",
      width: 2400,
      height: 1686,
      frame: "desktop",
      mobile: {
        file: "substituicao-m.webp",
        width: 1200,
        height: 1274,
      },
    },
    simulador: {
      file: "simulador.webp",
      width: 2400,
      height: 2317,
      frame: "desktop",
      mobile: {
        file: "simulador-m.webp",
        width: 1200,
        height: 1431,
      },
    },
    publico: {
      file: "publico.webp",
      width: 2400,
      height: 1400,
      frame: "desktop",
    },
    cadastro: {
      file: "cadastro.webp",
      width: 1800,
      height: 1378,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Aion Solution",
      status: "No ar",
      title: "Dados de lucro que dizem o que fazer hoje",
      summary:
        "A Aion recomenda reposição de estoque e preço, e avisa sobre riscos e oportunidades. Para acertar, ela precisa dos dados da empresa em dia, e as pessoas tinham dificuldade de preencher e de entender. Assumi o projeto como único UX/UI designer para traduzir essa complexidade.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "Mar – jul 2024",
        },
        {
          label: "Plataforma",
          value: "Web e celular",
        },
        {
          label: "Setor",
          value: "Varejo, SaaS",
        },
      ],
      hero: [
        {
          screen: "painel",
          alt: "Início com indicadores, ações pendentes, Score Aion e ganhos.",
          caption: "Início",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "O projeto já estava em andamento na Deploy UX quando entrei e me pediram para assumir. Meu papel era entender a fundo uma plataforma complexa e traduzir para o cliente ferramentas de venda inteligente, ligadas ao faturamento dele.",
          "Havia duas dificuldades. A inteligência da Aion dependia das informações da empresa, e alimentar a plataforma era trabalhoso. E, sem entender de onde vinha uma recomendação, muita gente passava por ela sem agir.",
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Um motivo para manter os dados em dia",
            body: [
              "Usamos gamificação. O Score Aion resume de 0 a 100 a saúde do lucro, e as tarefas mostram como melhorar a nota. Algumas lembram de atualizar informações, como as despesas do mês. Outras trazem uma recomendação com o ganho estimado. Cada uma pode ir para a pessoa certa: compras, comercial ou financeiro.",
            ],
            why: "Com os dados em dia, a recomendação fica mais certeira. A nota e as tarefas dão um motivo para voltar e atualizar.",
            figures: [
              {
                screen: "atividades",
                alt: "Gestão de rotina no computador, com tarefas de atualizar despesas mensais, e ações pendentes no celular.",
                caption: "As tarefas, no computador e no celular",
              },
            ],
          },
          {
            title: "Explicar até a pessoa confiar",
            body: [
              "Aos poucos, colocamos na tela como cada cálculo era feito e o porquê de cada recomendação. Descobrimos que, depois de ler três ou quatro vezes, a pessoa já confiava. A partir daí, a explicação podia sair e a tela ficava mais limpa.",
            ],
            why: "Ninguém compra estoque porque um número mandou. A pessoa precisa saber de onde ele veio.",
            figures: [
              {
                screen: "calculo",
                alt: "Vendas do produto por período e o potencial de vendas, com a lista do que entra no cálculo: histórico, sazonalidade, falta de estoque e elasticidade de preço.",
                caption: "O que entra no cálculo, ao lado do número",
              },
            ],
          },
          {
            title: "Comprar em etapas curtas",
            body: [
              "O SmartSupply sugere o que abastecer. O preenchimento longo virou etapas, com o progresso à vista. No fim, a comparação lado a lado mostra o produto atual, o equivalente e a economia.",
            ],
            why: "Trocar de fornecedor é uma decisão de confiança. A pessoa precisa ver o que muda antes de confirmar.",
            figures: [
              {
                screen: "substituicao",
                alt: "Substituição por produtos equivalentes, com preços lado a lado e economia total.",
                caption: "Produto atual e equivalente, lado a lado",
              },
            ],
          },
          {
            title: "Do preço simulado ao preço aplicado",
            body: [
              "O simulador mostra o lucro estimado enquanto a pessoa mexe em desconto, frete e despesas. Nos testes, ela chegava ao preço e não sabia seguir. Criamos a opção de salvar o plano e a pergunta “O que você gostaria de fazer agora?”.",
            ],
            why: "Uma conta bem feita só vale quando muda a etiqueta.",
            figures: [
              {
                screen: "simulador",
                alt: "Simulador de preço com campos editáveis e lucro estimado por mês.",
                caption: "O simulador, com dados de exemplo",
              },
            ],
          },
          {
            title: "Atrair e já saber quem chegou",
            body: [
              "Também criamos uma landing page para atrair e segmentar leads para a consultoria da Aion. Ela diz logo para quem serve, com tipo de negócio e faixa de faturamento. O cadastro, em etapas curtas, pergunta setor e faturamento e termina com a escolha de um horário para conversar.",
            ],
            why: "Quem atende começa a conversa sabendo o tamanho e o setor da empresa. E quem não tem o perfil descobre antes de marcar.",
            figures: [
              {
                screen: "publico",
                alt: "Trecho da landing page com os quatro públicos e o faturamento mínimo de cada um: e-commerce, loja física, prestador de serviço e indústria.",
                caption: "Para quem a consultoria serve",
              },
              {
                screen: "cadastro",
                alt: "Etapa do cadastro que pergunta o faturamento anual da empresa, com cinco faixas.",
                caption: "O cadastro que segmenta",
              },
            ],
          },
        ],
      },
      results: {
        title: "O que foi entregue",
        items: [
          {
            date: "Lançamento",
            text: "O redesenho da plataforma e a landing page foram ao ar.",
          },
          {
            date: "Ativação",
            text: "Score, tarefas com responsável e ganho estimado, e explicação dos cálculos.",
          },
          {
            date: "Fluxos",
            text: "Abastecimento, substituição de produtos e simulador de preço.",
          },
          {
            date: "Aquisição",
            text: "Landing page e cadastro que segmenta os leads.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Medir quantas empresas mantêm os dados em dia, quantas recomendações são concluídas, em quanto tempo, e quanto do ganho estimado aparece no resultado da loja.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Traduzir é escolher o que mostrar",
            body: "Funil, comparação de preços e sinais de oportunidade precisavam conviver na mesma tela. Aprendi que traduzir informação complexa em interface é decidir o que aparece, o que espera e o que fica de fora. A pessoa precisa entender o todo sem carregar tudo de uma vez.",
          },
        ],
      },
    },
    en: {
      product: "Aion Solution",
      status: "Live",
      title: "Profit data that tells you what to do today",
      summary:
        "Aion recommends restocking and pricing, and flags risks and opportunities. To get it right, it needs up-to-date company data, and people had a hard time filling it in and understanding it. I took over the project as the only UX/UI designer to translate that complexity.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "Mar – Jul 2024",
        },
        {
          label: "Platform",
          value: "Web and mobile",
        },
        {
          label: "Industry",
          value: "Retail, SaaS",
        },
      ],
      hero: [
        {
          screen: "painel",
          alt: "Home with indicators, pending actions, Aion Score and gains.",
          caption: "Home",
        },
      ],
      context: {
        title: "The context",
        body: [
          "The project was already under way at Deploy UX when I joined and was asked to take it over. My role was to understand a complex platform in depth and translate smart selling tools, tied to revenue, for its customers.",
          "There were two difficulties. Aion's intelligence depended on company information, and feeding the platform was hard work. And without understanding where a recommendation came from, many people went past it without acting.",
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "A reason to keep data up to date",
            body: [
              "We used gamification. The Aion Score sums up profit health from 0 to 100, and tasks show how to improve it. Some are reminders to update information, such as monthly expenses. Others bring a recommendation with its estimated gain. Each can go to the right person: purchasing, sales or finance.",
            ],
            why: "With up-to-date data, recommendations get more accurate. The score and the tasks give people a reason to come back and update it.",
            figures: [
              {
                screen: "atividades",
                alt: "Routine management on desktop, with tasks to update monthly expenses, and pending actions on mobile.",
                caption: "Tasks, on desktop and mobile",
              },
            ],
          },
          {
            title: "Explain until people trust it",
            body: [
              "Little by little, we showed on screen how each calculation was made and the reason for each recommendation. We found that after reading it three or four times, people already trusted it. From then on, the explanation could go and the screen became cleaner.",
            ],
            why: "Nobody buys stock because a number told them to. People need to know where it came from.",
            figures: [
              {
                screen: "calculo",
                alt: "Product sales by period and sales potential, with the list of what goes into the calculation: history, seasonality, stockouts and price elasticity.",
                caption: "What goes into the calculation, next to the number",
              },
            ],
          },
          {
            title: "Restock in short steps",
            body: [
              "SmartSupply suggests what to restock. The long form became steps with visible progress. At the end, a side-by-side view shows the current product, the equivalent and the savings.",
            ],
            why: "Switching suppliers is a decision about trust. People need to see what changes before confirming.",
            figures: [
              {
                screen: "substituicao",
                alt: "Replacement with equivalent products, with side-by-side prices and total savings.",
                caption: "Current and equivalent product, side by side",
              },
            ],
          },
          {
            title: "From simulated price to applied price",
            body: [
              "The simulator shows estimated profit as people change discount, shipping and expenses. In tests, they reached the price and didn't know how to continue. We added the option to save the plan and the question “What would you like to do now?”.",
            ],
            why: "A good calculation only matters when it changes the price tag.",
            figures: [
              {
                screen: "simulador",
                alt: "Price simulator with editable fields and estimated monthly profit.",
                caption: "The simulator, with sample data",
              },
            ],
          },
          {
            title: "Attract, and know who arrived",
            body: [
              "We also created a landing page to attract and segment leads for Aion's consulting service. It says right away who it is for, with type of business and revenue range. The sign-up, in short steps, asks about industry and revenue and ends with choosing a time to talk.",
            ],
            why: "The person on the call starts out knowing the company's size and industry. And people who don't fit find out before booking.",
            figures: [
              {
                screen: "publico",
                alt: "Landing page section with the four audiences and the minimum revenue for each: e-commerce, physical stores, service providers and manufacturers.",
                caption: "Who the consulting is for",
              },
              {
                screen: "cadastro",
                alt: "Sign-up step asking for the company's annual revenue, with five ranges.",
                caption: "The sign-up that segments",
              },
            ],
          },
        ],
      },
      results: {
        title: "What was delivered",
        items: [
          {
            date: "Launch",
            text: "The platform redesign and the landing page went live.",
          },
          {
            date: "Activation",
            text: "Score, tasks with an owner and estimated gain, and explained calculations.",
          },
          {
            date: "Flows",
            text: "Restocking, product replacement and price simulator.",
          },
          {
            date: "Acquisition",
            text: "Landing page and a sign-up that segments leads.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Measure how many companies keep their data up to date, how many recommendations are completed, how fast, and how much of the estimated gain shows up in the store's results.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Translating is choosing what to show",
            body: "Funnels, price comparisons and signs of opportunity had to live together on one screen. I learned that translating complex information into an interface means deciding what appears, what waits and what stays out. People need to understand the whole without carrying everything at once.",
          },
        ],
      },
    },
    es: {
      product: "Aion Solution",
      status: "En producción",
      title: "Datos de ganancia que dicen qué hacer hoy",
      summary:
        "Aion recomienda reposición de stock y precios, y avisa sobre riesgos y oportunidades. Para acertar, necesita los datos de la empresa al día, y a las personas les costaba completarlos y entenderlos. Asumí el proyecto como único diseñador UX/UI para traducir esa complejidad.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "Mar – jul 2024",
        },
        {
          label: "Plataforma",
          value: "Web y móvil",
        },
        {
          label: "Sector",
          value: "Retail, SaaS",
        },
      ],
      hero: [
        {
          screen: "painel",
          alt: "Inicio con indicadores, acciones pendientes, Score Aion y ganancias.",
          caption: "Inicio",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "El proyecto ya estaba en marcha en Deploy UX cuando entré y me pidieron asumirlo. Mi papel era entender a fondo una plataforma compleja y traducir para el cliente herramientas de venta inteligente, ligadas a su facturación.",
          "Había dos dificultades. La inteligencia de Aion dependía de la información de la empresa, y alimentar la plataforma era trabajoso. Y, sin entender de dónde venía una recomendación, mucha gente pasaba por ella sin actuar.",
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Un motivo para mantener los datos al día",
            body: [
              "Usamos gamificación. El Score Aion resume de 0 a 100 la salud de la ganancia, y las tareas muestran cómo mejorar la nota. Algunas recuerdan actualizar información, como los gastos del mes. Otras traen una recomendación con la ganancia estimada. Cada una puede ir a la persona correcta: compras, comercial o finanzas.",
            ],
            why: "Con los datos al día, la recomendación es más certera. La nota y las tareas dan un motivo para volver y actualizar.",
            figures: [
              {
                screen: "atividades",
                alt: "Gestión de rutina en la computadora, con tareas de actualizar gastos mensuales, y acciones pendientes en el celular.",
                caption: "Las tareas, en la computadora y en el celular",
              },
            ],
          },
          {
            title: "Explicar hasta que la persona confíe",
            body: [
              "Poco a poco, pusimos en pantalla cómo se hacía cada cálculo y el porqué de cada recomendación. Descubrimos que, después de leerlo tres o cuatro veces, la persona ya confiaba. A partir de ahí, la explicación podía salir y la pantalla quedaba más limpia.",
            ],
            why: "Nadie compra stock porque un número lo ordena. La persona necesita saber de dónde salió.",
            figures: [
              {
                screen: "calculo",
                alt: "Ventas del producto por período y el potencial de ventas, con la lista de lo que entra en el cálculo: historial, estacionalidad, falta de stock y elasticidad de precio.",
                caption: "Lo que entra en el cálculo, al lado del número",
              },
            ],
          },
          {
            title: "Comprar en etapas cortas",
            body: [
              "SmartSupply sugiere qué reponer. El formulario largo se volvió etapas, con el progreso a la vista. Al final, la comparación lado a lado muestra el producto actual, el equivalente y el ahorro.",
            ],
            why: "Cambiar de proveedor es una decisión de confianza. La persona necesita ver qué cambia antes de confirmar.",
            figures: [
              {
                screen: "substituicao",
                alt: "Sustitución por productos equivalentes, con precios lado a lado y ahorro total.",
                caption: "Producto actual y equivalente, lado a lado",
              },
            ],
          },
          {
            title: "Del precio simulado al precio aplicado",
            body: [
              "El simulador muestra la ganancia estimada mientras la persona ajusta descuento, envío y gastos. En las pruebas, llegaba al precio y no sabía seguir. Creamos la opción de guardar el plan y la pregunta “¿Qué te gustaría hacer ahora?”.",
            ],
            why: "Una cuenta bien hecha solo vale cuando cambia la etiqueta.",
            figures: [
              {
                screen: "simulador",
                alt: "Simulador de precio con campos editables y ganancia estimada por mes.",
                caption: "El simulador, con datos de ejemplo",
              },
            ],
          },
          {
            title: "Atraer y ya saber quién llegó",
            body: [
              "También creamos una landing page para atraer y segmentar leads para la consultoría de Aion. Dice enseguida para quién sirve, con tipo de negocio y rango de facturación. El registro, en etapas cortas, pregunta sector y facturación y termina con la elección de un horario para conversar.",
            ],
            why: "Quien atiende empieza la conversación sabiendo el tamaño y el sector de la empresa. Y quien no tiene el perfil lo descubre antes de agendar.",
            figures: [
              {
                screen: "publico",
                alt: "Sección de la landing page con los cuatro públicos y la facturación mínima de cada uno: e-commerce, tienda física, prestador de servicios e industria.",
                caption: "Para quién sirve la consultoría",
              },
              {
                screen: "cadastro",
                alt: "Etapa del registro que pregunta la facturación anual de la empresa, con cinco rangos.",
                caption: "El registro que segmenta",
              },
            ],
          },
        ],
      },
      results: {
        title: "Lo que se entregó",
        items: [
          {
            date: "Lanzamiento",
            text: "El rediseño de la plataforma y la landing page salieron en producción.",
          },
          {
            date: "Activación",
            text: "Score, tareas con responsable y ganancia estimada, y explicación de los cálculos.",
          },
          {
            date: "Flujos",
            text: "Reposición, sustitución de productos y simulador de precio.",
          },
          {
            date: "Adquisición",
            text: "Landing page y registro que segmenta los leads.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Medir cuántas empresas mantienen los datos al día, cuántas recomendaciones se completan, en cuánto tiempo, y cuánto de la ganancia estimada aparece en el resultado de la tienda.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Traducir es elegir qué mostrar",
            body: "Embudo, comparación de precios y señales de oportunidad tenían que convivir en la misma pantalla. Aprendí que traducir información compleja en interfaz es decidir qué aparece, qué espera y qué queda fuera. La persona necesita entender el conjunto sin cargar con todo a la vez.",
          },
        ],
      },
    },
  },
};

export default story;
