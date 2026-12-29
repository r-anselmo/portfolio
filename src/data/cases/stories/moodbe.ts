import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "moodbe",
  cover: "encontros.webp",
  screens: {
    "matriz-csd": {
      file: "matriz-csd.webp",
      width: 2864,
      height: 1206,
      frame: "plain",
      mobile: { file: "matriz-csd-m.webp", width: 1910, height: 2322 },
    },
    "analise-cadastro": {
      file: "analise-cadastro.webp",
      width: 2452,
      height: 2452,
      frame: "plain",
      mobile: { file: "analise-cadastro-m.webp", width: 1140, height: 1470 },
    },
    habitos: {
      file: "habitos.webp",
      width: 1170,
      height: 2532,
    },
    encontros: {
      file: "encontros.webp",
      width: 1170,
      height: 2532,
    },
    "meus-encontros": {
      file: "meus-encontros.webp",
      width: 1170,
      height: 2532,
    },
    confirmado: {
      file: "confirmado.webp",
      width: 1170,
      height: 2532,
    },
    cancelar: {
      file: "cancelar.webp",
      width: 1170,
      height: 2532,
    },
    interessados: {
      file: "interessados.webp",
      width: 1170,
      height: 2456,
    },
    conversa: {
      file: "conversa.webp",
      width: 1170,
      height: 2532,
    },
    criar: {
      file: "criar.webp",
      width: 1170,
      height: 2532,
    },
    mensagem: {
      file: "mensagem.webp",
      width: 1170,
      height: 2532,
    },
    "escolha-antes": {
      file: "escolha-antes.webp",
      width: 738,
      height: 1600,
    },
    objetivo: {
      file: "objetivo.webp",
      width: 1170,
      height: 2532,
    },
  },
  content: {
    pt: {
      product: "MoodBe",
      status: "Lançado",
      title: "Um app de encontros que termina fora do app",
      summary:
        "No MoodBe, o convite vem antes da conversa: alguém propõe um lugar, um dia e um clima, e quem gosta da ideia demonstra interesse. Entrevistas nos Estados Unidos e no Brasil mudaram a forma de apresentar os encontros e colocaram a segurança no centro.",
      facts: [
        {
          label: "Papel",
          value: "Pesquisa e UX/UI",
        },
        {
          label: "Período",
          value: "Set 2024 – jan 2025",
        },
        {
          label: "Plataforma",
          value: "Aplicativo",
        },
        {
          label: "Setor",
          value: "Relacionamentos",
        },
      ],
      hero: [
        {
          screen: "habitos",
          alt: "Cadastro com perguntas sobre bebida, cigarro e exercício.",
          caption: "Cadastro",
        },
        {
          screen: "encontros",
          alt: "Convite para um encontro com foto do lugar, da pessoa, data e botão de interesse.",
          caption: "Convites",
        },
        {
          screen: "meus-encontros",
          alt: "Lista de encontros ativos, com interesse e passados.",
          caption: "Meus encontros",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Os aplicativos de encontro são bons em juntar perfis e ruins em tirar as pessoas do sofá. Sobra opção, falta tempo, e a conversa esfria antes de virar encontro.",
          "O MoodBe foi criado por sócios que amam viajar e conhecer pessoas, e nasceu para funcionar em mais de um país. Cuidei da pesquisa e do design quase inteiros, com apoio do time em alguns detalhes.",
          "A primeira versão do MoodBe apostava no lugar. Nas entrevistas, as pessoas sentiam falta de outra coisa:",
        ],
        closing:
          "“Se é mesmo um app de encontros, você quer ver quem é a pessoa.”",
      },
      bet: {
        title: "A aposta",
        statement:
          "Acreditamos que mais encontros vão acontecer se a pessoa conhecer primeiro quem convida e só depois decidir sobre o lugar. Saberemos que é verdade quando mais demonstrações de interesse virarem encontros confirmados.",
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Ouvir em dois países",
            body: "Entrevistamos pessoas nos Estados Unidos e no Brasil: onde paravam, o que esperavam ver e o que faria alguém desistir de um encontro.",
          },
          {
            title: "Ligar ao comportamento",
            body: "Agrupei as dores por padrões conhecidos: excesso de escolha, medo de perder algo melhor e paralisia na hora de decidir.",
          },
          {
            title: "Redesenhar o fluxo",
            body: "Refiz o caminho do cadastro ao encontro confirmado, pedindo cada informação no momento em que ela ajuda.",
          },
        ],
        figures: [
          {
            screen: "matriz-csd",
            alt: "Quadro com três colunas: certezas, suposições e dúvidas sobre o app, com um cartão para cada hipótese.",
            caption:
              "O que era certeza, suposição ou dúvida, em um quadro atualizado ao longo da pesquisa",
          },
          {
            screen: "analise-cadastro",
            alt: "Trecho do quadro: telas do cadastro ligadas por setas, a descrição do problema e os vieses cognitivos envolvidos.",
            caption:
              "A análise do cadastro, tela a tela, com o que trava a decisão",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Primeiro olhar, depois convidar",
            body: [
              "Para entender o app, me cadastrei nele e analisei cada tela. Logo depois do perfil, uma janela obrigava a escolher entre achar ou criar um encontro. Em seguida vinha um filtro com 12 tipos de encontro. A pessoa decidia tudo isso antes de ver o primeiro convite.",
              "No novo desenho, ela entra direto nos convites perto dela, e criar um encontro vem depois. A localização, que era opcional, passou a ser pedida cedo, com o motivo explicado na tela.",
            ],
            why: "Ninguém sabe que convite quer fazer antes de ver alguns. E, sem a localização, o app podia parecer vazio.",
            figures: [
              {
                screen: "escolha-antes",
                alt: "App original: uma janela pede para escolher entre Find a Date e Create a Date, sobre a tela de preferências.",
                caption: "Antes: escolher sem conhecer o app",
              },
              {
                screen: "encontros",
                alt: "Convite em destaque com o lugar e a pessoa que convida.",
                caption: "Depois: direto nos convites por perto",
              },
            ],
          },
          {
            title: "Um perfil que não começa em branco",
            body: [
              "Em vez de pedir um texto sobre si, o cadastro pergunta hábitos e interesses, com respostas de um toque. Eles guiam a bio, e dá para pular.",
            ],
            why: "Escrever sobre si mesmo é difícil. Responder se você bebe ou se faz exercício é fácil, e diz bastante.",
            figures: [
              {
                screen: "habitos",
                alt: "Perguntas de hábitos com opções prontas e botão para pular.",
                caption: "Hábitos em um toque",
              },
            ],
          },
          {
            title: "O encontro some depois de confirmado",
            body: [
              "Um convite aberto conta a estranhos onde e quando você vai estar. Nos Estados Unidos, as mulheres foram as que mais se preocuparam. No Brasil, a preocupação foi ainda maior, e não só delas.",
              "Criamos uma regra: quando o encontro é confirmado com alguém, ele sai da busca, e ninguém mais vê quem vai nem onde. O cadastro passou a verificar o telefone, e “não me senti seguro” virou um motivo para cancelar.",
            ],
            why: "Ninguém marca um encontro se o próprio app parece um risco.",
            figures: [
              {
                screen: "confirmado",
                alt: "Encontro confirmado com uma pessoa, com botões para cancelar e conversar.",
                caption: "Encontro confirmado",
              },
              {
                screen: "cancelar",
                alt: "Motivos para cancelar o encontro, entre eles não se sentir seguro.",
                caption: "Cancelar por segurança",
              },
            ],
          },
          {
            title: "Escolher com quem, depois conversar",
            body: [
              "Quem criou o convite vê todos os interessados, abre cada perfil e confirma uma pessoa. Só então a conversa começa, com uma pessoa por vez. Para falar com outra, é preciso cancelar a primeira.",
            ],
            why: "A conversa existe para o encontro acontecer. E saber quem vem dá segurança para os dois lados.",
            figures: [
              {
                screen: "interessados",
                alt: "Lista com cinco pessoas interessadas e acesso ao perfil de cada uma.",
                caption: "Quem se interessou",
              },
              {
                screen: "conversa",
                alt: "Conversa aberta com a pessoa confirmada, com lugar, dia e hora no topo.",
                caption: "A conversa, já com o encontro no topo",
              },
            ],
          },
          {
            title: "Combinar o que costuma ficar no ar",
            body: [
              "Quem convida define lugar, dia, período e quem paga, ou deixa para decidir depois. Quem se interessa pode mandar uma mensagem curta junto.",
            ],
            why: "Cada dúvida resolvida antes é um motivo a menos para desistir.",
            figures: [
              {
                screen: "criar",
                alt: "Criação de encontro com lugar, data, período e quem paga.",
                caption: "Criar o convite",
              },
              {
                screen: "mensagem",
                alt: "Mensagem de interesse com opção de enviar sem texto.",
                caption: "Demonstrar interesse",
              },
            ],
          },
          {
            title: "Uma página para saber quem viria",
            body: [
              "Nas entrevistas, muita gente via o MoodBe como um app para algo casual, e não para quem procura um encontro. Antes do lançamento, preparamos uma landing page para captar interessados e perguntar o que eles buscavam.",
            ],
            why: "Se a procura fosse mesmo por algo casual, isso podia jogar a favor: abrir um mercado próprio, em vez de disputar o do Tinder.",
            figures: [
              {
                screen: "objetivo",
                alt: "Pergunta sobre o que a pessoa procura, de relacionamento longo a encontros casuais.",
                caption: "O app faz a mesma pergunta no cadastro",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Lançado",
            text: "App lançado a partir do design que entregamos.",
          },
          {
            date: "Pesquisa",
            text: "Entrevistas nos Estados Unidos e no Brasil, e landing page preparada para conhecer o público.",
          },
          {
            date: "Interface",
            text: "Cadastro, convites, criação de encontro, interesse e My Dates redesenhados.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Colocar a landing page no ar, para confirmar se o público quer mesmo algo casual. Depois, medir, de cada dez pessoas que se cadastram, quantas demonstram interesse no primeiro dia, quantas confirmam e, principalmente, quantas voltam para dizer que o encontro aconteceu.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Um app internacional se desenha país a país",
            body: "Conversar com pessoas nos Estados Unidos e no Brasil mostrou que o mesmo convite não é recebido do mesmo jeito. O que preocupava lá preocupava ainda mais aqui, e mais gente. A vontade de conhecer pessoas viaja bem. A confiança precisa ser construída em cada lugar.",
          },
          {
            title: "O fundador não é o usuário",
            body: "Para quem ama viajar, encontrar um desconhecido é aventura. Para muita gente que entrevistamos, era primeiro uma preocupação. O design precisou atender aos dois.",
          },
        ],
      },
    },
    en: {
      product: "MoodBe",
      status: "Launched",
      title: "A dating app that ends outside the app",
      summary:
        "On MoodBe, the invitation comes before the chat: someone suggests a place, a day and a mood, and whoever likes the idea shows interest. Interviews in the United States and Brazil changed how dates are presented and put safety at the center.",
      facts: [
        {
          label: "Role",
          value: "Research and UX/UI",
        },
        {
          label: "Period",
          value: "Sep 2024 – Jan 2025",
        },
        {
          label: "Platform",
          value: "Mobile app",
        },
        {
          label: "Industry",
          value: "Dating",
        },
      ],
      hero: [
        {
          screen: "habitos",
          alt: "Sign-up with questions about drinking, smoking and exercise.",
          caption: "Sign-up",
        },
        {
          screen: "encontros",
          alt: "Date invitation with photos of the place and person, date and an interest button.",
          caption: "Invitations",
        },
        {
          screen: "meus-encontros",
          alt: "List of active, interested and past dates.",
          caption: "My dates",
        },
      ],
      context: {
        title: "The context",
        body: [
          "Dating apps are good at gathering profiles and bad at getting people off the couch. There are too many options, too little time, and the chat cools down before it becomes a date.",
          "MoodBe was created by partners who love to travel and meet people, and it was born to work in more than one country. I handled nearly all of the research and design, with support from the team on some details.",
          "The first version of MoodBe bet on the place. In interviews, people were missing something else:",
        ],
        closing:
          "“If it's truly like a dating app you wanna see who the person is.”",
      },
      bet: {
        title: "The bet",
        statement:
          "We believe more dates will happen if people first get to know who is inviting and only then decide about the place. We'll know it's true when more shows of interest become confirmed dates.",
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Listening in two countries",
            body: "We interviewed people in the United States and Brazil: where they stopped, what they expected to see and what would make someone give up on a date.",
          },
          {
            title: "Connect to behavior",
            body: "I grouped the pain points by known patterns: choice overload, fear of missing out and paralysis when deciding.",
          },
          {
            title: "Redesign the flow",
            body: "I rebuilt the path from sign-up to confirmed date, asking for each piece of information when it helps.",
          },
        ],
        figures: [
          {
            screen: "matriz-csd",
            alt: "Board with three columns: certainties, suppositions and doubts about the app, with a card for each hypothesis.",
            caption:
              "What was certain, assumed or in doubt, on a board updated throughout the research",
          },
          {
            screen: "analise-cadastro",
            alt: "Part of the board: sign-up screens linked by arrows, the problem description and the cognitive biases involved.",
            caption:
              "The sign-up analysis, screen by screen, with what holds back the decision",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Browse first, invite later",
            body: [
              "To understand the app, I signed up and analyzed every screen. Right after the profile, a window forced a choice between finding or creating a date. Then came a filter with 12 types of date. People had to decide all of that before seeing the first invitation.",
              "In the new design, they go straight to invitations nearby, and creating a date comes later. Location, once optional, is now asked for early, with the reason explained on screen.",
            ],
            why: "Nobody knows what invitation to make before seeing a few. And without a location, the app could look empty.",
            figures: [
              {
                screen: "escolha-antes",
                alt: "Original app: a window asks people to choose between Find a Date and Create a Date, over the preferences screen.",
                caption: "Before: choosing without knowing the app",
              },
              {
                screen: "encontros",
                alt: "Featured invitation with the place and the person inviting.",
                caption: "After: straight to invitations nearby",
              },
            ],
          },
          {
            title: "A profile that doesn't start blank",
            body: [
              "Instead of asking for a text about yourself, sign-up asks about habits and interests with one-tap answers. They guide the bio, and people can skip.",
            ],
            why: "Writing about yourself is hard. Saying whether you drink or exercise is easy, and tells a lot.",
            figures: [
              {
                screen: "habitos",
                alt: "Habit questions with ready options and a skip button.",
                caption: "Habits in one tap",
              },
            ],
          },
          {
            title: "The date disappears once confirmed",
            body: [
              "An open invitation tells strangers where and when you will be. In the United States, women were the most worried. In Brazil the concern was even greater, and not only among women.",
              "We created a rule: once a date is confirmed with someone, it leaves the search, and nobody else sees who is going or where. Sign-up now verifies the phone number, and “didn't feel safe” became a reason to cancel.",
            ],
            why: "Nobody sets up a date if the app itself feels like a risk.",
            figures: [
              {
                screen: "confirmado",
                alt: "Date confirmed with one person, with buttons to cancel and chat.",
                caption: "Confirmed date",
              },
              {
                screen: "cancelar",
                alt: "Reasons to cancel the date, including not feeling safe.",
                caption: "Cancel for safety",
              },
            ],
          },
          {
            title: "Choose who, then chat",
            body: [
              "Whoever created the invitation sees everyone interested, opens each profile and confirms one person. Only then does the chat start, one person at a time. To talk to someone else, they have to cancel the first.",
            ],
            why: "The chat exists to make the date happen. And knowing who is coming reassures both sides.",
            figures: [
              {
                screen: "interessados",
                alt: "List of five interested people with access to each profile.",
                caption: "Who's interested",
              },
              {
                screen: "conversa",
                alt: "Chat with the confirmed person, with place, day and time at the top.",
                caption: "The chat, with the date at the top",
              },
            ],
          },
          {
            title: "Settle what usually stays unsaid",
            body: [
              "Whoever invites sets the place, day, time and who pays, or leaves it for later. Whoever is interested can send a short message along.",
            ],
            why: "Every doubt settled in advance is one less reason to give up.",
            figures: [
              {
                screen: "criar",
                alt: "Creating a date with place, day, time and who pays.",
                caption: "Create the invitation",
              },
              {
                screen: "mensagem",
                alt: "Interest message with the option to send without text.",
                caption: "Show interest",
              },
            ],
          },
          {
            title: "A page to learn who would come",
            body: [
              "In interviews, many people saw MoodBe as an app for something casual, not for those looking for a date. Before the launch, we prepared a landing page to capture leads and ask what they were looking for.",
            ],
            why: "If the demand really was for something casual, that could work in our favor: opening a market of its own instead of fighting over Tinder's.",
            figures: [
              {
                screen: "objetivo",
                alt: "Question about what the person is looking for, from a long-term relationship to casual dates.",
                caption: "The app asks the same question at sign-up",
              },
            ],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Launched",
            text: "App launched from the design we delivered.",
          },
          {
            date: "Research",
            text: "Interviews in the United States and Brazil, and a landing page prepared to get to know the audience.",
          },
          {
            date: "Interface",
            text: "Sign-up, invitations, date creation, interest and My Dates redesigned.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Put the landing page live, to confirm whether the audience really wants something casual. Then measure, out of every ten people who sign up, how many show interest on the first day, how many confirm and, above all, how many come back to say the date happened.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "An international app is designed country by country",
            body: "Talking to people in the United States and Brazil showed that the same invitation isn't received the same way. What worried people in the US worried even more people in Brazil, and more deeply. The wish to meet people travels well. Trust has to be built in each place.",
          },
          {
            title: "The founder is not the user",
            body: "For someone who loves to travel, meeting a stranger is an adventure. For many of the people we interviewed, it was a concern first. The design had to work for both.",
          },
        ],
      },
    },
    es: {
      product: "MoodBe",
      status: "Lanzada",
      title: "Una app de citas que termina fuera de la app",
      summary:
        "En MoodBe, la invitación viene antes de la conversación: alguien propone un lugar, un día y un ambiente, y a quien le gusta la idea muestra interés. Entrevistas en Estados Unidos y Brasil cambiaron la forma de presentar las citas y pusieron la seguridad en el centro.",
      facts: [
        {
          label: "Rol",
          value: "Investigación y UX/UI",
        },
        {
          label: "Período",
          value: "Sep 2024 – ene 2025",
        },
        {
          label: "Plataforma",
          value: "Aplicación móvil",
        },
        {
          label: "Sector",
          value: "Relaciones",
        },
      ],
      hero: [
        {
          screen: "habitos",
          alt: "Registro con preguntas sobre bebida, cigarrillo y ejercicio.",
          caption: "Registro",
        },
        {
          screen: "encontros",
          alt: "Invitación a una cita con foto del lugar, de la persona, fecha y botón de interés.",
          caption: "Invitaciones",
        },
        {
          screen: "meus-encontros",
          alt: "Lista de citas activas, con interés y pasadas.",
          caption: "Mis citas",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Las apps de citas son buenas para juntar perfiles y malas para sacar a la gente del sofá. Sobran opciones, falta tiempo, y la conversación se enfría antes de volverse cita.",
          "MoodBe fue creada por socios que aman viajar y conocer gente, y nació para funcionar en más de un país. Me encargué de casi toda la investigación y el diseño, con apoyo del equipo en algunos detalles.",
          "La primera versión de MoodBe apostaba por el lugar. En las entrevistas, a las personas les faltaba otra cosa:",
        ],
        closing:
          "“Si de verdad es una app de citas, quieres ver quién es la persona.”",
      },
      bet: {
        title: "La apuesta",
        statement:
          "Creemos que ocurrirán más citas si la persona conoce primero a quien invita y solo después decide sobre el lugar. Sabremos que es cierto cuando más muestras de interés se vuelvan citas confirmadas.",
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Escuchar en dos países",
            body: "Entrevistamos a personas en Estados Unidos y Brasil: dónde se detenían, qué esperaban ver y qué haría que alguien desistiera de una cita.",
          },
          {
            title: "Conectar con el comportamiento",
            body: "Agrupé los dolores por patrones conocidos: exceso de opciones, miedo a perderse algo mejor y parálisis al decidir.",
          },
          {
            title: "Rediseñar el flujo",
            body: "Rehíce el camino del registro a la cita confirmada, pidiendo cada dato en el momento en que ayuda.",
          },
        ],
        figures: [
          {
            screen: "matriz-csd",
            alt: "Tablero con tres columnas: certezas, suposiciones y dudas sobre la app, con una tarjeta para cada hipótesis.",
            caption:
              "Lo que era certeza, suposición o duda, en un tablero actualizado a lo largo de la investigación",
          },
          {
            screen: "analise-cadastro",
            alt: "Parte del tablero: pantallas del registro unidas por flechas, la descripción del problema y los sesgos cognitivos.",
            caption:
              "El análisis del registro, pantalla por pantalla, con lo que frena la decisión",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Primero mirar, después invitar",
            body: [
              "Para entender la app, me registré en ella y analicé cada pantalla. Justo después del perfil, una ventana obligaba a elegir entre encontrar o crear una cita. Enseguida venía un filtro con 12 tipos de cita. La persona decidía todo eso antes de ver la primera invitación.",
              "En el nuevo diseño, entra directo a las invitaciones cercanas, y crear una cita viene después. La ubicación, que era opcional, ahora se pide temprano, con el motivo explicado en la pantalla.",
            ],
            why: "Nadie sabe qué invitación quiere hacer antes de ver algunas. Y, sin la ubicación, la app podía parecer vacía.",
            figures: [
              {
                screen: "escolha-antes",
                alt: "App original: una ventana pide elegir entre Find a Date y Create a Date, sobre la pantalla de preferencias.",
                caption: "Antes: elegir sin conocer la app",
              },
              {
                screen: "encontros",
                alt: "Invitación destacada con el lugar y la persona que invita.",
                caption: "Después: directo a las invitaciones cercanas",
              },
            ],
          },
          {
            title: "Un perfil que no empieza en blanco",
            body: [
              "En vez de pedir un texto sobre uno mismo, el registro pregunta hábitos e intereses, con respuestas de un toque. Guían la bio, y se puede omitir.",
            ],
            why: "Escribir sobre uno mismo es difícil. Responder si bebes o haces ejercicio es fácil, y dice bastante.",
            figures: [
              {
                screen: "habitos",
                alt: "Preguntas de hábitos con opciones listas y botón para omitir.",
                caption: "Hábitos en un toque",
              },
            ],
          },
          {
            title: "La cita desaparece al confirmarse",
            body: [
              "Una invitación abierta les cuenta a desconocidos dónde y cuándo vas a estar. En Estados Unidos, las mujeres fueron las más preocupadas. En Brasil la preocupación fue aún mayor, y no solo de ellas.",
              "Creamos una regla: cuando la cita se confirma con alguien, sale de la búsqueda, y nadie más ve quién va ni dónde. El registro pasó a verificar el teléfono, y “no me sentí seguro” se volvió un motivo para cancelar.",
            ],
            why: "Nadie acuerda una cita si la propia app parece un riesgo.",
            figures: [
              {
                screen: "confirmado",
                alt: "Cita confirmada con una persona, con botones para cancelar y conversar.",
                caption: "Cita confirmada",
              },
              {
                screen: "cancelar",
                alt: "Motivos para cancelar la cita, entre ellos no sentirse seguro.",
                caption: "Cancelar por seguridad",
              },
            ],
          },
          {
            title: "Elegir con quién, después conversar",
            body: [
              "Quien creó la invitación ve a todos los interesados, abre cada perfil y confirma a una persona. Recién ahí empieza la conversación, con una persona por vez. Para hablar con otra, hay que cancelar la primera.",
            ],
            why: "La conversación existe para que la cita ocurra. Y saber quién viene da seguridad a ambos lados.",
            figures: [
              {
                screen: "interessados",
                alt: "Lista con cinco personas interesadas y acceso a cada perfil.",
                caption: "Quién se interesó",
              },
              {
                screen: "conversa",
                alt: "Conversación con la persona confirmada, con lugar, día y hora arriba.",
                caption: "La conversación, con la cita arriba",
              },
            ],
          },
          {
            title: "Acordar lo que suele quedar en el aire",
            body: [
              "Quien invita define lugar, día, horario y quién paga, o lo deja para después. Quien se interesa puede mandar un mensaje corto.",
            ],
            why: "Cada duda resuelta antes es un motivo menos para desistir.",
            figures: [
              {
                screen: "criar",
                alt: "Creación de cita con lugar, fecha, horario y quién paga.",
                caption: "Crear la invitación",
              },
              {
                screen: "mensagem",
                alt: "Mensaje de interés con opción de enviar sin texto.",
                caption: "Mostrar interés",
              },
            ],
          },
          {
            title: "Una página para saber quién vendría",
            body: [
              "En las entrevistas, mucha gente veía MoodBe como una app para algo casual, y no para quien busca una cita. Antes del lanzamiento, preparamos una landing page para captar interesados y preguntarles qué buscaban.",
            ],
            why: "Si la demanda era realmente por algo casual, eso podía jugar a favor: abrir un mercado propio, en vez de disputar el de Tinder.",
            figures: [
              {
                screen: "objetivo",
                alt: "Pregunta sobre qué busca la persona, de una relación larga a citas casuales.",
                caption: "La app hace la misma pregunta en el registro",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Lanzada",
            text: "App lanzada a partir del diseño que entregamos.",
          },
          {
            date: "Investigación",
            text: "Entrevistas en Estados Unidos y Brasil, y landing page preparada para conocer al público.",
          },
          {
            date: "Interfaz",
            text: "Registro, invitaciones, creación de cita, interés y My Dates rediseñados.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Poner la landing page en línea, para confirmar si el público realmente quiere algo casual. Después, medir, de cada diez personas que se registran, cuántas muestran interés el primer día, cuántas confirman y, sobre todo, cuántas vuelven para decir que la cita ocurrió.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Una app internacional se diseña país por país",
            body: "Conversar con personas en Estados Unidos y en Brasil mostró que la misma invitación no se recibe igual. Lo que preocupaba allá preocupaba aún más en Brasil, y a más gente. Las ganas de conocer personas viajan bien. La confianza hay que construirla en cada lugar.",
          },
          {
            title: "El fundador no es el usuario",
            body: "Para quien ama viajar, encontrarse con un desconocido es una aventura. Para mucha de la gente que entrevistamos, era primero una preocupación. El diseño tuvo que servir a ambos.",
          },
        ],
      },
    },
  },
};

export default story;
