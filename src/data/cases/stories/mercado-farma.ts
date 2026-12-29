import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "mercado-farma",
  cover: "entrada.webp",
  screens: {
    objetivos: {
      file: "objetivos.webp",
      width: 2246,
      height: 1706,
      frame: "plain",
    },
    "banco-de-ideias": {
      file: "banco-de-ideias.webp",
      width: 2730,
      height: 1230,
      frame: "plain",
      mobile: { file: "banco-de-ideias-m.webp", width: 1350, height: 985 },
    },
    entrada: {
      file: "entrada.webp",
      width: 2400,
      height: 1313,
      frame: "desktop",
    },
    voltar: {
      file: "voltar.webp",
      width: 1080,
      height: 2339,
    },
    novo: {
      file: "novo.webp",
      width: 1080,
      height: 2321,
    },
    cadastro: {
      file: "cadastro.webp",
      width: 980,
      height: 699,
      frame: "card",
    },
    aquecimento: {
      file: "aquecimento.webp",
      width: 1040,
      height: 2247,
      frame: "card",
    },
    rota: {
      file: "rota.webp",
      width: 2400,
      height: 1350,
      frame: "desktop",
    },
    webapp: {
      file: "webapp.webp",
      width: 900,
      height: 1256,
      frame: "card",
    },
    "live-germed": {
      file: "live-germed.webp",
      width: 1080,
      height: 1335,
      frame: "card",
    },
    "live-convite": {
      file: "live-convite.webp",
      width: 1200,
      height: 1690,
      frame: "card",
    },
    "live-vespera": {
      file: "live-vespera.webp",
      width: 1080,
      height: 1605,
      frame: "card",
    },
    "live-hoje": {
      file: "live-hoje.webp",
      width: 1080,
      height: 1350,
      frame: "card",
    },
    "live-no-ar": {
      file: "live-no-ar.webp",
      width: 1080,
      height: 1572,
      frame: "card",
    },
    "live-ems": {
      file: "live-ems.webp",
      width: 1916,
      height: 1074,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "Mercado Farma",
      status: "Entregue",
      title: "Expandir a base de clientes digitalizando o B2B farmacêutico",
      summary:
        "O Mercado Farma é o e-commerce em que farmácias compram medicamentos do Grupo NC, dono da EMS. Fomos contratados para aumentar as vendas na plataforma e alcançar as farmácias que nunca tinham recebido um representante. Entrei como UX Designer e, em poucos meses, já tocava a maioria dos projetos de growth.",
      facts: [
        {
          label: "Papel",
          value: "UX Designer e, depois, Growth Designer",
        },
        {
          label: "Período",
          value: "Jan – nov 2025",
        },
        {
          label: "Plataforma",
          value: "Web, e-mail, WhatsApp e eventos",
        },
        {
          label: "Setor",
          value: "Farmacêutico, B2B",
        },
      ],
      hero: [
        {
          screen: "entrada",
          alt: "Página de entrada do Mercado Farma, com o título O jeito mais simples de comprar para sua farmácia e o botão Criar minha conta.",
          caption: "A entrada da plataforma hoje",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "No mercado farmacêutico, a venda passa por representantes que visitam a farmácia e criam vínculo com ela. As que nunca receberam uma visita são chamadas pelo Grupo NC de “não visitadas”. O e-commerce podia chegar até elas.",
          "Entrei pela Deploy UX, contratada como consultoria de growth. Eu vinha de UX e Data Driven Design e ainda não conhecia growth. Logo percebi que não dava para esperar os especialistas decidirem e só depois desenhar. Estudei growth, growth hacking, marketing, métricas e visualização de dados, e fui assumindo os projetos.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Olhar para dentro",
            body: "Uma pesquisa interna sobre operação, logística e comunicação mostrou várias lacunas. A mais crítica era a base de contatos do marketing: grande, e com disparos que não surtiam efeito.",
          },
          {
            title: "Entrar como uma farmácia",
            body: "Em paralelo, fizemos a análise heurística da plataforma. Logo na primeira semana, vimos que não havia um botão de cadastro. Como alguém novo iria entrar?",
          },
          {
            title: "Conferir a medição",
            body: "O GA4 não estava bem configurado, e faltavam gatilhos para reter, recuperar e avisar quem já comprava.",
          },
        ],
        figures: [
          {
            screen: "objetivos",
            alt: "Quadro com seis objetivos, como unificar pedidos e canais em um só ambiente e reduzir ferramentas paralelas.",
            caption: "Os objetivos do Mercado Farma nas feiras",
          },
          {
            screen: "banco-de-ideias",
            alt: "Tabela de ideias para a feira, com o objetivo e as ações sugeridas para cada uma.",
            caption: "O banco de ideias para as feiras, de onde saiu a Rota",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Saber com quem estávamos falando",
            body: [
              "Muitos e-mails eram de funcionários da farmácia, e não de quem decide a compra. Parte das contas também não tinha sido criada pela própria farmácia. Limpamos a base aos poucos, com uma segmentação que separava quem podia comprar.",
              "Também desenhei um CRM em etapas: unificar os contatos, marcar de onde vieram, segmentar e só então automatizar.",
              "Com a base separada, a mesma live podia ser contada de dois jeitos: um convite para voltar e outro para conhecer.",
            ],
            why: "Mandar mais mensagens para a pessoa errada não aumenta a venda.",
            figures: [
              {
                screen: "voltar",
                alt: "Conversa de WhatsApp que convida a farmácia a voltar a comprar com vantagens na live.",
                caption: "Para quem parou de comprar",
              },
              {
                screen: "novo",
                alt: "Conversa de WhatsApp que apresenta a live para uma farmácia nova na plataforma.",
                caption: "Para quem acabou de chegar",
              },
            ],
          },
          {
            title: "Uma porta para a farmácia entrar",
            body: [
              "A conta nascia de um processo interno e burocrático. Mudamos isso, e a farmácia passou a se cadastrar sozinha.",
            ],
            why: "A farmácia sem representante não tinha quem abrisse a conta por ela.",
            figures: [
              {
                screen: "cadastro",
                alt: "Página Crie sua conta, com e-mail e celular do responsável legal da farmácia.",
                caption: "O cadastro hoje, aberto para qualquer farmácia",
              },
            ],
          },
          {
            title: "Comparar sem sair da conta",
            body: [
              "Ao entrar, a pessoa escolhia um laboratório do grupo. Para ver outro, precisava sair e entrar de novo, e comparar preço virava trabalho. Unificamos a interface, com troca rápida entre os laboratórios.",
            ],
            why: "Os laboratórios têm produtos parecidos e não queriam competir lado a lado. O motivo era legítimo, mas quem perdia tempo era a farmácia.",
            figures: [],
          },
          {
            title: "Na feira, primeiro se apresentar",
            body: [
              "Feiras como a Farmarcas reúnem farmácias e representantes no mesmo lugar. Desenhei a presença do Mercado Farma como um produto: ações, objetivos e as jornadas da farmácia e do representante antes, durante e depois do evento.",
              "Muitos representantes ainda não se sentiam confortáveis em ver o cliente comprar sem eles, mesmo com a comissão garantida. Era preciso apresentar a plataforma aos dois.",
            ],
            why: "A feira é corrida, e exigir cadastro ali não faria sentido. O objetivo foi ser conhecido, antes de captar contas.",
            figures: [
              {
                screen: "aquecimento",
                alt: "Story do Mercado Farma: A maior feira do setor farmacêutico está chegando, com contagem regressiva para o Encontro Farmarcas.",
                caption: "O aquecimento antes da feira",
              },
            ],
          },
          {
            title: "Uma rota pelos estandes",
            body: [
              "Desenhei a Rota Mercado Farma, uma jornada com selos pelos estandes dos laboratórios do grupo. A farmácia visitaria cada um, escanearia o QR code no webapp e juntaria selos para trocar por recompensas. A ideia ficou na proposta.",
            ],
            why: "Os laboratórios menores disputavam atenção com os grandes, e muitas farmácias já chegavam com o pedido pronto. A rota daria um motivo para visitar todos.",
            figures: [
              {
                screen: "rota",
                alt: "Abertura da proposta da Rota, com uma estrada que passa pelas marcas dos laboratórios do grupo até o Encontro Farmarcas.",
                caption: "A proposta da Rota, junho de 2025",
              },
              {
                screen: "webapp",
                alt: "Webapp da Rota em dois celulares: a entrada e a cartela de selos com o botão Escanear QR Code.",
                caption: "O webapp da proposta, com a cartela de selos",
              },
            ],
          },
          {
            title: "Liveshop: vender entre uma feira e outra",
            body: [
              "Ajudei a criar as liveshops, transmissões ao vivo com ofertas dentro da própria plataforma. Fizemos com uma empresa parceira de lives e o estúdio de outra unidade do grupo.",
              "Fiquei responsável pelo service blueprint, pelos papéis de cada um, pelas metas, pelas métricas e por toda a comunicação. O vendedor recebia um kit com link próprio, para convidar os clientes e ver a venda contar para a sua meta.",
              "A primeira live vendeu R$ 1 milhão. A segunda, R$ 2 milhões, e o patamar se manteve. Depois, Rodrigo Faro e Otaviano Costa ajudaram a ampliar o alcance.",
            ],
            why: "As feiras têm data marcada. A live dava à farmácia um motivo para comprar na plataforma no intervalo entre elas.",
            layout: "duo",
            figures: [
              {
                screen: "live-ems",
                alt: "Peça da liveshop de 15 de agosto, às 10h, com Rodrigo Faro e as marcas EMS, GrupoSC e Mercado Farma.",
                caption: "Agosto, com a EMS",
              },
              {
                screen: "live-germed",
                alt: "Post que anuncia a liveshop do Mercado Farma com a Germed, com as marcas lado a lado.",
                caption: "Outubro, com a Germed",
              },
            ],
          },
          {
            title: "Um aviso para cada momento",
            body: [
              "A comunicação começava 30 dias antes e seguia até a live entrar no ar, por e-mail, WhatsApp e redes sociais. Cada mensagem tinha uma tarefa só: contar, lembrar, ensinar a entrar ou chamar na hora.",
            ],
            why: "A oferta só valia ao vivo. Quem perdesse o horário perdia a compra.",
            layout: "strip",
            figures: [
              {
                screen: "live-convite",
                alt: "E-mail com a pergunta Sua farmácia está pronta para o futuro das vendas?",
                caption:
                  "Duas semanas antes, um e-mail para despertar a curiosidade",
              },
              {
                screen: "live-vespera",
                alt: "Mensagem de WhatsApp com a contagem regressiva e o aviso É amanhã.",
                caption: "Na véspera, o lembrete no WhatsApp",
              },
              {
                screen: "live-hoje",
                alt: "Post com o aviso É hoje, faltam 60 minutos.",
                caption: "Uma hora antes, o post no Instagram",
              },
              {
                screen: "live-no-ar",
                alt: "Mensagem de WhatsApp da live com a Germed, com o aviso Estamos ao vivo.",
                caption: "No ar, o chamado para entrar",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Acesso",
            text: "Cadastro aberto na plataforma e compra unificada entre os laboratórios.",
          },
          {
            date: "Liveshops",
            text: "R$ 1 milhão na primeira edição e R$ 2 milhões na segunda, patamar que se manteve.",
          },
          {
            date: "Contatos",
            text: "Base limpa aos poucos e segmentada, com o plano de CRM.",
          },
          {
            date: "Feiras",
            text: "Mercado Farma nas feiras, com objetivos, ações e jornadas definidos.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Ligar cada pedido à sua origem, inclusive o que o representante fecha fora da plataforma. Com isso, dá para saber quantas farmácias não visitadas passaram a comprar e quando voltar a falar com cada uma.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Growth e design se decidem juntos",
            body: "Entender métrica e negócio me levou para a conversa em que o produto é decidido.",
          },
          {
            title: "Digital e presencial são a mesma jornada",
            body: "A plataforma cresce quando ajuda o representante, em vez de tentar tomar o lugar dele.",
          },
        ],
      },
    },
    en: {
      product: "Mercado Farma",
      status: "Delivered",
      title: "Growing the customer base by digitizing pharmaceutical B2B",
      summary:
        "Mercado Farma is the e-commerce platform where pharmacies buy medicines from Grupo NC, owner of EMS. We were hired to increase sales on the platform and reach the pharmacies that had never been visited by a sales rep. I joined as a UX Designer and, within a few months, was running most of the growth projects.",
      facts: [
        {
          label: "Role",
          value: "UX Designer, then Growth Designer",
        },
        {
          label: "Period",
          value: "Jan – Nov 2025",
        },
        {
          label: "Platform",
          value: "Web, email, WhatsApp and events",
        },
        {
          label: "Industry",
          value: "Pharmaceutical, B2B",
        },
      ],
      hero: [
        {
          screen: "entrada",
          alt: "Mercado Farma landing page, with the headline The simplest way to buy for your pharmacy and the Create my account button.",
          caption: "The platform entrance today",
        },
      ],
      context: {
        title: "The context",
        body: [
          "In the pharmaceutical market, sales go through reps who visit pharmacies and build a bond with them. Grupo NC calls the ones that never got a visit “unvisited”. The e-commerce platform could reach them.",
          "I joined through Deploy UX, hired as a growth consultancy. I came from UX and Data Driven Design and didn't know growth yet. I soon realized I couldn't wait for specialists to decide and only then design. I studied growth, growth hacking, marketing, metrics and data visualization, and gradually took over the projects.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Looking inside",
            body: "Internal research on operations, logistics and communication exposed several gaps. The most critical was the marketing contact base: large, with sends that had no effect.",
          },
          {
            title: "Entering as a pharmacy",
            body: "In parallel, we ran a heuristic review of the platform. In the very first week, we saw there was no sign-up button. How would anyone new get in?",
          },
          {
            title: "Checking the tracking",
            body: "GA4 wasn't well configured, and there were no triggers to retain, win back or notify existing buyers.",
          },
        ],
        figures: [
          {
            screen: "objetivos",
            alt: "Board with six goals, such as bringing orders and channels into one place and reducing side tools.",
            caption: "Mercado Farma’s goals at trade fairs",
          },
          {
            screen: "banco-de-ideias",
            alt: "Table of ideas for the trade fair, with the goal and suggested actions for each one.",
            caption:
              "The idea bank for the trade fairs, where the Route came from",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Knowing who we were talking to",
            body: [
              "Many emails belonged to pharmacy staff rather than whoever decides the purchase. Some accounts hadn't been created by the pharmacy itself either. We cleaned the base step by step, with segmentation that singled out who could actually buy.",
              "I also designed a CRM in stages: unify the contacts, tag where they came from, segment and only then automate.",
              "With the base split, the same live could be told in two ways: an invitation to come back and another to get to know the platform.",
            ],
            why: "Sending more messages to the wrong person doesn't increase sales.",
            figures: [
              {
                screen: "voltar",
                alt: "WhatsApp chat inviting the pharmacy to come back and buy with benefits at the live.",
                caption: "For those who stopped buying",
              },
              {
                screen: "novo",
                alt: "WhatsApp chat introducing the live to a pharmacy new to the platform.",
                caption: "For those who just arrived",
              },
            ],
          },
          {
            title: "A door for pharmacies to come in",
            body: [
              "Accounts came out of a bureaucratic internal process. We changed that, and pharmacies could sign up on their own.",
            ],
            why: "A pharmacy without a rep had no one to open the account for it.",
            figures: [
              {
                screen: "cadastro",
                alt: "Create your account page, with the email and phone of the pharmacy's legal representative.",
                caption: "The sign-up page today, open to any pharmacy",
              },
            ],
          },
          {
            title: "Comparing without logging out",
            body: [
              "On entering, people chose one of the group's labs. To see another, they had to log out and back in, which made comparing prices hard work. We unified the interface, with quick switching between labs.",
            ],
            why: "The labs have similar products and didn't want to compete side by side. The reason was legitimate, but it was the pharmacy that lost time.",
            figures: [],
          },
          {
            title: "At the trade fair, introductions first",
            body: [
              "Fairs such as Farmarcas bring pharmacies and reps together in one place. I designed Mercado Farma's presence as a product: activities, goals, and the journeys of the pharmacy and the rep before, during and after the event.",
              "Many reps weren't yet comfortable seeing clients buy without them, even with their commission guaranteed. The platform had to be introduced to both.",
            ],
            why: "Fairs are rushed, and demanding a sign-up there wouldn't make sense. The goal was to become known before capturing accounts.",
            figures: [
              {
                screen: "aquecimento",
                alt: "Mercado Farma story: The biggest fair in the pharmaceutical sector is coming, with a countdown to Encontro Farmarcas.",
                caption: "The warm-up before the fair",
              },
            ],
          },
          {
            title: "A route through the booths",
            body: [
              "I designed Rota Mercado Farma, a stamp journey through the booths of the group's labs. The pharmacy would visit each one, scan the QR code in the web app and collect stamps to exchange for rewards. The idea stayed at the proposal stage.",
            ],
            why: "Smaller labs competed for attention with the big ones, and many pharmacies arrived with their order ready. The route would give them a reason to visit everyone.",
            figures: [
              {
                screen: "rota",
                alt: "Opening of the Rota proposal, with a road running past the group's lab brands to Encontro Farmarcas.",
                caption: "The Rota proposal, June 2025",
              },
              {
                screen: "webapp",
                alt: "Rota web app on two phones: the entry screen and the stamp card with the Scan QR Code button.",
                caption: "The proposed web app, with the stamp card",
              },
            ],
          },
          {
            title: "Live shopping: selling between trade fairs",
            body: [
              "I helped create the live shopping events: live broadcasts with offers inside the platform itself. We did it with a streaming partner and the studio of another unit of the group.",
              "I was responsible for the service blueprint, everyone's roles, the goals, the metrics and all communication. Sales reps got a kit with a personal link, so they could invite clients and have the sale count toward their target.",
              "The first live sold R$ 1 million. The second sold R$ 2 million, and that level held. Later, Rodrigo Faro and Otaviano Costa helped widen the reach.",
            ],
            why: "Fairs happen on set dates. The live gave pharmacies a reason to buy on the platform in between.",
            layout: "duo",
            figures: [
              {
                screen: "live-ems",
                alt: "Artwork for the August 15 live, at 10 am, with Rodrigo Faro and the EMS, GrupoSC and Mercado Farma brands.",
                caption: "August, with EMS",
              },
              {
                screen: "live-germed",
                alt: "Post announcing the Mercado Farma live with Germed, with the brands side by side.",
                caption: "October, with Germed",
              },
            ],
          },
          {
            title: "A message for each moment",
            body: [
              "Communication started 30 days ahead and continued until the live went on air, through email, WhatsApp and social media. Each message had a single job: announce, remind, show how to get in or call people at the right time.",
            ],
            why: "The offer was only valid live. Miss the time, miss the purchase.",
            layout: "strip",
            figures: [
              {
                screen: "live-convite",
                alt: "Email asking Is your pharmacy ready for the future of sales?",
                caption: "Two weeks ahead, an email to spark curiosity",
              },
              {
                screen: "live-vespera",
                alt: "WhatsApp message with a countdown and the notice It’s tomorrow.",
                caption: "The day before, a WhatsApp reminder",
              },
              {
                screen: "live-hoje",
                alt: "Post reading It’s today, 60 minutes to go.",
                caption: "One hour ahead, the Instagram post",
              },
              {
                screen: "live-no-ar",
                alt: "WhatsApp message for the Germed live, with the notice We are live.",
                caption: "On air, the call to join",
              },
            ],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Access",
            text: "Open sign-up on the platform and unified buying across labs.",
          },
          {
            date: "Live shopping",
            text: "R$ 1 million in the first edition and R$ 2 million in the second, a level that held.",
          },
          {
            date: "Contacts",
            text: "Contact base gradually cleaned and segmented, with the CRM plan.",
          },
          {
            date: "Trade fairs",
            text: "Mercado Farma at trade fairs, with defined goals, activities and journeys.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Link every order to its source, including those reps close outside the platform. That shows how many unvisited pharmacies started buying and when to reach out to each one again.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Growth and design are decided together",
            body: "Understanding metrics and the business brought me into the conversation where the product is decided.",
          },
          {
            title: "Digital and in-person are one journey",
            body: "The platform grows when it helps the rep instead of trying to replace them.",
          },
        ],
      },
    },
    es: {
      product: "Mercado Farma",
      status: "Entregado",
      title: "Ampliar la base de clientes digitalizando el B2B farmacéutico",
      summary:
        "Mercado Farma es el e-commerce donde las farmacias compran medicamentos de Grupo NC, dueño de EMS. Nos contrataron para aumentar las ventas en la plataforma y llegar a las farmacias que nunca habían recibido a un representante. Entré como UX Designer y, en pocos meses, ya llevaba la mayoría de los proyectos de growth.",
      facts: [
        {
          label: "Rol",
          value: "UX Designer y, después, Growth Designer",
        },
        {
          label: "Período",
          value: "Ene – nov 2025",
        },
        {
          label: "Plataforma",
          value: "Web, email, WhatsApp y eventos",
        },
        {
          label: "Sector",
          value: "Farmacéutico, B2B",
        },
      ],
      hero: [
        {
          screen: "entrada",
          alt: "Página de entrada de Mercado Farma, con el título La forma más simple de comprar para tu farmacia y el botón Crear mi cuenta.",
          caption: "La entrada de la plataforma hoy",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "En el mercado farmacéutico, la venta pasa por representantes que visitan la farmacia y crean un vínculo con ella. A las que nunca recibieron una visita, Grupo NC las llama “no visitadas”. El e-commerce podía llegar a ellas.",
          "Entré por Deploy UX, contratada como consultoría de growth. Venía de UX y Data Driven Design y todavía no conocía growth. Pronto me di cuenta de que no podía esperar a que los especialistas decidieran para recién después diseñar. Estudié growth, growth hacking, marketing, métricas y visualización de datos, y fui asumiendo los proyectos.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Mirar hacia adentro",
            body: "Una investigación interna sobre operación, logística y comunicación mostró varias brechas. La más crítica era la base de contactos de marketing: grande, y con envíos que no surtían efecto.",
          },
          {
            title: "Entrar como una farmacia",
            body: "En paralelo, hicimos el análisis heurístico de la plataforma. Ya en la primera semana, vimos que no había un botón de registro. ¿Cómo iba a entrar alguien nuevo?",
          },
          {
            title: "Revisar la medición",
            body: "GA4 no estaba bien configurado, y faltaban disparadores para retener, recuperar y avisar a quienes ya compraban.",
          },
        ],
        figures: [
          {
            screen: "objetivos",
            alt: "Tablero con seis objetivos, como unificar pedidos y canales en un solo ambiente y reducir herramientas paralelas.",
            caption: "Los objetivos de Mercado Farma en las ferias",
          },
          {
            screen: "banco-de-ideias",
            alt: "Tabla de ideas para la feria, con el objetivo y las acciones sugeridas para cada una.",
            caption:
              "El banco de ideas para las ferias, de donde salió la Ruta",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Saber con quién hablábamos",
            body: [
              "Muchos correos eran de empleados de la farmacia y no de quien decide la compra. Parte de las cuentas tampoco había sido creada por la propia farmacia. Limpiamos la base de a poco, con una segmentación que separaba a quienes podían comprar.",
              "También diseñé un CRM por etapas: unificar los contactos, marcar de dónde vinieron, segmentar y recién entonces automatizar.",
              "Con la base separada, el mismo live podía contarse de dos maneras: una invitación a volver y otra a conocer.",
            ],
            why: "Enviar más mensajes a la persona equivocada no aumenta la venta.",
            figures: [
              {
                screen: "voltar",
                alt: "Chat de WhatsApp que invita a la farmacia a volver a comprar con ventajas en el live.",
                caption: "Para quien dejó de comprar",
              },
              {
                screen: "novo",
                alt: "Chat de WhatsApp que presenta el live a una farmacia nueva en la plataforma.",
                caption: "Para quien acaba de llegar",
              },
            ],
          },
          {
            title: "Una puerta para que la farmacia entre",
            body: [
              "La cuenta nacía de un proceso interno y burocrático. Cambiamos eso, y la farmacia pasó a registrarse sola.",
            ],
            why: "La farmacia sin representante no tenía quién le abriera la cuenta.",
            figures: [
              {
                screen: "cadastro",
                alt: "Página Crea tu cuenta, con el email y el celular del responsable legal de la farmacia.",
                caption: "El registro hoy, abierto a cualquier farmacia",
              },
            ],
          },
          {
            title: "Comparar sin salir de la cuenta",
            body: [
              "Al entrar, la persona elegía un laboratorio del grupo. Para ver otro, tenía que salir y volver a entrar, y comparar precios se volvía un trabajo. Unificamos la interfaz, con cambio rápido entre los laboratorios.",
            ],
            why: "Los laboratorios tienen productos parecidos y no querían competir lado a lado. El motivo era legítimo, pero quien perdía tiempo era la farmacia.",
            figures: [],
          },
          {
            title: "En la feria, primero presentarse",
            body: [
              "Ferias como Farmarcas reúnen a farmacias y representantes en un mismo lugar. Diseñé la presencia de Mercado Farma como un producto: acciones, objetivos y las jornadas de la farmacia y del representante antes, durante y después del evento.",
              "Muchos representantes todavía no se sentían cómodos viendo al cliente comprar sin ellos, aun con la comisión garantizada. Había que presentar la plataforma a los dos.",
            ],
            why: "La feria es agitada, y exigir un registro ahí no tendría sentido. El objetivo fue darse a conocer antes que captar cuentas.",
            figures: [
              {
                screen: "aquecimento",
                alt: "Story de Mercado Farma: La mayor feria del sector farmacéutico está llegando, con cuenta regresiva para el Encontro Farmarcas.",
                caption: "El calentamiento antes de la feria",
              },
            ],
          },
          {
            title: "Una ruta por los stands",
            body: [
              "Diseñé la Rota Mercado Farma, un recorrido con sellos por los stands de los laboratorios del grupo. La farmacia visitaría cada uno, escanearía el código QR en la webapp y juntaría sellos para cambiar por recompensas. La idea quedó en propuesta.",
            ],
            why: "Los laboratorios más pequeños disputaban la atención con los grandes, y muchas farmacias ya llegaban con el pedido listo. La ruta daría un motivo para visitarlos a todos.",
            figures: [
              {
                screen: "rota",
                alt: "Apertura de la propuesta de la Rota, con una carretera que pasa por las marcas de los laboratorios del grupo hasta el Encontro Farmarcas.",
                caption: "La propuesta de la Rota, junio de 2025",
              },
              {
                screen: "webapp",
                alt: "Webapp de la Rota en dos celulares: la entrada y la tarjeta de sellos con el botón Escanear código QR.",
                caption: "La webapp de la propuesta, con la tarjeta de sellos",
              },
            ],
          },
          {
            title: "Liveshop: vender entre una feria y otra",
            body: [
              "Ayudé a crear los liveshops: transmisiones en vivo con ofertas dentro de la propia plataforma. Lo hicimos con una empresa aliada de lives y el estudio de otra unidad del grupo.",
              "Quedé a cargo del service blueprint, los roles de cada uno, las metas, las métricas y toda la comunicación. El vendedor recibía un kit con enlace propio, para invitar a sus clientes y que la venta contara para su meta.",
              "El primer live vendió R$ 1 millón. El segundo, R$ 2 millones, y ese nivel se mantuvo. Después, Rodrigo Faro y Otaviano Costa ayudaron a ampliar el alcance.",
            ],
            why: "Las ferias tienen fecha. El live le daba a la farmacia un motivo para comprar en la plataforma entre una y otra.",
            layout: "duo",
            figures: [
              {
                screen: "live-ems",
                alt: "Pieza del liveshop del 15 de agosto, a las 10 h, con Rodrigo Faro y las marcas EMS, GrupoSC y Mercado Farma.",
                caption: "Agosto, con EMS",
              },
              {
                screen: "live-germed",
                alt: "Post que anuncia el liveshop de Mercado Farma con Germed, con las marcas lado a lado.",
                caption: "Octubre, con Germed",
              },
            ],
          },
          {
            title: "Un aviso para cada momento",
            body: [
              "La comunicación empezaba 30 días antes y seguía hasta que el live salía al aire, por email, WhatsApp y redes sociales. Cada mensaje tenía una sola tarea: contar, recordar, enseñar a entrar o llamar en el momento.",
            ],
            why: "La oferta solo valía en vivo. Quien perdía el horario perdía la compra.",
            layout: "strip",
            figures: [
              {
                screen: "live-convite",
                alt: "Email con la pregunta ¿Tu farmacia está lista para el futuro de las ventas?",
                caption:
                  "Dos semanas antes, un email para despertar la curiosidad",
              },
              {
                screen: "live-vespera",
                alt: "Mensaje de WhatsApp con la cuenta regresiva y el aviso Es mañana.",
                caption: "La víspera, el recordatorio en WhatsApp",
              },
              {
                screen: "live-hoje",
                alt: "Post con el aviso Es hoy, faltan 60 minutos.",
                caption: "Una hora antes, el post en Instagram",
              },
              {
                screen: "live-no-ar",
                alt: "Mensaje de WhatsApp del live con Germed, con el aviso Estamos en vivo.",
                caption: "Al aire, la llamada para entrar",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Acceso",
            text: "Registro abierto en la plataforma y compra unificada entre los laboratorios.",
          },
          {
            date: "Liveshops",
            text: "R$ 1 millón en la primera edición y R$ 2 millones en la segunda, nivel que se mantuvo.",
          },
          {
            date: "Contactos",
            text: "Base limpiada de a poco y segmentada, con el plan de CRM.",
          },
          {
            date: "Ferias",
            text: "Mercado Farma en las ferias, con objetivos, acciones y jornadas definidos.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Vincular cada pedido a su origen, incluso el que el representante cierra fuera de la plataforma. Así se puede saber cuántas farmacias no visitadas empezaron a comprar y cuándo volver a hablar con cada una.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Growth y diseño se deciden juntos",
            body: "Entender métricas y negocio me llevó a la conversación donde se decide el producto.",
          },
          {
            title: "Digital y presencial son la misma jornada",
            body: "La plataforma crece cuando ayuda al representante, en vez de intentar ocupar su lugar.",
          },
        ],
      },
    },
  },
};

export default story;
