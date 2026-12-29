import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "mydose-dose-scale",
  cover: "exemplo.jpg",
  screens: {
    "jornada-de-entrada": {
      file: "jornada-de-entrada.webp",
      width: 2848,
      height: 920,
      frame: "plain",
      mobile: { file: "jornada-de-entrada-m.webp", width: 920, height: 264 },
    },
    "sono-antes": {
      file: "sono-antes.webp",
      width: 2400,
      height: 580,
      frame: "plain",
      mobile: { file: "sono-antes-m.webp", width: 1060, height: 650 },
    },
    "sono-depois": {
      file: "sono-depois.webp",
      width: 2400,
      height: 580,
      frame: "plain",
      mobile: { file: "sono-depois-m.webp", width: 1060, height: 650 },
    },
    vitrine: {
      file: "vitrine.jpg",
      width: 780,
      height: 1688,
    },
    exemplo: {
      file: "exemplo.jpg",
      width: 780,
      height: 1688,
    },
    modos: {
      file: "modos.jpg",
      width: 780,
      height: 1688,
    },
    revisar: {
      file: "revisar.jpg",
      width: 780,
      height: 1688,
    },
    pilha: {
      file: "pilha.jpg",
      width: 728,
      height: 1550,
    },
    "conversa-do-post": {
      file: "conversa-do-post.jpg",
      width: 728,
      height: 1550,
    },
    "nova-conta": {
      file: "nova-conta.jpg",
      width: 728,
      height: 1550,
    },
  },
  content: {
    pt: {
      product: "Dose Scale",
      status: "No ar",
      title: "O marketing de quem cuida de gente, em uma conversa",
      summary:
        "O Dose é uma IA de marketing para profissionais de saúde. Nasceu fora do time de produto, criada com IA por growth e vendas: vendia, mas muita gente cancelava. Eu era Product Designer no Dose Habits quando nos chamaram para salvar o produto. Entrei em outubro, com ele no ar, e o redesenhei em torno de uma conversa: a primeira fase chegou a todas as contas em dezembro.",
      facts: [
        {
          label: "Papel",
          value: "Produto, UX/UI e growth",
        },
        {
          label: "Período",
          value: "Out 2026 – hoje",
        },
        {
          label: "Plataforma",
          value: "Web, celular primeiro",
        },
        {
          label: "Leitura",
          value: "6 minutos",
        },
      ],
      hero: [
        {
          screen: "vitrine",
          alt: "Vitrine do Dose no celular, com exemplos de carrosséis de nutrição.",
          caption: "Vitrine",
        },
        {
          screen: "exemplo",
          alt: "Exemplo de carrossel aberto, com o botão Quero um assim.",
          caption: "Exemplo",
        },
        {
          screen: "pilha",
          alt: "Sugestões em pilha, com botões para guardar, recusar, aprovar e editar.",
          caption: "Sugestões",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "O Dose começou como um desdobramento do Dose Habits, a plataforma da MyDOSE para clínicas e comunidades de saúde. Os clientes do Habits cuidavam bem de quem já tinham, mas não conseguiam fazer o próprio marketing nem atrair novos pacientes e membros.",
          "O time de growth e vendas viu essa janela. Com IA, criou o produto, colocou no ar e começou a vender, sem passar pelo time de produto, onde eu atuava. O desenvolvimento só dava apoio em emergências. A demanda era real, só que, antes de entrarmos, o cancelamento passava de 80% e ficou difícil melhorar o que já estava na rua. Foi aí que entramos de vez, só eu e um desenvolvedor, com a missão de salvar o Dose.",
          "A função principal era criar mídia com IA, e era nela que o produto mais falhava. A arte perdia para o que o ChatGPT e outras IAs faziam de graça, o custo de IA não fechava e o primeiro resultado demorava. Ainda em novembro, a primeira sugestão levava 5,5 minutos, na mediana.",
          "Do outro lado estavam nutricionistas, médicas, psicólogas e fisioterapeutas, no celular, entre um atendimento e outro, sem saber direito o que postar e com receio de errar perante o conselho da profissão. Os dados mostraram o tamanho do problema:",
        ],
        stats: [
          {
            value: "56 de 59",
            label: "contas pagantes compraram sem ter feito um único pedido",
          },
          {
            value: "2 de 36",
            label: "pagantes postaram em pelo menos 3 das 4 primeiras semanas",
          },
          {
            value: "28% × 6%",
            label:
              "voltavam na quarta semana: quem criou uma peça própria na primeira, contra quem não criou",
          },
        ],
        statsNote:
          "Banco de produção: 14 dias até 26 de novembro (tempo da primeira sugestão), 25 de novembro e 2 de dezembro de 2026.",
        closing:
          "Vender mais rápido só traria mais gente para ir embora. O crescimento estava em fazer a pessoa voltar e postar de novo.",
      },
      bet: {
        title: "A aposta",
        statement:
          "Acreditamos que mais profissionais vão postar toda semana se virem uma peça com a cara delas já na primeira visita. Saberemos que é verdade quando elas voltarem e postarem de novo na semana seguinte.",
        note: "Os 28% contra 6% mostram uma relação, e não provam a causa. Por isso são o ponto de partida da aposta, e o retorno semanal é a medida dela.",
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Outubro: entender o que existia",
            body: "Estudamos ao mesmo tempo as telas, o código e o caminho de cada pedido dentro da IA. A arquitetura da informação era confusa: o produto tinha crescido por camadas, com 13 desenhos de abas e 10 de filtro.",
          },
          {
            title: "Melhorar sem parar",
            body: "O Dose tinha clientes e a pressão era por resultado. Enquanto estudávamos, já mexíamos no que estava no ar: um teste de entrada, os avisos de crédito, as sugestões e a publicação no Instagram.",
          },
          {
            title: "Novembro: a entrada",
            body: "Percorri o caminho de uma conta nova: nove telas, quatro etapas obrigatórias e uma espera de 40 segundos que não montava nada, tudo para terminar num chat vazio. Refizemos esse começo com o Instagram dela como ponto de partida.",
          },
          {
            title: "A arte",
            body: "Fomos atrás do que deixava a criação lenta e cara. Boa parte do tempo estava na revisão automática, que redesenhava quase tudo. Separar o rápido do revisado mudou a espera e o custo.",
          },
          {
            title: "O produto inteiro",
            body: "Remendar já não bastava. Desenhei tudo de novo num protótipo navegável único, estudando como as pessoas já pedem no ChatGPT, escolhem no Tinder e partem de um modelo no CapCut.",
          },
          {
            title: "Dezembro: no ar",
            body: "O protótipo virou a referência do código. Entregamos por partes, com teste em celular e computador e revisão antes de cada publicação.",
          },
        ],
        figures: [
          {
            screen: "jornada-de-entrada",
            alt: "Fluxograma do anúncio ao primeiro resultado: Instagram, cadastro, quatro perguntas e os primeiros posts.",
            caption: "A entrada que desenhamos, do anúncio aos primeiros posts",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Um reembolso mudou a criação das artes",
            body: [
              "Um cliente pagou o plano anual e pediu o dinheiro de volta dois dias depois. Refizemos o caminho dele passo a passo: nenhuma falha técnica, seis de produto. Ele tinha enviado um carrossel pronto para publicar, e o Dose criou outro no lugar.",
              "Agora, as imagens que a pessoa manda prontas são a peça. E ela escolhe o ritmo: Normal, que entrega rápido, ou Qualidade, que revisa a arte antes de mostrar.",
              "No nosso teste, o Normal foi cerca de seis vezes mais rápido e custou metade. De lá para cá, ele melhorou bastante. Quem quer mais cuidado pede a revisão com um toque, com a arte já pronta.",
            ],
            why: "A revisão redesenhava 99% dos carrosséis, e um de seis telas levava cerca de 8 minutos só de arte.",
            figures: [
              {
                screen: "modos",
                alt: "Menu com os modos Normal, em cerca de 2 minutos, e Qualidade, em cerca de 4.",
                caption: "Normal ou Qualidade, com o tempo de cada um",
              },
              {
                screen: "revisar",
                alt: "Arte pronta no chat, com Agendar e, abaixo, Revisar com Qualidade.",
                caption: "A revisão a um toque, com a arte pronta",
              },
            ],
          },
          {
            title: "Um time de agentes virou um Dose só",
            body: [
              "O Dose nasceu como um time de agentes: um escrevia roteiro, outro criava arte, outro cuidava do marketing. Todos falavam no mesmo chat. A pessoa pedia uma coisa, o agente de marketing entendia outra, e o de arte só seguia depois do roteiro. Ela ficava presa no meio.",
              "Juntamos tudo em um Dose só, que aprende e lembra. Por trás, um modelo orquestra: entende o pedido e aciona a IA ou a área certa, sem perder o contexto. Se é vídeo, pergunta se ela já gravou ou quer um roteiro. Se é uma página, leva para Páginas. Esse papel começou com o Claude Opus e hoje é do Gemini: conseguimos créditos no programa de startups do Google e aproveitamos para testar a troca.",
              "Também testamos o contrário: mais cara de sistema e menos chat, para um caminho mais linear. Mostramos a algumas pessoas do time, e ninguém gostou. Voltamos à conversa e ampliamos o que ela entende. Hoje, cada post guarda a sua: dias depois, basta tocar nele no calendário e pedir a mudança.",
            ],
            why: "Pedir em uma frase é mais natural do que aprender um sistema novo. Quem organiza o trabalho entre as IAs é o Dose, não a pessoa.",
            figures: [
              {
                screen: "conversa-do-post",
                alt: "Conversa de um post agendado para hoje às 19h, com o campo Peça uma mudança.",
                caption: "Protótipo: a conversa de um post já agendado",
              },
            ],
          },
          {
            title: "O pedido manda, não o template",
            body: [
              "Antes, os times de marketing e vendas tinham criado templates para ganhar qualidade e velocidade. Eles viraram um emaranhado de regras fixas no código. Conta de nutricionista pedia mesa de madeira e comida, até em um post sobre sono. Texto e imagem eram gerados separados e colados no lugar marcado, então saía texto sem contraste ou por cima do rosto.",
              "Apagamos os templates. Agora o pedido vai para o modelo de imagem, o Nano Banana ou o GPT Image, junto com a identidade visual e as regras de marca de quem pediu. A arte nasce inteira, com texto e imagem pensados juntos.",
            ],
            why: "Quem sabe o assunto do post é quem pede. A profissão ajuda a entender o pedido, mas não decide a imagem.",
            figures: [
              {
                screen: "sono-antes",
                alt: "Carrossel sobre sono, antes: cinco telas escuras, todas com comida sobre mesa de madeira.",
                caption:
                  "Antes: um post sobre sono, com comida em todas as telas",
              },
              {
                screen: "sono-depois",
                alt: "O mesmo carrossel, depois: cama, despertador, celular na cabeceira, jantar leve e uma consulta.",
                caption:
                  "Depois, com os mesmos textos: cada imagem mostra o que a tela diz",
              },
            ],
          },
          {
            title: "O exemplo vem antes da página em branco",
            body: [
              "Sem os templates, apareceu outra dificuldade: muita gente não sabia o que pedir. Trouxemos os modelos de volta, agora como exemplos. O Início mostra peças por profissão, e “Quero um assim” abre a conversa com aquela referência.",
              "O exemplo entra só como inspiração. O pedido, a identidade visual e as regras de marca continuam no comando.",
            ],
            why: "Reconhecer algo de que gosta é mais fácil do que descrever do zero.",
            figures: [
              {
                screen: "vitrine",
                alt: "Vitrine com filtro por área: Nutrição, Medicina e outras.",
                caption: "No ar: a vitrine, com filtro por área",
              },
              {
                screen: "exemplo",
                alt: "Carrossel O que comer antes do treino, com o botão Quero um assim.",
                caption: "No ar: um exemplo aberto",
              },
            ],
          },
          {
            title: "50 posts prontos para aprovar",
            body: [
              "O plano anual incluía 50 posts, mas eles chegavam como ideias em texto, no calendário, e a pessoa nem sempre percebia. Para transformar cada uma em post, ela ainda usava os próprios créditos.",
              "Assim que entrei, criei as Sugestões. Os posts chegam prontos, em uma pilha: para a direita aprova, para a esquerda recusa, para cima guarda. Quem não sabe o que pedir já começa com algo na mão.",
              "Eles vêm de 10 em 10, e a próxima leva só é criada quando a pessoa decide sobre a atual. Quem usa recebe os 50 prontos, e o custo de IA acompanha o uso real.",
            ],
            why: "Aprovar dá menos trabalho do que pedir. É uma escolha rápida, feita com uma mão, entre dois pacientes.",
            figures: [
              {
                screen: "pilha",
                alt: "Uma sugestão de post ocupa a tela; abaixo, guardar, recusar, aprovar e editar.",
                caption: "Protótipo: a pilha de sugestões",
              },
            ],
          },
          {
            title: "A porta ficou aberta",
            body: [
              "As pessoas chegavam por anúncio ou pelo time de vendas e compravam pelo site sem conhecer o Dose por dentro. Das 59 contas que pagaram entre outubro e 25 de novembro, 56 não tinham feito nenhum pedido antes. Muita gente comprava por curiosidade, esperava outra coisa e se arrependia. Era um dos principais motivos do cancelamento.",
              "Abrimos o produto. Hoje dá para navegar por ele e fazer o primeiro pedido sem conta. O cadastro aparece no momento em que o Dose vai começar a criar, e o pedido segue sozinho depois dele.",
              "A venda também ganha com isso: recebe contatos que já usaram o Dose, e quem compra um plano sabe o que está levando.",
            ],
            why: "A expectativa passa a vir do uso, e não só do anúncio. O valor vem antes do compromisso.",
            figures: [
              {
                screen: "nova-conta",
                alt: "Pedido de carrossel sobre hidratação, o plano em texto e o cartão para entrar com Google ou e-mail.",
                caption: "Protótipo: o plano do post, em texto",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Novembro de 2026",
            text: "Nova entrada da conta grátis no ar.",
          },
          {
            date: "9 de dezembro",
            text: "As mudanças que nasceram do reembolso no ar.",
          },
          {
            date: "11 de dezembro",
            text: "Editor de vídeo em BETA, do envio à publicação, desenhado para o celular.",
          },
          {
            date: "21 de dezembro",
            text: "A primeira fase do novo produto no ar para todas as contas.",
          },
          {
            date: "23 de dezembro",
            text: "A porta aberta para quem ainda não tem conta.",
          },
        ],
        pendingTitle: "Ainda é cedo para falar em impacto",
        pending:
          "O que acompanho agora: quem volta e posta na semana seguinte, quantos visitantes criam conta depois do primeiro pedido e quantas sugestões são aprovadas. O próximo passo é observar profissionais usando o produto no próprio celular.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Compra não é adoção.",
            body: "O dado mais importante não estava na venda, e sim no que acontecia nas quatro semanas seguintes.",
          },
          {
            title: "Um caso bem investigado também é pesquisa.",
            body: "Um único reembolso mostrou o que os números somados escondiam.",
          },
          {
            title: "Testar só com quem conhece o produto tem limite.",
            body: "Até aqui os testes foram internos. Se recomeçasse, colocaria profissionais na frente do protótipo antes do código.",
          },
        ],
      },
    },
    en: {
      product: "Dose Scale",
      status: "Live",
      title: "Marketing for people who care for people, in one conversation",
      summary:
        "Dose is a marketing AI for health professionals. It was born outside the product team, built with AI by growth and sales: it sold, but many people canceled. I was a Product Designer on Dose Habits when we were called in to save it. I joined in October, with the product live, and redesigned it around a conversation: the first phase reached every account in December.",
      facts: [
        {
          label: "Role",
          value: "Product, UX/UI and growth",
        },
        {
          label: "Period",
          value: "Oct 2026 – today",
        },
        {
          label: "Platform",
          value: "Web, mobile first",
        },
        {
          label: "Reading time",
          value: "6 minutes",
        },
      ],
      hero: [
        {
          screen: "vitrine",
          alt: "Dose showcase on a phone, with nutrition carousel examples.",
          caption: "Showcase",
        },
        {
          screen: "exemplo",
          alt: "An open carousel example with the button I want one like this, in Portuguese.",
          caption: "Example",
        },
        {
          screen: "pilha",
          alt: "Suggestions in a stack, with buttons to save, reject, approve and edit.",
          caption: "Suggestions",
        },
      ],
      context: {
        title: "The context",
        body: [
          "Dose began as an offshoot of Dose Habits, MyDOSE's platform for clinics and health communities. Habits clients took good care of the people they already had, but couldn't handle their own marketing or attract new patients and members.",
          "The growth and sales team saw that opening. Using AI, they built the product, put it live and started selling it, without going through the product team, where I worked. Engineering only helped in emergencies. The demand was real, but before we came in, cancellations were above 80% and improving what was already out there got hard. That was when we came in for good, just me and one developer, with the mission of saving Dose.",
          "Its main job was creating media with AI, and that was where it failed most. The artwork lost to what ChatGPT and other AIs made for free, the AI costs didn't add up and the first result took too long. Even in November, the first suggestion took a median of 5.5 minutes.",
          "On the other side were nutritionists, doctors, psychologists and physical therapists, on their phones, between appointments, not quite sure what to post and afraid of breaking the rules of their professional council. The data showed the size of the problem:",
        ],
        stats: [
          {
            value: "56 of 59",
            label:
              "paying accounts bought without having made a single request",
          },
          {
            value: "2 of 36",
            label: "paying users posted in at least 3 of their first 4 weeks",
          },
          {
            value: "28% vs 6%",
            label:
              "came back in week four: those who created their own piece in week one, against those who didn't",
          },
        ],
        statsNote:
          "Production database: 14 days to November 26 (time to first suggestion), November 25 and December 2, 2026.",
        closing:
          "Selling faster would only bring in more people to leave. Growth was in getting people to come back and post again.",
      },
      bet: {
        title: "The bet",
        statement:
          "We believe more professionals will post every week if they see a piece that looks like them on their very first visit. We'll know it's true when they come back and post again the following week.",
        note: "The 28% against 6% shows a relationship and doesn't prove the cause. That is why it is the starting point of the bet, and weekly return is how we measure it.",
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "October: understanding what was there",
            body: "We studied the screens, the code and the path of each request through the AI, all at once. The information architecture was confusing: the product had grown in layers, with 13 tab designs and 10 filter designs.",
          },
          {
            title: "Improving without stopping",
            body: "Dose had clients, and the pressure was for results. While we studied, we were already changing what was live: an entrance test, credit notices, suggestions and publishing to Instagram.",
          },
          {
            title: "November: the entrance",
            body: "I walked the path of a new account: nine screens, four mandatory steps and a 40-second wait that built nothing, all to end in an empty chat. We rebuilt that beginning with the person's Instagram as the starting point.",
          },
          {
            title: "The artwork",
            body: "We went after what made creation slow and expensive. Much of the time went to the automatic review, which redrew almost everything. Separating fast from reviewed changed both the wait and the cost.",
          },
          {
            title: "The whole product",
            body: "Patching was no longer enough. I redrew everything in a single navigable prototype, studying how people already ask in ChatGPT, choose in Tinder and start from a template in CapCut.",
          },
          {
            title: "December: live",
            body: "The prototype became the reference for the code. We shipped in parts, testing on phone and desktop and reviewing before each release.",
          },
        ],
        figures: [
          {
            screen: "jornada-de-entrada",
            alt: "Flowchart from the ad to the first result: Instagram, sign-up, four questions and the first posts.",
            caption:
              "The entry flow we designed, from the ad to the first posts",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "A refund changed how art is created",
            body: [
              "A customer paid for the annual plan and asked for the money back two days later. We retraced their path step by step: no technical failures, six product ones. They had sent a finished carousel to publish, and Dose created another one instead.",
              "Now, the finished images people send are the piece. And they choose the pace: Normal, which delivers fast, or Quality, which reviews the art before showing it.",
              "In our test, Normal was about six times faster and cost half as much. It has improved a lot since then. Anyone who wants more care can ask for the review with one tap, with the art already finished.",
            ],
            why: "The review redrew 99% of carousels, and one with six screens took about 8 minutes on art alone.",
            figures: [
              {
                screen: "modos",
                alt: "Menu with the Normal mode, about 2 minutes, and Quality mode, about 4.",
                caption: "Normal or Quality, with the time each one takes",
              },
              {
                screen: "revisar",
                alt: "Finished art in the chat, with Schedule and, below it, Review with Quality.",
                caption: "The review one tap away, with the art ready",
              },
            ],
          },
          {
            title: "A team of agents became a single Dose",
            body: [
              "Dose was born as a team of agents: one wrote scripts, another created art, another handled marketing. They all spoke in the same chat. The person asked for one thing, the marketing agent understood another, and the art agent would only move on after the script. She was stuck in the middle.",
              "We brought everything into a single Dose, which learns and remembers. Behind it, one model orchestrates: it understands the request and calls the right AI or area, without losing context. If it is a video, it asks whether she has already recorded it or wants a script. If it is a page, it takes her to Pages. Claude Opus had this role at first, and today it is Gemini: we got credits from Google's startup program and used them to test the switch.",
              "We also tested the opposite: more of a system and less of a chat, for a more linear path. We showed it to a few people on the team, and nobody liked it. We went back to the conversation and expanded what it understands. Today each post keeps its own: days later, she just taps it on the calendar and asks for the change.",
            ],
            why: "Asking in one sentence is more natural than learning a new system. Organizing the work between AIs is up to Dose, not the person.",
            figures: [
              {
                screen: "conversa-do-post",
                alt: "Conversation of a post scheduled for today at 7 pm, with a field to ask for a change.",
                caption: "Prototype: the conversation of a scheduled post",
              },
            ],
          },
          {
            title: "The request leads, not the template",
            body: [
              "Before, the marketing and sales teams had created templates to gain quality and speed. They became a tangle of hardcoded rules. A nutritionist's account called for wooden tables and food, even in a post about sleep. Text and image were generated separately and pasted into marked spots, so text came out with no contrast or over someone's face.",
              "We deleted the templates. Now the request goes to the image model, Nano Banana or GPT Image, along with the visual identity and brand rules of whoever is asking. The art is created as a whole, with text and image designed together.",
            ],
            why: "The person asking knows what the post is about. Their profession helps to understand the request, but it doesn't decide the image.",
            figures: [
              {
                screen: "sono-antes",
                alt: "Carousel about sleep, before: five dark screens, all with food on a wooden table.",
                caption:
                  "Before: a post about sleep, with food on every screen",
              },
              {
                screen: "sono-depois",
                alt: "The same carousel, after: a bed, an alarm clock, a phone on the nightstand, a light dinner and an appointment.",
                caption:
                  "After, with the same text: each image shows what the screen says",
              },
            ],
          },
          {
            title: "The example comes before the blank page",
            body: [
              "Without the templates, another difficulty appeared: many people didn't know what to ask for. We brought the models back, now as examples. The home screen shows pieces by profession, and “I want one like this” opens the conversation with that reference.",
              "The example is only inspiration. The request, the visual identity and the brand rules stay in charge.",
            ],
            why: "Recognizing something you like is easier than describing it from scratch.",
            figures: [
              {
                screen: "vitrine",
                alt: "Showcase with a filter by field: Nutrition, Medicine and others.",
                caption: "Live: the showcase, filtered by field",
              },
              {
                screen: "exemplo",
                alt: "Carousel about what to eat before training, with the button to ask for one like it.",
                caption: "Live: an open example",
              },
            ],
          },
          {
            title: "50 posts ready to approve",
            body: [
              "The annual plan included 50 posts, but they arrived as text ideas on the calendar, and people didn't always notice. To turn each one into a post, they still used their own credits.",
              "As soon as I joined, I created Suggestions. Posts arrive finished, in a stack: right approves, left rejects, up saves for later. Anyone who doesn't know what to ask for already starts with something in hand.",
              "They come 10 at a time, and the next batch is only created once the person has decided on the current one. Those who use it get all 50 finished, and AI costs follow actual use.",
            ],
            why: "Approving takes less work than asking. It is a quick choice, made with one hand, between two patients.",
            figures: [
              {
                screen: "pilha",
                alt: "A post suggestion fills the screen; below it, save, reject, approve and edit.",
                caption: "Prototype: the suggestion stack",
              },
            ],
          },
          {
            title: "The door is open",
            body: [
              "People arrived through an ad or the sales team and bought on the website without knowing Dose from the inside. Of the 59 accounts that paid between October and November 25, 56 had made no request beforehand. Many bought out of curiosity, expected something else and regretted it. It was one of the main reasons for cancellations.",
              "We opened the product. Today people can browse it and make their first request without an account. Sign-up appears when Dose is about to start creating, and the request carries on by itself afterwards.",
              "Sales benefits too: it receives leads who have already used Dose, and anyone who buys a plan knows what they are getting.",
            ],
            why: "Expectations now come from using it, not just from the ad. Value comes before commitment.",
            figures: [
              {
                screen: "nova-conta",
                alt: "A request for a carousel about hydration, the plan in text and a card to sign in with Google or email.",
                caption: "Prototype: the post plan, in text",
              },
            ],
          },
        ],
      },
      results: {
        title: "Result",
        items: [
          {
            date: "November 2026",
            text: "New free account entrance live.",
          },
          {
            date: "December 9",
            text: "The changes that came from the refund live.",
          },
          {
            date: "December 11",
            text: "Video editor in BETA, from upload to publishing, designed for mobile.",
          },
          {
            date: "December 21",
            text: "The first phase of the new product live for every account.",
          },
          {
            date: "December 23",
            text: "The door open to people without an account.",
          },
        ],
        pendingTitle: "It is still early to talk about impact",
        pending:
          "What I am following now: who comes back and posts the following week, how many visitors create an account after the first request and how many suggestions get approved. The next step is watching professionals use the product on their own phones.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Buying is not adopting.",
            body: "The most important number wasn't in the sale, it was in what happened over the next four weeks.",
          },
          {
            title: "One well-investigated case is research too.",
            body: "A single refund showed what the aggregated numbers were hiding.",
          },
          {
            title: "Testing only with people who know the product has limits.",
            body: "So far the tests have been internal. If I started over, I would put professionals in front of the prototype before the code.",
          },
        ],
      },
    },
    es: {
      product: "Dose Scale",
      status: "En producción",
      title: "El marketing de quienes cuidan personas, en una conversación",
      summary:
        "Dose es una IA de marketing para profesionales de la salud. Nació fuera del equipo de producto, creada con IA por growth y ventas: se vendía, pero mucha gente cancelaba. Yo era Product Designer en Dose Habits cuando nos llamaron para salvar el producto. Entré en octubre, con el producto en producción, y lo rediseñé en torno a una conversación: la primera fase llegó a todas las cuentas en diciembre.",
      facts: [
        {
          label: "Rol",
          value: "Producto, UX/UI y growth",
        },
        {
          label: "Período",
          value: "Oct 2026 – hoy",
        },
        {
          label: "Plataforma",
          value: "Web, móvil primero",
        },
        {
          label: "Lectura",
          value: "6 minutos",
        },
      ],
      hero: [
        {
          screen: "vitrine",
          alt: "Vitrina de Dose en el móvil, con ejemplos de carruseles de nutrición.",
          caption: "Vitrina",
        },
        {
          screen: "exemplo",
          alt: "Ejemplo de carrusel abierto, con el botón Quiero uno así, en portugués.",
          caption: "Ejemplo",
        },
        {
          screen: "pilha",
          alt: "Sugerencias en pila, con botones para guardar, rechazar, aprobar y editar.",
          caption: "Sugerencias",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Dose empezó como un derivado de Dose Habits, la plataforma de MyDOSE para clínicas y comunidades de salud. Los clientes de Habits cuidaban bien a quienes ya tenían, pero no lograban hacer su propio marketing ni atraer nuevos pacientes y miembros.",
          "El equipo de growth y ventas vio esa oportunidad. Con IA, creó el producto, lo puso en producción y empezó a venderlo, sin pasar por el equipo de producto, donde yo trabajaba. Desarrollo solo daba apoyo en emergencias. La demanda era real, pero, antes de que entráramos, las cancelaciones superaban el 80% y se hizo difícil mejorar lo que ya estaba en la calle. Ahí entramos de lleno, solo un desarrollador y yo, con la misión de salvar Dose.",
          "Su función principal era crear contenido visual con IA, y era ahí donde más fallaba. El arte perdía frente a lo que ChatGPT y otras IA hacían gratis, el costo de IA no cerraba y el primer resultado tardaba. Todavía en noviembre, la primera sugerencia llevaba 5,5 minutos, en la mediana.",
          "Del otro lado había nutricionistas, médicas, psicólogas y fisioterapeutas, en el móvil, entre una consulta y otra, sin saber bien qué publicar y con miedo de equivocarse ante el colegio profesional. Los datos mostraron el tamaño del problema:",
        ],
        stats: [
          {
            value: "56 de 59",
            label: "cuentas de pago compraron sin haber hecho un solo pedido",
          },
          {
            value: "2 de 36",
            label:
              "clientes de pago publicaron en al menos 3 de las 4 primeras semanas",
          },
          {
            value: "28% × 6%",
            label:
              "volvían en la cuarta semana: quienes crearon una pieza propia en la primera, frente a quienes no",
          },
        ],
        statsNote:
          "Base de producción: 14 días hasta el 26 de noviembre (tiempo de la primera sugerencia), 25 de noviembre y 2 de diciembre de 2026.",
        closing:
          "Vender más rápido solo traería más gente para irse. El crecimiento estaba en lograr que la persona volviera y publicara de nuevo.",
      },
      bet: {
        title: "La apuesta",
        statement:
          "Creemos que más profesionales van a publicar cada semana si ven una pieza con su propio estilo ya en la primera visita. Sabremos que es verdad cuando vuelvan y publiquen de nuevo la semana siguiente.",
        note: "El 28% frente al 6% muestra una relación, y no prueba la causa. Por eso es el punto de partida de la apuesta, y el retorno semanal es su medida.",
      },
      path: {
        title: "Cómo llegamos",
        steps: [
          {
            title: "Octubre: entender lo que existía",
            body: "Estudiamos al mismo tiempo las pantallas, el código y el camino de cada pedido dentro de la IA. La arquitectura de la información era confusa: el producto había crecido por capas, con 13 diseños de pestañas y 10 de filtros.",
          },
          {
            title: "Mejorar sin parar",
            body: "Dose tenía clientes y la presión era por resultados. Mientras estudiábamos, ya cambiábamos lo que estaba en producción: una prueba de entrada, los avisos de créditos, las sugerencias y la publicación en Instagram.",
          },
          {
            title: "Noviembre: la entrada",
            body: "Recorrí el camino de una cuenta nueva: nueve pantallas, cuatro pasos obligatorios y una espera de 40 segundos que no armaba nada, todo para terminar en un chat vacío. Rehicimos ese comienzo con el Instagram de la persona como punto de partida.",
          },
          {
            title: "El arte",
            body: "Fuimos tras lo que hacía lenta y cara la creación. Buena parte del tiempo estaba en la revisión automática, que rediseñaba casi todo. Separar lo rápido de lo revisado cambió la espera y el costo.",
          },
          {
            title: "El producto entero",
            body: "Los parches ya no alcanzaban. Dibujé todo de nuevo en un único prototipo navegable, estudiando cómo las personas ya piden en ChatGPT, eligen en Tinder y parten de una plantilla en CapCut.",
          },
          {
            title: "Diciembre: en producción",
            body: "El prototipo se volvió la referencia del código. Entregamos por partes, con pruebas en móvil y ordenador y revisión antes de cada publicación.",
          },
        ],
        figures: [
          {
            screen: "jornada-de-entrada",
            alt: "Diagrama de flujo del anuncio al primer resultado: Instagram, registro, cuatro preguntas y los primeros posts.",
            caption:
              "La entrada que diseñamos, del anuncio a los primeros posts",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Un reembolso cambió la creación de las piezas",
            body: [
              "Un cliente pagó el plan anual y pidió el dinero de vuelta dos días después. Rehicimos su camino paso a paso: ninguna falla técnica, seis de producto. Había enviado un carrusel listo para publicar, y Dose creó otro en su lugar.",
              "Ahora, las imágenes que la persona envía listas son la pieza. Y elige el ritmo: Normal, que entrega rápido, o Calidad, que revisa el arte antes de mostrarlo.",
              "En nuestra prueba, Normal fue unas seis veces más rápido y costó la mitad. Desde entonces, mejoró mucho. Quien quiere más cuidado pide la revisión con un toque, con el arte ya listo.",
            ],
            why: "La revisión rediseñaba el 99% de los carruseles, y uno de seis pantallas tardaba cerca de 8 minutos solo en el arte.",
            figures: [
              {
                screen: "modos",
                alt: "Menú con los modos Normal, en unos 2 minutos, y Calidad, en unos 4.",
                caption: "Normal o Calidad, con el tiempo de cada uno",
              },
              {
                screen: "revisar",
                alt: "Arte listo en el chat, con Programar y, debajo, Revisar con Calidad.",
                caption: "La revisión a un toque, con el arte listo",
              },
            ],
          },
          {
            title: "Un equipo de agentes se volvió un solo Dose",
            body: [
              "Dose nació como un equipo de agentes: uno escribía guiones, otro creaba arte, otro se ocupaba del marketing. Todos hablaban en el mismo chat. La persona pedía una cosa, el agente de marketing entendía otra, y el de arte solo seguía después del guion. Ella quedaba atrapada en el medio.",
              "Reunimos todo en un solo Dose, que aprende y recuerda. Por detrás, un modelo orquesta: entiende el pedido y activa la IA o el área correcta, sin perder el contexto. Si es un video, pregunta si ya lo grabó o quiere un guion. Si es una página, la lleva a Páginas. Ese papel empezó con Claude Opus y hoy es de Gemini: conseguimos créditos en el programa de startups de Google y los aprovechamos para probar el cambio.",
              "También probamos lo contrario: más aspecto de sistema y menos chat, para un camino más lineal. Lo mostramos a algunas personas del equipo, y a nadie le gustó. Volvimos a la conversación y ampliamos lo que entiende. Hoy cada publicación guarda la suya: días después, basta tocarla en el calendario y pedir el cambio.",
            ],
            why: "Pedir en una frase es más natural que aprender un sistema nuevo. Quien organiza el trabajo entre las IA es Dose, no la persona.",
            figures: [
              {
                screen: "conversa-do-post",
                alt: "Conversación de una publicación programada para hoy a las 19h, con un campo para pedir un cambio.",
                caption:
                  "Prototipo: la conversación de una publicación programada",
              },
            ],
          },
          {
            title: "El pedido manda, no la plantilla",
            body: [
              "Antes, los equipos de marketing y ventas habían creado plantillas para ganar calidad y velocidad. Se volvieron una maraña de reglas fijas en el código. Una cuenta de nutricionista pedía mesa de madera y comida, incluso en una publicación sobre el sueño. Texto e imagen se generaban por separado y se pegaban en el lugar marcado, así que salía texto sin contraste o encima de la cara.",
              "Borramos las plantillas. Ahora el pedido va al modelo de imagen, Nano Banana o GPT Image, junto con la identidad visual y las reglas de marca de quien lo pidió. El arte nace entero, con texto e imagen pensados juntos.",
            ],
            why: "Quien sabe el tema de la publicación es quien pide. La profesión ayuda a entender el pedido, pero no decide la imagen.",
            figures: [
              {
                screen: "sono-antes",
                alt: "Carrusel sobre el sueño, antes: cinco pantallas oscuras, todas con comida sobre una mesa de madera.",
                caption:
                  "Antes: una publicación sobre el sueño, con comida en todas las pantallas",
              },
              {
                screen: "sono-depois",
                alt: "El mismo carrusel, después: cama, despertador, celular en la mesa de luz, cena liviana y una consulta.",
                caption:
                  "Después, con los mismos textos: cada imagen muestra lo que dice la pantalla",
              },
            ],
          },
          {
            title: "El ejemplo viene antes de la página en blanco",
            body: [
              "Sin las plantillas, apareció otra dificultad: mucha gente no sabía qué pedir. Trajimos los modelos de vuelta, ahora como ejemplos. El Inicio muestra piezas por profesión, y “Quiero uno así” abre la conversación con esa referencia.",
              "El ejemplo entra solo como inspiración. El pedido, la identidad visual y las reglas de marca siguen al mando.",
            ],
            why: "Reconocer algo que gusta es más fácil que describirlo desde cero.",
            figures: [
              {
                screen: "vitrine",
                alt: "Vitrina con filtro por área: Nutrición, Medicina y otras.",
                caption: "En producción: la vitrina, con filtro por área",
              },
              {
                screen: "exemplo",
                alt: "Carrusel sobre qué comer antes de entrenar, con el botón para pedir uno así.",
                caption: "En producción: un ejemplo abierto",
              },
            ],
          },
          {
            title: "50 publicaciones listas para aprobar",
            body: [
              "El plan anual incluía 50 publicaciones, pero llegaban como ideas en texto, en el calendario, y la persona no siempre lo notaba. Para convertir cada una en publicación, todavía usaba sus propios créditos.",
              "Apenas entré, creé las Sugerencias. Las publicaciones llegan listas, en una pila: a la derecha aprueba, a la izquierda rechaza, hacia arriba guarda. Quien no sabe qué pedir ya empieza con algo en la mano.",
              "Vienen de 10 en 10, y la siguiente tanda solo se crea cuando la persona decide sobre la actual. Quien la usa recibe las 50 listas, y el costo de IA acompaña el uso real.",
            ],
            why: "Aprobar da menos trabajo que pedir. Es una elección rápida, hecha con una mano, entre dos pacientes.",
            figures: [
              {
                screen: "pilha",
                alt: "Una sugerencia ocupa la pantalla; debajo, guardar, rechazar, aprobar y editar.",
                caption: "Prototipo: la pila de sugerencias",
              },
            ],
          },
          {
            title: "La puerta quedó abierta",
            body: [
              "Las personas llegaban por un anuncio o por el equipo de ventas y compraban en el sitio sin conocer Dose por dentro. De las 59 cuentas que pagaron entre octubre y el 25 de noviembre, 56 no habían hecho ningún pedido antes. Mucha gente compraba por curiosidad, esperaba otra cosa y se arrepentía. Era uno de los principales motivos de cancelación.",
              "Abrimos el producto. Hoy se puede navegar por él y hacer el primer pedido sin cuenta. El registro aparece en el momento en que Dose va a empezar a crear, y el pedido sigue solo después.",
              "La venta también gana con esto: recibe contactos que ya usaron Dose, y quien compra un plan sabe lo que se lleva.",
            ],
            why: "La expectativa pasa a venir del uso, y no solo del anuncio. El valor viene antes que el compromiso.",
            figures: [
              {
                screen: "nova-conta",
                alt: "Pedido de un carrusel sobre hidratación, el plan en texto y la tarjeta para entrar con Google o e-mail.",
                caption: "Prototipo: el plan de la publicación, en texto",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Noviembre de 2026",
            text: "Nueva entrada de la cuenta gratuita en producción.",
          },
          {
            date: "9 de diciembre",
            text: "Los cambios que nacieron del reembolso en producción.",
          },
          {
            date: "11 de diciembre",
            text: "Editor de video en BETA, del envío a la publicación, diseñado para el móvil.",
          },
          {
            date: "21 de diciembre",
            text: "La primera fase del nuevo producto en producción para todas las cuentas.",
          },
          {
            date: "23 de diciembre",
            text: "La puerta abierta para quien todavía no tiene cuenta.",
          },
        ],
        pendingTitle: "Todavía es pronto para hablar de impacto",
        pending:
          "Lo que sigo ahora: quién vuelve y publica la semana siguiente, cuántos visitantes crean una cuenta después del primer pedido y cuántas sugerencias se aprueban. El próximo paso es observar a profesionales usando el producto en su propio móvil.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Comprar no es adoptar.",
            body: "El dato más importante no estaba en la venta, sino en lo que ocurría en las cuatro semanas siguientes.",
          },
          {
            title: "Un caso bien investigado también es investigación.",
            body: "Un único reembolso mostró lo que los números sumados escondían.",
          },
          {
            title: "Probar solo con quien conoce el producto tiene límites.",
            body: "Hasta aquí las pruebas fueron internas. Si empezara de nuevo, pondría a profesionales frente al prototipo antes del código.",
          },
        ],
      },
    },
  },
};

export default story;
