import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "vitamine-se",
  cover: "catalogo.webp",
  screens: {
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
      width: 824,
      height: 650,
      frame: "card",
    },
  },
  content: {
    pt: {
      product: "Vitamine-se",
      status: "Diagnóstico",
      title: "Onde a compra se perde, da página ao pagamento",
      summary:
        "A Vitamine-se vende suplementos pela internet. Participei como consultor de growth design e UX/UI: li um mês do funil, comparei a loja com cinco concorrentes e transformei os pontos de perda em hipóteses prontas para testar.",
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
          "O funil de um mês mostrou onde essa pessoa desistia:",
        ],
        chart: {
          title: "De cada 100 visitas, quantas chegam a cada etapa",
          bars: [
            {
              label: "Visitas",
              value: 100,
              display: "100",
            },
            {
              label: "Página de produto",
              value: 82,
              display: "82",
            },
            {
              label: "Carrinho",
              value: 7,
              display: "7",
            },
            {
              label: "Entrega",
              value: 2,
              display: "2",
            },
            {
              label: "Pagamento",
              value: 3,
              display: "3",
            },
            {
              label: "Pedidos",
              value: 1,
              display: "1",
            },
          ],
          note: "28 de maio a 24 de junho de 2025, valores arredondados. O pagamento tem mais sessões do que a entrega porque quem já tem conta pula essa etapa.",
        },
        closing:
          "Em cada 100 visitas a uma página de produto, 8 chegavam ao carrinho. A maior oportunidade estava antes do checkout.",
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
            title: "Do achado ao teste",
            body: "Cada problema virou uma hipótese com a forma de investigar: mapa de calor, teste de usabilidade ou simulação.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Cartão de produto com setas e anotações sobre a categoria repetida, o número sem explicação e o botão Comprar.",
            caption: "A análise do cartão de produto, ponto a ponto",
          },
        ],
      },
      changes: {
        title: "O que propus",
        whyLabel: "Por quê",
        items: [
          {
            title: "A página de produto responde antes de pedir",
            body: [
              "Benefício claro no topo, dose e quantidade fáceis de ler, avaliações por perto e o botão de compra sempre à vista. O frete simulado ali mesmo, antes do carrinho.",
            ],
            why: "É entre a página e o carrinho que mais gente se perde, e preço de frete no fim é surpresa ruim.",
            figures: [
              {
                screen: "produto",
                alt: "Página do produto Triplo Magnésio na época da análise.",
                caption: "Página de produto analisada",
              },
            ],
          },
          {
            title: "Um catálogo que ajuda a escolher",
            body: [
              "Filtros por objetivo e por vitamina, ordem que faz sentido e espaço entre os produtos. No cartão, a informação que ajuda a comparar vem antes do botão.",
            ],
            why: "Quem não sabe qual vitamina quer precisa de um caminho, não de uma lista.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo com cartões de produto e filtro lateral de preço.",
                caption: "O catálogo que existia, com poucos filtros",
              },
            ],
          },
          {
            title: "Um checkout sem surpresa",
            body: [
              "Menos etapas, compra como convidado, resumo de frete e desconto já no carrinho, e as políticas de troca e segurança visíveis na hora de pagar.",
            ],
            why: "De cada cinco carrinhos, só um virava pedido.",
            figures: [],
          },
          {
            title: "A segunda compra mais fácil que a primeira",
            body: [
              "Combinações a partir do que as pessoas já levam, como B12 com magnésio, e um e-mail de recompra que abre o carrinho pronto.",
            ],
            why: "Suplemento acaba. O produto precisa lembrar disso antes da pessoa.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Entregue",
            text: "Leitura do funil, comparativo com cinco lojas e lista de hipóteses com o diagnóstico de cada uma.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Deixei para o time a lista de hipóteses, com a forma de investigar cada uma. A primeira que eu testaria é o frete na página de produto, comparando quantas visitas chegam ao carrinho e quantos carrinhos viram pedido.",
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
        ],
      },
    },
    en: {
      product: "Vitamine-se",
      status: "Diagnosis",
      title: "Where the purchase gets lost, from page to payment",
      summary:
        "Vitamine-se sells supplements online. I took part as a growth design and UX/UI consultant: I read a month of its funnel, compared the store with five competitors and turned the drop-off points into hypotheses ready to test.",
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
          "One month of funnel data showed where that person gave up:",
        ],
        chart: {
          title: "Out of every 100 visits, how many reach each step",
          bars: [
            {
              label: "Visits",
              value: 100,
              display: "100",
            },
            {
              label: "Product page",
              value: 82,
              display: "82",
            },
            {
              label: "Cart",
              value: 7,
              display: "7",
            },
            {
              label: "Shipping",
              value: 2,
              display: "2",
            },
            {
              label: "Payment",
              value: 3,
              display: "3",
            },
            {
              label: "Orders",
              value: 1,
              display: "1",
            },
          ],
          note: "May 28 to June 24, 2025, rounded values. Payment has more sessions than shipping because people with an account skip that step.",
        },
        closing:
          "Out of every 100 product page visits, 8 reached the cart. The biggest opportunity came before checkout.",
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
            title: "From finding to test",
            body: "Each problem became a hypothesis with a way to investigate it: heatmap, usability test or simulation.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Product card with arrows and notes about the repeated category, the unexplained number and the Buy button.",
            caption: "The product card analysis, point by point",
          },
        ],
      },
      changes: {
        title: "What I proposed",
        whyLabel: "Why",
        items: [
          {
            title: "The product page answers before it asks",
            body: [
              "A clear benefit at the top, easy-to-read dose and quantity, reviews close by and the buy button always in view. Shipping simulated right there, before the cart.",
            ],
            why: "Most people are lost between the page and the cart, and a shipping price at the end is a bad surprise.",
            figures: [
              {
                screen: "produto",
                alt: "Triplo Magnésio product page at the time of the review.",
                caption: "Product page reviewed",
              },
            ],
          },
          {
            title: "A catalog that helps people choose",
            body: [
              "Filters by goal and by vitamin, an order that makes sense and space between products. On the card, information that helps comparison comes before the button.",
            ],
            why: "Someone who doesn't know which vitamin they want needs a path, not a list.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catalog with product cards and a side price filter.",
                caption: "The existing catalog, with few filters",
              },
            ],
          },
          {
            title: "A checkout without surprises",
            body: [
              "Fewer steps, guest checkout, a shipping and discount summary in the cart, and return and security policies visible at payment.",
            ],
            why: "Out of every five carts, only one became an order.",
            figures: [],
          },
          {
            title: "A second purchase easier than the first",
            body: [
              "Bundles based on what people already buy, such as B12 with magnesium, and a repurchase email that opens a ready cart.",
            ],
            why: "Supplements run out. The product should remember that before the person does.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "Delivered",
            text: "Funnel reading, comparison with five stores and a list of hypotheses with a diagnosis for each.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "I left the team the list of hypotheses, with a way to investigate each one. The first I would test is shipping on the product page, comparing how many visits reach the cart and how many carts become orders.",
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
        ],
      },
    },
    es: {
      product: "Vitamine-se",
      status: "Diagnóstico",
      title: "Dónde se pierde la compra, de la página al pago",
      summary:
        "Vitamine-se vende suplementos por internet. Participé como consultor de growth design y UX/UI: leí un mes del embudo, comparé la tienda con cinco competidores y convertí los puntos de pérdida en hipótesis listas para probar.",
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
          "El embudo de un mes mostró dónde desistía esa persona:",
        ],
        chart: {
          title: "De cada 100 visitas, cuántas llegan a cada etapa",
          bars: [
            {
              label: "Visitas",
              value: 100,
              display: "100",
            },
            {
              label: "Página de producto",
              value: 82,
              display: "82",
            },
            {
              label: "Carrito",
              value: 7,
              display: "7",
            },
            {
              label: "Envío",
              value: 2,
              display: "2",
            },
            {
              label: "Pago",
              value: 3,
              display: "3",
            },
            {
              label: "Pedidos",
              value: 1,
              display: "1",
            },
          ],
          note: "28 de mayo a 24 de junio de 2025, valores redondeados. El pago tiene más sesiones que el envío porque quien ya tiene cuenta se salta esa etapa.",
        },
        closing:
          "De cada 100 visitas a una página de producto, 8 llegaban al carrito. La mayor oportunidad estaba antes del checkout.",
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
            title: "Del hallazgo a la prueba",
            body: "Cada problema se volvió una hipótesis con su forma de investigar: mapa de calor, prueba de usabilidad o simulación.",
          },
        ],
        figures: [
          {
            screen: "analise-do-card",
            alt: "Tarjeta de producto con flechas y notas sobre la categoría repetida, el número sin explicación y el botón Comprar.",
            caption: "El análisis de la tarjeta de producto, punto por punto",
          },
        ],
      },
      changes: {
        title: "Lo que propuse",
        whyLabel: "Por qué",
        items: [
          {
            title: "La página de producto responde antes de pedir",
            body: [
              "Beneficio claro arriba, dosis y cantidad fáciles de leer, opiniones cerca y el botón de compra siempre a la vista. El envío simulado ahí mismo, antes del carrito.",
            ],
            why: "Es entre la página y el carrito donde se pierde más gente, y el precio del envío al final es una mala sorpresa.",
            figures: [
              {
                screen: "produto",
                alt: "Página del producto Triplo Magnésio en el momento del análisis.",
                caption: "Página de producto analizada",
              },
            ],
          },
          {
            title: "Un catálogo que ayuda a elegir",
            body: [
              "Filtros por objetivo y por vitamina, un orden que tenga sentido y espacio entre los productos. En la tarjeta, la información que ayuda a comparar viene antes del botón.",
            ],
            why: "Quien no sabe qué vitamina quiere necesita un camino, no una lista.",
            figures: [
              {
                screen: "catalogo",
                alt: "Catálogo con tarjetas de producto y filtro lateral de precio.",
                caption: "El catálogo existente, con pocos filtros",
              },
            ],
          },
          {
            title: "Un checkout sin sorpresas",
            body: [
              "Menos etapas, compra como invitado, resumen de envío y descuento ya en el carrito, y las políticas de cambio y seguridad visibles al pagar.",
            ],
            why: "De cada cinco carritos, solo uno se volvía pedido.",
            figures: [],
          },
          {
            title: "Una segunda compra más fácil que la primera",
            body: [
              "Combinaciones a partir de lo que la gente ya lleva, como B12 con magnesio, y un email de recompra que abre el carrito listo.",
            ],
            why: "El suplemento se acaba. El producto debe recordarlo antes que la persona.",
            figures: [],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "Entregado",
            text: "Lectura del embudo, comparativo con cinco tiendas y lista de hipótesis con el diagnóstico de cada una.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Le dejé al equipo la lista de hipótesis, con la forma de investigar cada una. La primera que probaría es el envío en la página de producto, comparando cuántas visitas llegan al carrito y cuántos carritos se vuelven pedido.",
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
        ],
      },
    },
  },
};

export default story;
