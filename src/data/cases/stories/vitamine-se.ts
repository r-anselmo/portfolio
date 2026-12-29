import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "vitamine-se",
  cover: "catalogo.webp",
  screens: {
    especialista: {
      file: "especialista.webp",
      width: 670,
      height: 314,
      frame: "desktop",
    },
    "especialista-proposta": {
      file: "especialista-proposta.webp",
      width: 2000,
      height: 936,
      frame: "desktop",
    },
    salvar: { file: "salvar.webp", width: 540, height: 199, frame: "desktop" },
    "salvar-proposta": {
      file: "salvar-proposta.webp",
      width: 1520,
      height: 560,
      frame: "desktop",
    },
    "produto-proposta": {
      file: "produto-proposta.webp",
      width: 2548,
      height: 1540,
      frame: "desktop",
    },
    "catalogo-proposta": {
      file: "catalogo-proposta.webp",
      width: 2580,
      height: 1672,
      frame: "desktop",
    },
    "mapa-28": {
      file: "mapa-28.webp",
      width: 2690,
      height: 1365,
      frame: "plain",
      mobile: { file: "mapa-28-m.webp", width: 645, height: 992 },
    },
    prioridades: {
      file: "prioridades.webp",
      width: 2840,
      height: 1236,
      frame: "plain",
      mobile: { file: "prioridades-m.webp", width: 1145, height: 1236 },
    },
    "tela-antes": {
      file: "tela-antes.webp",
      width: 1294,
      height: 633,
      frame: "desktop",
    },
    "tela-depois": {
      file: "tela-depois.webp",
      width: 1294,
      height: 708,
      frame: "desktop",
    },
    "quiz-na-pagina": {
      file: "quiz-na-pagina.webp",
      width: 1124,
      height: 366,
      frame: "desktop",
    },
    "analise-do-card": {
      file: "analise-do-card.webp",
      width: 1232,
      height: 1200,
      frame: "plain",
    },
    catalogo: {
      file: "catalogo.webp",
      width: 1290,
      height: 906,
      frame: "desktop",
    },
    produto: {
      file: "produto.webp",
      width: 1274,
      height: 770,
      frame: "card",
    },
  },
  content: {
    pt: {
      product: "Vitamine-se",
      status: "Diagnóstico",
      title: "Onde a compra se perde, da página ao pagamento",
      summary:
        "A Vitamine-se vende suplementos pela internet. Participei como consultor de growth design e UX/UI: li o funil, comparei a loja com cinco concorrentes e organizei 28 pontos de melhoria em um plano de seis meses.",
      facts: [
        {
          label: "Papel",
          value: "Consultor de Growth Design e UX/UI",
        },
        {
          label: "Período",
          value: "Jun – jul 2025",
        },
        {
          label: "Plataforma",
          value: "E-commerce",
        },
        {
          label: "Setor",
          value: "Suplementos",
        },
      ],
      hero: [
        {
          screen: "catalogo",
          alt: "Catálogo da Vitamine-se com três colunas de produtos.",
          caption: "Catálogo analisado, junho de 2025",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Quem compra suplemento quer resultado e segurança ao mesmo tempo. Compara marcas, desconfia de promessa e quer saber o preço final antes de criar uma conta.",
          "Olhei a loja inteira, da primeira visita à recompra. Alguns números já mostravam por onde a venda escapava:",
        ],
        stats: [
          { value: "80%", label: "dos usuários vinham pelo celular" },
          {
            value: "4×",
            label: "mais tempo para carregar no celular do que no computador",
          },
          { value: "15%", label: "dos pagamentos eram recusados" },
          {
            value: "9%",
            label: "das assinaturas agendadas no mês eram concluídas",
          },
        ],
        statsNote:
          "Levantamento de julho de 2025. Pagamentos: média de 90 dias. Assinaturas: últimos 30 dias.",
        chart: {
          title: "Quanto das visitas chega a cada etapa",
          bars: [
            {
              label: "Visitas",
              value: 100,
              display: "100%",
            },
            {
              label: "Página de produto",
              value: 82.5,
              display: "82,5%",
            },
            {
              label: "Carrinho",
              value: 6.6,
              display: "6,6%",
            },
            {
              label: "Entrega",
              value: 2.1,
              display: "2,1%",
            },
            {
              label: "Pagamento",
              value: 3,
              display: "3%",
            },
            {
              label: "Pedidos",
              value: 1.3,
              display: "1,3%",
            },
          ],
          note: "28 de maio a 24 de junho de 2025, proporção sobre o total de visitas. O pagamento tem mais sessões do que a entrega porque quem já tem conta pula essa etapa.",
        },
        closing:
          "Só 8% das visitas a uma página de produto chegavam ao carrinho. A maior oportunidade estava antes do checkout.",
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Números primeiro",
            body: "Li o funil e os produtos com maior receita. B12 e magnésio somavam quase 32% dela.",
          },
          {
            title: "A loja ao lado das outras",
            body: "Comparei cartão, catálogo, página de produto, carrinho e conteúdo com cinco concorrentes.",
          },
          {
            title: "Do achado ao plano",
            body: "Reuni 16 correções e 12 inovações, separadas em aquisição, conversão e retenção. Cada problema ganhou uma forma de investigar, o impacto esperado, o esforço e a prioridade.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Cartão de produto com setas e anotações sobre a categoria repetida, o número sem explicação e o botão Comprar.",
            caption: "A análise do cartão de produto, ponto a ponto",
          },
          {
            screen: "mapa-28",
            alt: "Dois quadros, correções e inovações, com 28 pontos divididos em aquisição, conversão e retenção.",
            caption: "Os 28 pontos, por etapa da jornada",
          },
          {
            screen: "prioridades",
            alt: "Tabela com problema, ação, impacto esperado, esforço e prioridade de cada ponto.",
            caption:
              "Parte do quadro de prioridades: problema, ação, impacto e esforço",
          },
        ],
      },
      changes: {
        title: "O que propus",
        whyLabel: "Por quê",
        lead: {
          text: "Mapeei 28 pontos. Aqui detalho os principais, reunidos em oito frentes.",
          link: "Ver os 28 pontos",
        },
        items: [
          {
            title: "A página de produto responde antes de pedir",
            body: [
              "Benefício claro no topo, dose e quantidade fáceis de ler, avaliações por perto e o botão de compra sempre à vista. O frete simulado ali mesmo, antes do carrinho.",
            ],
            why: "É entre a página e o carrinho que mais gente se perde, e preço de frete no fim é surpresa ruim.",
            layout: "duo",
            figures: [
              {
                screen: "produto",
                alt: "Página do produto Triplo Magnésio na época da análise.",
                caption: "Antes: um número solto, sem dose nem frete",
              },
              {
                screen: "produto-proposta",
                alt: "Simulação da página proposta: benefício no topo, dose por dia, duração, preço, botão, cálculo do frete e avaliações.",
                caption:
                  "Simulação da proposta: dose, duração e frete antes do carrinho",
              },
            ],
          },
          {
            title: "O quiz sai do menu",
            body: [
              "A loja tinha um quiz que indicava as vitaminas certas para cada pessoa, mas ele ficava escondido no menu. Cerca de 5% dos visitantes o encontravam, e 15% de quem começava ia até o fim. Entre quem terminava, 25% comprava.",
              "Propus levar as perguntas para o corpo da página inicial, com menos etapas, e usar o resultado no catálogo, com o selo “Recomendado para você”.",
            ],
            why: "Quem recebia uma indicação comprava muito mais. O melhor argumento da loja era o que menos gente via.",
            figures: [
              {
                screen: "quiz-na-pagina",
                alt: "Proposta: a primeira pergunta do quiz aberta no meio da página inicial.",
                caption: "Proposta: o quiz começa na própria página",
              },
            ],
          },
          {
            title: "A primeira tela mostra o caminho",
            body: [
              "O carrossel ocupava mais do que a tela inteira. A escolha por objetivo, como sono, energia ou imunidade, ficava abaixo dele, fora da vista. Propus reduzir o carrossel para até 80% da altura, com os objetivos já aparecendo.",
              "No celular, o plano pedia imagens mais leves, botões maiores e nada sobreposto.",
            ],
            why: "Quem chega sem saber o que comprar decide pelo objetivo. Esse caminho precisa aparecer antes da rolagem.",
            layout: "duo",
            figures: [
              {
                screen: "tela-antes",
                alt: "Página inicial com o carrossel ocupando toda a tela.",
                caption: "Antes: só o carrossel aparece",
              },
              {
                screen: "tela-depois",
                alt: "Proposta com o carrossel mais baixo e a escolha por objetivo logo abaixo.",
                caption: "Proposta: os objetivos já aparecem",
              },
            ],
          },
          {
            title: "Um catálogo que ajuda a escolher",
            body: [
              "Os objetivos viram atalhos no topo, e os filtros passam a separar por ativo, forma de consumo e restrição alimentar. Os cartões ganham respiro, e o verde neon sai.",
              "No cartão, o benefício vira etiqueta, entram a quantidade e a forma de consumo, e o número sem explicação sai. O botão “Comprar” dá lugar a “Ver detalhes”, para a pessoa entender antes de decidir.",
            ],
            why: "Quem não sabe qual vitamina quer precisa de um caminho, não de uma lista.",
            layout: "duo",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo com cartões de produto e filtro lateral de preço.",
                caption: "Antes: um filtro de preço e um número sem explicação",
              },
              {
                screen: "catalogo-proposta",
                alt: "Simulação do catálogo com objetivos no topo, filtros laterais e cartões com benefício, quantidade e o botão Ver detalhes.",
                caption:
                  "Simulação da proposta: objetivos, filtros e cartões que explicam",
              },
            ],
          },
          {
            title: "A especialista entra na jornada",
            body: [
              "A loja oferecia conversa com uma nutricionista, mas ela ficava atrás de um ícone de chat no canto da página. Quem estava em dúvida não descobria que podia pedir ajuda.",
              "Propus dar nome ao botão e levar o convite para a página de produto e o carrinho, com a pergunta “Não sabe qual escolher?”. Uma seção apresentaria a profissional, como ela ajuda e o horário de atendimento.",
            ],
            why: "Em saúde, a dúvida trava a compra. Falar com quem entende traz a segurança que o anúncio não dá.",
            layout: "duo",
            figures: [
              {
                screen: "especialista",
                alt: "Página de produto com o balão de chat pequeno no canto esquerdo.",
                caption: "Antes: a ajuda em um balão no canto da página",
              },
              {
                screen: "especialista-proposta",
                alt: "Simulação da página de produto com um convite para falar com a nutricionista logo abaixo da compra.",
                caption:
                  "Simulação da proposta: o convite aparece junto da decisão",
              },
            ],
          },
          {
            title: "Salvar hoje, comprar depois",
            body: [
              "Quem tocava em “Salvar” sem ter conta recebia um aviso genérico, sem um motivo para se cadastrar. O interesse se perdia ali.",
              "Propus explicar a vantagem, levar ao cadastro e mostrar o produto já salvo na volta. A partir daí, um lembrete por e-mail ou WhatsApp retoma a conversa, inclusive com quem deixou o carrinho pela metade.",
            ],
            why: "Suplemento pede comparação. Guardar o produto dá um motivo para criar a conta e outro para voltar.",
            layout: "duo",
            figures: [
              {
                screen: "salvar",
                alt: "Aviso cinza dizendo que é preciso entrar antes de adicionar um produto à lista, coberto em parte pelo balão de chat.",
                caption: "Antes: um aviso genérico, coberto pelo chat",
              },
              {
                screen: "salvar-proposta",
                alt: "Simulação da janela para salvar o Triplo Magnésio, com campo de e-mail e opção de lembrete.",
                caption:
                  "Simulação da proposta: a vantagem vem antes do cadastro",
              },
            ],
          },
          {
            title: "Um checkout sem surpresa",
            body: [
              "Menos etapas, compra como convidado, resumo de frete e desconto já no carrinho, e as políticas de troca e segurança visíveis na hora de pagar.",
              "Também mapeei o que acontecia depois do clique: quando o pagamento era recusado, o pedido era cancelado, sem tentar outro caminho.",
            ],
            why: "Só 19% dos carrinhos viravam pedido.",
            figures: [],
          },
          {
            title: "A segunda compra mais fácil que a primeira",
            body: [
              "Combinações a partir do que as pessoas já levam, como B12 com magnésio, e um e-mail de recompra que abre o carrinho pronto.",
              "O programa de pontos respondia por cerca de 4% das vendas e ficava em um botão discreto no canto da tela. Propus mostrar o ganho no cartão do produto, no carrinho e no fim da compra. Na assinatura, reforçar as vantagens na contratação e antes de cada renovação.",
            ],
            why: "Suplemento acaba. O produto precisa lembrar disso antes da pessoa.",
            figures: [],
          },
        ],
        all: {
          title: "Os 28 pontos, um a um",
          note: "16 correções e 12 inovações, pela etapa da jornada.",
          groups: [
            {
              label: "Aquisição",
              kinds: [
                {
                  label: "Correções",
                  items: [
                    "Carregamento lento no celular",
                    "Design visual e experiência",
                    "Acesso à nutricionista",
                    "Quiz escondido e pouco usado",
                    "Organização da loja e filtros",
                    "Prova social e autoridade",
                    "Clareza e confiança na comunicação",
                    "Primeira tela sem chamada para ação",
                    "Qualidade visual dos produtos",
                    "Jornada guiada e personalizada",
                  ],
                },
                {
                  label: "Inovações",
                  items: [
                    "Design para todos os tamanhos de tela",
                    "SEO",
                    "Revisão visual",
                    "Filtros por objetivo, nutriente e formato",
                    "Sugestões que mudam com o carrinho",
                    "Pontos visíveis ao longo da jornada",
                  ],
                },
              ],
            },
            {
              label: "Conversão",
              kinds: [
                {
                  label: "Correções",
                  items: [
                    "Informações repetidas e botões apressados",
                    "Benefícios ausentes",
                    "Promoções e kits sem valor claro",
                    "Carrinho fora do padrão esperado",
                    "Pontos escondidos",
                  ],
                },
                {
                  label: "Inovações",
                  items: [
                    "Nova organização da primeira tela",
                    "Produtos que se complementam",
                    "Quiz integrado à página inicial e aos filtros",
                  ],
                },
              ],
            },
            {
              label: "Retenção",
              kinds: [
                {
                  label: "Correções",
                  items: ["Botão “Salvar” sem função clara"],
                },
                {
                  label: "Inovações",
                  items: [
                    "Lista de produtos para comprar depois",
                    "Recuperação de quem saiu sem comprar",
                    "Personalização com a especialista",
                  ],
                },
              ],
            },
          ],
        },
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Entregue",
            text: "Diagnóstico com 28 pontos priorizados, comparativo com cinco lojas e um plano de seis meses para produto, relacionamento e mídia.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Deixei para o time um plano em cinco fases: ajustes rápidos na página de produto e no quiz, checkout e kits, retenção, automação com testes A/B e revisão dos indicadores. A primeira hipótese que eu testaria é o frete na página de produto, comparando quantas visitas chegam ao carrinho e quantos carrinhos viram pedido.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "O checkout leva a culpa cedo demais",
            body: "O abandono no fim chama atenção, mas a maior perda estava bem antes.",
          },
          {
            title: "Etapa com mais gente nem sempre é erro",
            body: "O pagamento acima da entrega parecia falha de medição. Era o caminho de quem já tinha conta.",
          },
          {
            title: "O melhor recurso pode estar escondido",
            body: "Quiz, pontos e conversa com nutricionista já existiam. Antes de criar algo novo, vale mostrar melhor o que a loja já tem.",
          },
        ],
      },
    },
    en: {
      product: "Vitamine-se",
      status: "Diagnosis",
      title: "Where the purchase gets lost, from page to payment",
      summary:
        "Vitamine-se sells supplements online. I took part as a growth design and UX/UI consultant: I read the funnel, compared the store with five competitors and organized 28 improvement points into a six-month plan.",
      facts: [
        {
          label: "Role",
          value: "Growth Design and UX/UI Consultant",
        },
        {
          label: "Period",
          value: "Jun – Jul 2025",
        },
        {
          label: "Platform",
          value: "E-commerce",
        },
        {
          label: "Industry",
          value: "Supplements",
        },
      ],
      hero: [
        {
          screen: "catalogo",
          alt: "Vitamine-se catalog with three product columns.",
          caption: "Catalog reviewed, June 2025",
        },
      ],
      context: {
        title: "The context",
        body: [
          "People who buy supplements want results and safety at once. They compare brands, distrust promises and want the final price before creating an account.",
          "I looked at the whole store, from first visit to repurchase. A few numbers already showed where sales were slipping away:",
        ],
        stats: [
          { value: "80%", label: "of users came from their phones" },
          { value: "4×", label: "longer to load on mobile than on desktop" },
          { value: "15%", label: "of payments were declined" },
          {
            value: "9%",
            label: "of the subscriptions scheduled that month were completed",
          },
        ],
        statsNote:
          "Data gathered in July 2025. Payments: 90-day average. Subscriptions: last 30 days.",
        chart: {
          title: "Share of visits that reaches each step",
          bars: [
            {
              label: "Visits",
              value: 100,
              display: "100%",
            },
            {
              label: "Product page",
              value: 82.5,
              display: "82.5%",
            },
            {
              label: "Cart",
              value: 6.6,
              display: "6.6%",
            },
            {
              label: "Shipping",
              value: 2.1,
              display: "2.1%",
            },
            {
              label: "Payment",
              value: 3,
              display: "3%",
            },
            {
              label: "Orders",
              value: 1.3,
              display: "1.3%",
            },
          ],
          note: "May 28 to June 24, 2025, as a share of all visits. Payment has more sessions than shipping because people with an account skip that step.",
        },
        closing:
          "Only 8% of product page visits reached the cart. The biggest opportunity came before checkout.",
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Numbers first",
            body: "I read the funnel and the top products by revenue. B12 and magnesium made up almost 32% of it.",
          },
          {
            title: "The store next to the others",
            body: "I compared cards, catalog, product page, cart and content with five competitors.",
          },
          {
            title: "From finding to plan",
            body: "I gathered 16 fixes and 12 innovations, split into acquisition, conversion and retention. Each problem got a way to investigate it, an expected impact, an effort level and a priority.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Product card with arrows and notes about the repeated category, the unexplained number and the Buy button.",
            caption: "The product card analysis, point by point",
          },
          {
            screen: "mapa-28",
            alt: "Two boards, fixes and innovations, with 28 points split into acquisition, conversion and retention.",
            caption: "The 28 points, by journey stage",
          },
          {
            screen: "prioridades",
            alt: "Table with the problem, action, expected impact, effort and priority of each point.",
            caption:
              "Part of the priority table: problem, action, impact and effort",
          },
        ],
      },
      changes: {
        title: "What I proposed",
        whyLabel: "Why",
        lead: {
          text: "I mapped 28 points. Here I detail the main ones, grouped into eight fronts.",
          link: "See all 28 points",
        },
        items: [
          {
            title: "The product page answers before it asks",
            body: [
              "A clear benefit at the top, easy-to-read dose and quantity, reviews close by and the buy button always in view. Shipping simulated right there, before the cart.",
            ],
            why: "Most people are lost between the page and the cart, and a shipping price at the end is a bad surprise.",
            layout: "duo",
            figures: [
              {
                screen: "produto",
                alt: "Triplo Magnésio product page at the time of the review.",
                caption: "Before: an unexplained number, no dosage or shipping",
              },
              {
                screen: "produto-proposta",
                alt: "Simulation of the proposed page: benefit at the top, daily dose, duration, price, button, shipping calculator and reviews.",
                caption:
                  "Simulation of the proposal: dosage, duration and shipping before the cart",
              },
            ],
          },
          {
            title: "The quiz leaves the menu",
            body: [
              "The store had a quiz that recommended the right vitamins for each person, but it was hidden in the menu. About 5% of visitors found it, and 15% of those who started reached the end. Among those who finished, 25% bought.",
              "I proposed bringing the questions into the body of the home page, with fewer steps, and using the result in the catalog with a “Recommended for you” badge.",
            ],
            why: "People who got a recommendation bought far more. The store's best argument was the one fewest people saw.",
            figures: [
              {
                screen: "quiz-na-pagina",
                alt: "Proposal: the first quiz question open in the middle of the home page.",
                caption: "Proposal: the quiz starts on the page itself",
              },
            ],
          },
          {
            title: "The first screen shows the way",
            body: [
              "The carousel took up more than the entire screen. Choosing by goal, such as sleep, energy or immunity, sat below it, out of sight. I proposed cutting the carousel to at most 80% of the height, with the goals already showing.",
              "On mobile, the plan called for lighter images, larger buttons and nothing overlapping.",
            ],
            why: "People who arrive not knowing what to buy decide by goal. That path has to show before they scroll.",
            layout: "duo",
            figures: [
              {
                screen: "tela-antes",
                alt: "Home page with the carousel filling the whole screen.",
                caption: "Before: only the carousel shows",
              },
              {
                screen: "tela-depois",
                alt: "Proposal with a shorter carousel and the choice by goal right below.",
                caption: "Proposal: the goals already show",
              },
            ],
          },
          {
            title: "A catalog that helps people choose",
            body: [
              "Goals become shortcuts at the top, and filters now cover active ingredient, form and dietary restriction. Cards get room to breathe, and the neon green goes away.",
              "On the card, the benefit becomes a tag, quantity and form come in, and the unexplained number goes out. “Buy” gives way to “See details”, so people understand before they decide.",
            ],
            why: "Someone who doesn't know which vitamin they want needs a path, not a list.",
            layout: "duo",
            figures: [
              {
                screen: "catalogo",
                alt: "Catalog with product cards and a side price filter.",
                caption: "Before: a price filter and an unexplained number",
              },
              {
                screen: "catalogo-proposta",
                alt: "Simulated catalog with goals at the top, side filters and cards with benefit, quantity and a See details button.",
                caption:
                  "Simulation of the proposal: goals, filters and cards that explain",
              },
            ],
          },
          {
            title: "The specialist joins the journey",
            body: [
              "The store offered chats with a nutritionist, but she was behind a chat icon in the corner of the page. People in doubt did not find out they could ask for help.",
              "I proposed naming the button and bringing the invitation to the product page and the cart, with the question “Not sure which one to choose?”. A section would introduce the professional, how she helps and her hours.",
            ],
            why: "In health, doubt stalls the purchase. Talking to someone who knows brings the confidence an ad cannot.",
            layout: "duo",
            figures: [
              {
                screen: "especialista",
                alt: "Product page with a small chat bubble in the left corner.",
                caption: "Before: help in a bubble in the corner of the page",
              },
              {
                screen: "especialista-proposta",
                alt: "Simulated product page with an invitation to talk to the nutritionist right below the purchase area.",
                caption:
                  "Simulation of the proposal: the invitation sits next to the decision",
              },
            ],
          },
          {
            title: "Save today, buy later",
            body: [
              "People who tapped “Save” without an account got a generic notice, with no reason to sign up. Their interest was lost there.",
              "I proposed explaining the benefit, leading to sign-up and showing the product already saved on return. From there, a reminder by email or WhatsApp picks up the conversation, including with people who left a cart halfway.",
            ],
            why: "Supplements call for comparison. Saving the product gives one reason to create an account and another to come back.",
            layout: "duo",
            figures: [
              {
                screen: "salvar",
                alt: "Gray notice saying you must sign in before adding a product to the list, partly covered by the chat bubble.",
                caption: "Before: a generic notice, covered by the chat",
              },
              {
                screen: "salvar-proposta",
                alt: "Simulated window to save Triplo Magnésio, with an email field and a reminder option.",
                caption:
                  "Simulation of the proposal: the benefit comes before sign-up",
              },
            ],
          },
          {
            title: "A checkout without surprises",
            body: [
              "Fewer steps, guest checkout, a shipping and discount summary in the cart, and return and security policies visible at payment.",
              "I also mapped what happened after the click: when a payment was declined, the order was canceled without trying another route.",
            ],
            why: "Only 19% of carts became orders.",
            figures: [],
          },
          {
            title: "A second purchase easier than the first",
            body: [
              "Bundles based on what people already buy, such as B12 with magnesium, and a repurchase email that opens a ready cart.",
              "The points program accounted for about 4% of sales and sat behind a discreet button in the corner. I proposed showing the reward on the product card, in the cart and at the end of the purchase. For subscriptions, reinforcing the benefits at sign-up and before each renewal.",
            ],
            why: "Supplements run out. The product should remember that before the person does.",
            figures: [],
          },
        ],
        all: {
          title: "All 28 points, one by one",
          note: "16 fixes and 12 innovations, by journey stage.",
          groups: [
            {
              label: "Acquisition",
              kinds: [
                {
                  label: "Fixes",
                  items: [
                    "Slow loading on mobile",
                    "Visual design and experience",
                    "Access to the nutritionist",
                    "Hidden, underused quiz",
                    "Store organization and filters",
                    "Social proof and authority",
                    "Clarity and trust in communication",
                    "First screen without a call to action",
                    "Visual quality of products",
                    "Guided, personalized journey",
                  ],
                },
                {
                  label: "Innovations",
                  items: [
                    "Design for every screen size",
                    "SEO",
                    "Visual review",
                    "Filters by goal, nutrient and format",
                    "Suggestions that change with the cart",
                    "Points visible along the journey",
                  ],
                },
              ],
            },
            {
              label: "Conversion",
              kinds: [
                {
                  label: "Fixes",
                  items: [
                    "Repeated information and rushed buttons",
                    "Missing benefits",
                    "Promotions and kits without clear value",
                    "Cart outside the expected pattern",
                    "Hidden points",
                  ],
                },
                {
                  label: "Innovations",
                  items: [
                    "New first screen layout",
                    "Products that complement each other",
                    "Quiz integrated with the home page and filters",
                  ],
                },
              ],
            },
            {
              label: "Retention",
              kinds: [
                {
                  label: "Fixes",
                  items: ["“Save” button without a clear purpose"],
                },
                {
                  label: "Innovations",
                  items: [
                    "List of products to buy later",
                    "Recovery of people who left without buying",
                    "Personalization with the specialist",
                  ],
                },
              ],
            },
          ],
        },
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Delivered",
            text: "A diagnosis with 28 prioritized points, a comparison with five stores and a six-month plan for product, CRM and media.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "I left the team a five-phase plan: quick fixes to the product page and quiz, checkout and bundles, retention, automation with A/B tests and a review of the metrics. The first hypothesis I would test is shipping on the product page, comparing how many visits reach the cart and how many carts become orders.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Checkout gets blamed too soon",
            body: "Abandonment at the end draws attention, but the biggest loss came much earlier.",
          },
          {
            title: "A busier step isn't always an error",
            body: "Payment above shipping looked like a tracking error. It was the path of people who already had an account.",
          },
          {
            title: "The best feature may be hidden",
            body: "The quiz, the points and the chat with a nutritionist already existed. Before creating something new, it pays to show what the store already has.",
          },
        ],
      },
    },
    es: {
      product: "Vitamine-se",
      status: "Diagnóstico",
      title: "Dónde se pierde la compra, de la página al pago",
      summary:
        "Vitamine-se vende suplementos por internet. Participé como consultor de growth design y UX/UI: leí el embudo, comparé la tienda con cinco competidores y organicé 28 puntos de mejora en un plan de seis meses.",
      facts: [
        {
          label: "Rol",
          value: "Consultor de Growth Design y UX/UI",
        },
        {
          label: "Período",
          value: "Jun – jul 2025",
        },
        {
          label: "Plataforma",
          value: "E-commerce",
        },
        {
          label: "Sector",
          value: "Suplementos",
        },
      ],
      hero: [
        {
          screen: "catalogo",
          alt: "Catálogo de Vitamine-se con tres columnas de productos.",
          caption: "Catálogo analizado, junio de 2025",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Quien compra suplementos quiere resultado y seguridad a la vez. Compara marcas, desconfía de las promesas y quiere saber el precio final antes de crear una cuenta.",
          "Miré la tienda entera, de la primera visita a la recompra. Algunos números ya mostraban por dónde se escapaba la venta:",
        ],
        stats: [
          { value: "80%", label: "de los usuarios llegaban desde el celular" },
          {
            value: "4×",
            label: "más tiempo de carga en el celular que en la computadora",
          },
          { value: "15%", label: "de los pagos eran rechazados" },
          {
            value: "9%",
            label: "de las suscripciones programadas en el mes se completaban",
          },
        ],
        statsNote:
          "Datos de julio de 2025. Pagos: promedio de 90 días. Suscripciones: últimos 30 días.",
        chart: {
          title: "Qué parte de las visitas llega a cada etapa",
          bars: [
            {
              label: "Visitas",
              value: 100,
              display: "100%",
            },
            {
              label: "Página de producto",
              value: 82.5,
              display: "82,5%",
            },
            {
              label: "Carrito",
              value: 6.6,
              display: "6,6%",
            },
            {
              label: "Envío",
              value: 2.1,
              display: "2,1%",
            },
            {
              label: "Pago",
              value: 3,
              display: "3%",
            },
            {
              label: "Pedidos",
              value: 1.3,
              display: "1,3%",
            },
          ],
          note: "28 de mayo a 24 de junio de 2025, proporción sobre el total de visitas. El pago tiene más sesiones que el envío porque quien ya tiene cuenta se salta esa etapa.",
        },
        closing:
          "Solo el 8% de las visitas a una página de producto llegaba al carrito. La mayor oportunidad estaba antes del checkout.",
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Primero los números",
            body: "Leí el embudo y los productos con mayor facturación. B12 y magnesio sumaban casi el 32%.",
          },
          {
            title: "La tienda al lado de las demás",
            body: "Comparé tarjeta, catálogo, página de producto, carrito y contenido con cinco competidores.",
          },
          {
            title: "Del hallazgo al plan",
            body: "Reuní 16 correcciones y 12 innovaciones, separadas en adquisición, conversión y retención. Cada problema recibió una forma de investigarlo, el impacto esperado, el esfuerzo y la prioridad.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Tarjeta de producto con flechas y notas sobre la categoría repetida, el número sin explicación y el botón Comprar.",
            caption: "El análisis de la tarjeta de producto, punto por punto",
          },
          {
            screen: "mapa-28",
            alt: "Dos cuadros, correcciones e innovaciones, con 28 puntos divididos en adquisición, conversión y retención.",
            caption: "Los 28 puntos, por etapa del recorrido",
          },
          {
            screen: "prioridades",
            alt: "Tabla con problema, acción, impacto esperado, esfuerzo y prioridad de cada punto.",
            caption:
              "Parte del cuadro de prioridades: problema, acción, impacto y esfuerzo",
          },
        ],
      },
      changes: {
        title: "Lo que propuse",
        whyLabel: "Por qué",
        lead: {
          text: "Mapeé 28 puntos. Aquí detallo los principales, reunidos en ocho frentes.",
          link: "Ver los 28 puntos",
        },
        items: [
          {
            title: "La página de producto responde antes de pedir",
            body: [
              "Beneficio claro arriba, dosis y cantidad fáciles de leer, opiniones cerca y el botón de compra siempre a la vista. El envío simulado ahí mismo, antes del carrito.",
            ],
            why: "Es entre la página y el carrito donde se pierde más gente, y el precio del envío al final es una mala sorpresa.",
            layout: "duo",
            figures: [
              {
                screen: "produto",
                alt: "Página del producto Triplo Magnésio en el momento del análisis.",
                caption: "Antes: un número suelto, sin dosis ni envío",
              },
              {
                screen: "produto-proposta",
                alt: "Simulación de la página propuesta: beneficio arriba, dosis diaria, duración, precio, botón, cálculo del envío y opiniones.",
                caption:
                  "Simulación de la propuesta: dosis, duración y envío antes del carrito",
              },
            ],
          },
          {
            title: "El quiz sale del menú",
            body: [
              "La tienda tenía un quiz que indicaba las vitaminas adecuadas para cada persona, pero estaba escondido en el menú. Cerca del 5% de los visitantes lo encontraba, y el 15% de quienes empezaban llegaba al final. Entre quienes terminaban, el 25% compraba.",
              "Propuse llevar las preguntas al cuerpo de la página de inicio, con menos etapas, y usar el resultado en el catálogo, con el sello “Recomendado para ti”.",
            ],
            why: "Quien recibía una recomendación compraba mucho más. El mejor argumento de la tienda era el que menos gente veía.",
            figures: [
              {
                screen: "quiz-na-pagina",
                alt: "Propuesta: la primera pregunta del quiz abierta en medio de la página de inicio.",
                caption: "Propuesta: el quiz empieza en la propia página",
              },
            ],
          },
          {
            title: "La primera pantalla muestra el camino",
            body: [
              "El carrusel ocupaba más que la pantalla entera. La elección por objetivo, como sueño, energía o inmunidad, quedaba debajo, fuera de la vista. Propuse reducir el carrusel a un máximo del 80% de la altura, con los objetivos ya visibles.",
              "En el celular, el plan pedía imágenes más livianas, botones más grandes y nada superpuesto.",
            ],
            why: "Quien llega sin saber qué comprar decide por el objetivo. Ese camino debe aparecer antes de desplazarse.",
            layout: "duo",
            figures: [
              {
                screen: "tela-antes",
                alt: "Página de inicio con el carrusel ocupando toda la pantalla.",
                caption: "Antes: solo aparece el carrusel",
              },
              {
                screen: "tela-depois",
                alt: "Propuesta con el carrusel más bajo y la elección por objetivo justo debajo.",
                caption: "Propuesta: los objetivos ya aparecen",
              },
            ],
          },
          {
            title: "Un catálogo que ayuda a elegir",
            body: [
              "Los objetivos se vuelven atajos arriba, y los filtros pasan a separar por activo, forma de consumo y restricción alimentaria. Las tarjetas ganan aire, y el verde neón sale.",
              "En la tarjeta, el beneficio se vuelve etiqueta, entran la cantidad y la forma de consumo, y el número sin explicación sale. El botón “Comprar” da lugar a “Ver detalles”, para que la persona entienda antes de decidir.",
            ],
            why: "Quien no sabe qué vitamina quiere necesita un camino, no una lista.",
            layout: "duo",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo con tarjetas de producto y filtro lateral de precio.",
                caption:
                  "Antes: un filtro de precio y un número sin explicación",
              },
              {
                screen: "catalogo-proposta",
                alt: "Simulación del catálogo con objetivos arriba, filtros laterales y tarjetas con beneficio, cantidad y el botón Ver detalles.",
                caption:
                  "Simulación de la propuesta: objetivos, filtros y tarjetas que explican",
              },
            ],
          },
          {
            title: "La especialista entra en el recorrido",
            body: [
              "La tienda ofrecía conversar con una nutricionista, pero ella quedaba detrás de un ícono de chat en la esquina de la página. Quien tenía dudas no descubría que podía pedir ayuda.",
              "Propuse ponerle nombre al botón y llevar la invitación a la página de producto y al carrito, con la pregunta “¿No sabes cuál elegir?”. Una sección presentaría a la profesional, cómo ayuda y su horario de atención.",
            ],
            why: "En salud, la duda frena la compra. Hablar con quien sabe da la seguridad que el anuncio no da.",
            layout: "duo",
            figures: [
              {
                screen: "especialista",
                alt: "Página de producto con el globo de chat pequeño en la esquina izquierda.",
                caption:
                  "Antes: la ayuda en un globo en la esquina de la página",
              },
              {
                screen: "especialista-proposta",
                alt: "Simulación de la página de producto con una invitación a hablar con la nutricionista justo debajo de la compra.",
                caption:
                  "Simulación de la propuesta: la invitación aparece junto a la decisión",
              },
            ],
          },
          {
            title: "Guardar hoy, comprar después",
            body: [
              "Quien tocaba “Guardar” sin tener cuenta recibía un aviso genérico, sin un motivo para registrarse. El interés se perdía ahí.",
              "Propuse explicar la ventaja, llevar al registro y mostrar el producto ya guardado al volver. A partir de ahí, un recordatorio por correo o WhatsApp retoma la conversación, incluso con quien dejó el carrito a medias.",
            ],
            why: "Un suplemento pide comparación. Guardar el producto da un motivo para crear la cuenta y otro para volver.",
            layout: "duo",
            figures: [
              {
                screen: "salvar",
                alt: "Aviso gris que dice que hay que iniciar sesión antes de agregar un producto a la lista, cubierto en parte por el globo de chat.",
                caption: "Antes: un aviso genérico, cubierto por el chat",
              },
              {
                screen: "salvar-proposta",
                alt: "Simulación de la ventana para guardar Triplo Magnésio, con campo de correo y opción de recordatorio.",
                caption:
                  "Simulación de la propuesta: la ventaja viene antes del registro",
              },
            ],
          },
          {
            title: "Un checkout sin sorpresas",
            body: [
              "Menos etapas, compra como invitado, resumen de envío y descuento ya en el carrito, y las políticas de cambio y seguridad visibles al pagar.",
              "También mapeé lo que pasaba después del clic: cuando el pago era rechazado, el pedido se cancelaba, sin intentar otro camino.",
            ],
            why: "Solo el 19% de los carritos se volvía pedido.",
            figures: [],
          },
          {
            title: "Una segunda compra más fácil que la primera",
            body: [
              "Combinaciones a partir de lo que la gente ya lleva, como B12 con magnesio, y un email de recompra que abre el carrito listo.",
              "El programa de puntos representaba cerca del 4% de las ventas y estaba en un botón discreto en la esquina. Propuse mostrar el beneficio en la tarjeta del producto, en el carrito y al final de la compra. En la suscripción, reforzar las ventajas al contratar y antes de cada renovación.",
            ],
            why: "El suplemento se acaba. El producto debe recordarlo antes que la persona.",
            figures: [],
          },
        ],
        all: {
          title: "Los 28 puntos, uno a uno",
          note: "16 correcciones y 12 innovaciones, por etapa del recorrido.",
          groups: [
            {
              label: "Adquisición",
              kinds: [
                {
                  label: "Correcciones",
                  items: [
                    "Carga lenta en el celular",
                    "Diseño visual y experiencia",
                    "Acceso a la nutricionista",
                    "Quiz escondido y poco usado",
                    "Organización de la tienda y filtros",
                    "Prueba social y autoridad",
                    "Claridad y confianza en la comunicación",
                    "Primera pantalla sin llamada a la acción",
                    "Calidad visual de los productos",
                    "Recorrido guiado y personalizado",
                  ],
                },
                {
                  label: "Innovaciones",
                  items: [
                    "Diseño para todos los tamaños de pantalla",
                    "SEO",
                    "Revisión visual",
                    "Filtros por objetivo, nutriente y formato",
                    "Sugerencias que cambian con el carrito",
                    "Puntos visibles a lo largo del recorrido",
                  ],
                },
              ],
            },
            {
              label: "Conversión",
              kinds: [
                {
                  label: "Correcciones",
                  items: [
                    "Información repetida y botones apresurados",
                    "Beneficios ausentes",
                    "Promociones y kits sin valor claro",
                    "Carrito fuera del patrón esperado",
                    "Puntos escondidos",
                  ],
                },
                {
                  label: "Innovaciones",
                  items: [
                    "Nueva organización de la primera pantalla",
                    "Productos que se complementan",
                    "Quiz integrado a la página de inicio y a los filtros",
                  ],
                },
              ],
            },
            {
              label: "Retención",
              kinds: [
                {
                  label: "Correcciones",
                  items: ["Botón “Guardar” sin función clara"],
                },
                {
                  label: "Innovaciones",
                  items: [
                    "Lista de productos para comprar después",
                    "Recuperación de quien salió sin comprar",
                    "Personalización con la especialista",
                  ],
                },
              ],
            },
          ],
        },
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Entregado",
            text: "Diagnóstico con 28 puntos priorizados, comparativo con cinco tiendas y un plan de seis meses para producto, relación con clientes y medios.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Le dejé al equipo un plan en cinco fases: ajustes rápidos en la página de producto y en el quiz, checkout y kits, retención, automatización con pruebas A/B y revisión de los indicadores. La primera hipótesis que probaría es el envío en la página de producto, comparando cuántas visitas llegan al carrito y cuántos carritos se vuelven pedido.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "El checkout carga con la culpa demasiado pronto",
            body: "El abandono al final llama la atención, pero la mayor pérdida estaba mucho antes.",
          },
          {
            title: "Una etapa con más gente no siempre es un error",
            body: "El pago por encima del envío parecía un error de medición. Era el camino de quien ya tenía cuenta.",
          },
          {
            title: "El mejor recurso puede estar escondido",
            body: "El quiz, los puntos y el chat con una nutricionista ya existían. Antes de crear algo nuevo, conviene mostrar mejor lo que la tienda ya tiene.",
          },
        ],
      },
    },
  },
};

export default story;
