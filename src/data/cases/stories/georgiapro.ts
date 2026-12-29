import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "georgiapro",
  cover: "produto.webp",
  screens: {
    "arvore-de-produtos": {
      file: "arvore-de-produtos.webp",
      width: 3600,
      height: 1420,
      frame: "plain",
      mobile: { file: "arvore-de-produtos-m.webp", width: 1620, height: 680 },
    },
    produto: {
      file: "produto.webp",
      width: 2400,
      height: 1723,
      frame: "desktop",
      mobile: {
        file: "produto-m.webp",
        width: 1188,
        height: 1580,
      },
    },
    tv: {
      file: "tv.webp",
      width: 2400,
      height: 1417,
      frame: "desktop",
    },
    preco: {
      file: "preco.webp",
      width: 2400,
      height: 1118,
      frame: "desktop",
    },
    conta: {
      file: "conta.webp",
      width: 2400,
      height: 1404,
      frame: "desktop",
      mobile: {
        file: "conta-m.webp",
        width: 1200,
        height: 1114,
      },
    },
    retirada: {
      file: "retirada.webp",
      width: 2400,
      height: 1420,
      frame: "desktop",
    },
    afiliado: {
      file: "afiliado.webp",
      width: 2400,
      height: 1600,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "GeorgiaPro",
      status: "Design aprovado",
      title: "Um e-commerce com data para estrear na TV",
      summary:
        "A GeorgiaPro já tinha lojas físicas de materiais de construção nos Estados Unidos e queria vender on-line. Havia um prazo que não mudava: a empresa ia patrocinar um programa de TV sobre reformas. Começamos a vender pela Shopify enquanto eu desenhava a plataforma própria, que foi aprovada pelo cliente.",
      facts: [
        {
          label: "Papel",
          value: "Product Designer",
        },
        {
          label: "Período",
          value: "Abr – out 2024",
        },
        {
          label: "Plataforma",
          value: "E-commerce",
        },
        {
          label: "Setor",
          value: "Construção, B2B2C",
        },
      ],
      hero: [
        {
          screen: "produto",
          alt: "Página de um piso vinílico com preço por pé quadrado e por caixa, cor e tamanho.",
          caption: "Página de produto",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "O dono chegou com uma grande ideia: construir o próprio e-commerce e crescer para além das lojas. Conversando, descobrimos o motivo da pressa. A empresa seria patrocinadora de um programa de reformas na TV americana, e a loja precisava estar no ar e funcionando até lá.",
          "O projeto todo tinha seis meses, mas a loja precisava estar pronta em três. Desenvolver uma plataforma inteira nesse tempo era arriscado, e estrear na TV sem nunca ter feito uma entrega on-line era mais ainda.",
          "Eu era o único Product Designer do projeto, com o apoio ocasional de um especialista em growth e de um desenvolvedor.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Perguntar o porquê da data",
            body: "A conversa sobre o programa de TV mudou o plano. O objetivo deixou de ser só construir a loja e passou a ser chegar à estreia já sabendo operar.",
          },
          {
            title: "Pesquisar enquanto desenha",
            body: "Enquanto eu desenhava a plataforma, corria uma sequência de pesquisas: concorrentes, personas e as regras do mercado americano.",
          },
          {
            title: "Voltar ao Figma",
            body: "No meio do caminho, o dono trouxe uma informação nova: os principais clientes dele eram empresas. Voltamos à ideação e ajustamos também a arquitetura do código.",
          },
        ],
        figures: [
          {
            screen: "arvore-de-produtos",
            alt: "Diagrama do catálogo de pisos, dividido por tipo de material e coleção.",
            caption: "O catálogo de pisos organizado antes de virar menu",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Vender antes de ter a plataforma pronta",
            body: [
              "Recomendamos abrir a operação on-line em uma semana, pela Shopify. A loja foi ao ar para testar o estoque, a entrega e os custos com pedidos de verdade. As primeiras vendas foram poucas, e o objetivo dessa fase era aprender a operar. A plataforma própria seguia em paralelo.",
            ],
            why: "Erro de estoque ou de entrega custa pouco com dez pedidos. Depois de aparecer na TV, custa muito mais.",
            figures: [
              {
                screen: "tv",
                alt: "Página inicial com categorias e uma faixa que sorteia uma reforma completa com o programa de TV.",
                caption: "A promoção ligada ao programa de TV",
              },
            ],
          },
          {
            title: "Duas lojas dentro de uma",
            body: [
              "Empresas e consumidores finais passaram a ter cadastros, produtos e preços diferentes, sem abrir mão de nenhum dos dois. Quem entra com a conta profissional vê o próprio preço ao lado do preço comum.",
            ],
            why: "As empresas eram os principais clientes. E o preço delas não podia ficar visível para todo mundo.",
            figures: [
              {
                screen: "preco",
                alt: "Produtos com o preço da conta profissional em destaque e o preço comum riscado.",
                caption: "O preço de quem tem conta profissional",
              },
              {
                screen: "conta",
                alt: "Cadastro de conta empresarial com dados da empresa e lista de benefícios.",
                caption: "Cadastro de empresa",
              },
            ],
          },
          {
            title: "Comprar pelas regras de lá",
            body: [
              "Nos Estados Unidos, o imposto muda conforme o lugar e só fecha no fim da compra. Empresas informam o registro fiscal, e algumas têm isenção. O fluxo trata cada caso e ainda permite retirar o pedido na loja.",
            ],
            why: "Desenhamos do Brasil para clientes americanos e brasileiros que vivem lá. O que é óbvio aqui podia estar errado lá.",
            figures: [
              {
                screen: "retirada",
                alt: "Etapa de retirada na loja de Marietta, com datas e resumo do pedido.",
                caption: "Retirada na loja",
              },
            ],
          },
          {
            title: "Quem está na obra também vende",
            body: [
              "Desenhamos um programa de afiliados. O profissional compartilha um código com o cliente, que ganha desconto, e recebe comissão por venda. Um painel mostra pedidos, comissões e produtos mais vendidos.",
            ],
            why: "Quem decide o material muitas vezes é o profissional que está na casa do cliente.",
            figures: [
              {
                screen: "afiliado",
                alt: "Painel do afiliado com código para compartilhar, pedidos, comissões e produtos mais vendidos.",
                caption: "Painel do afiliado",
              },
            ],
          },
        ],
      },
      results: {
        title: "O que foi entregue",
        items: [
          {
            date: "Shopify",
            text: "Loja no ar, com as primeiras vendas on-line.",
          },
          {
            date: "Plataforma própria",
            text: "Design aprovado pelo cliente: loja, produto, compra, conta profissional e painel do afiliado.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Levar para a plataforma própria o que a operação na Shopify ensinar sobre estoque, entrega e custo. E medir quantos profissionais fazem a segunda compra e quanto da venda vem de fora da região das lojas.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Perguntar cedo quem paga a conta",
            body: "O pedido era uma loja para o consumidor final. Os principais clientes eram empresas, e isso só apareceu com o desenho em andamento. Mudaram os cadastros, os preços, os produtos e até a arquitetura do código. Hoje, quem mais compra e como compra é uma das minhas primeiras perguntas.",
          },
        ],
      },
    },
    en: {
      product: "GeorgiaPro",
      status: "Design approved",
      title: "An online store with a TV premiere date",
      summary:
        "GeorgiaPro already had physical building materials stores in the United States and wanted to sell online. One deadline would not move: the company was going to sponsor a TV show about home renovation. We started selling on Shopify while I designed the custom platform, which the client approved.",
      facts: [
        {
          label: "Role",
          value: "Product Designer",
        },
        {
          label: "Period",
          value: "Apr – Oct 2024",
        },
        {
          label: "Platform",
          value: "E-commerce",
        },
        {
          label: "Industry",
          value: "Construction, B2B2C",
        },
      ],
      hero: [
        {
          screen: "produto",
          alt: "Vinyl flooring page with price per square foot and per case, color and size.",
          caption: "Product page",
        },
      ],
      context: {
        title: "The context",
        body: [
          "The owner came with a big idea: build his own online store and grow beyond the physical ones. As we talked, we found out why he was in a hurry. The company would sponsor a renovation show on American TV, and the store had to be up and running by then.",
          "The whole project had six months, but the store had to be ready in three. Developing an entire platform in that time was risky, and premiering on TV without ever having made an online delivery was even riskier.",
          "I was the only Product Designer on the project, with occasional support from a growth specialist and a developer.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Asking why the date",
            body: "The conversation about the TV show changed the plan. The goal was no longer just to build the store, but to reach the premiere already knowing how to run it.",
          },
          {
            title: "Researching while designing",
            body: "While I designed the platform, a series of research efforts was running: competitors, personas and the rules of the American market.",
          },
          {
            title: "Going back to Figma",
            body: "Midway, the owner brought new information: his main customers were companies. We went back to ideation and adjusted the code architecture as well.",
          },
        ],
        figures: [
          {
            screen: "arvore-de-produtos",
            alt: "Diagram of the flooring catalog, split by type of material and collection.",
            caption: "The flooring catalog, organized before it became a menu",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "Sell before the platform is ready",
            body: [
              "We recommended opening the online operation within a week, on Shopify. The store went live to test inventory, delivery and costs with real orders. The first sales were few, and the goal of this phase was to learn how to operate. The custom platform moved forward in parallel.",
            ],
            why: "A stock or delivery mistake costs little with ten orders. After being on TV, it costs much more.",
            figures: [
              {
                screen: "tv",
                alt: "Home page with categories and a banner raffling a complete home makeover with the TV show.",
                caption: "The promotion tied to the TV show",
              },
            ],
          },
          {
            title: "Two stores inside one",
            body: [
              "Companies and end customers got different sign-ups, products and prices, without giving up on either. People with a professional account see their own price next to the regular one.",
            ],
            why: "Companies were the main customers. And their prices couldn't be visible to everyone.",
            figures: [
              {
                screen: "preco",
                alt: "Products with the professional account price highlighted and the regular price crossed out.",
                caption: "The price for professional accounts",
              },
              {
                screen: "conta",
                alt: "Business account sign-up with company details and a list of benefits.",
                caption: "Business sign-up",
              },
            ],
          },
          {
            title: "Buying by local rules",
            body: [
              "In the United States, sales tax changes by location and is only settled at the end of the purchase. Companies provide their tax ID, and some are exempt. The flow handles each case and also allows store pickup.",
            ],
            why: "We designed from Brazil for American customers and Brazilians living there. What is obvious here could be wrong there.",
            figures: [
              {
                screen: "retirada",
                alt: "Pickup step at the Marietta store, with dates and order summary.",
                caption: "Store pickup",
              },
            ],
          },
          {
            title: "People on site sell too",
            body: [
              "We designed an affiliate program. Professionals share a code with their clients, who get a discount, and earn a commission on each sale. A dashboard shows orders, commissions and best-selling products.",
            ],
            why: "The person choosing the material is often the professional at the client's home.",
            figures: [
              {
                screen: "afiliado",
                alt: "Affiliate dashboard with a code to share, orders, commissions and best-selling products.",
                caption: "Affiliate dashboard",
              },
            ],
          },
        ],
      },
      results: {
        title: "What was delivered",
        items: [
          {
            date: "Shopify",
            text: "Store live, with the first online sales.",
          },
          {
            date: "Custom platform",
            text: "Design approved by the client: store, product, checkout, professional account and affiliate dashboard.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Bring to the custom platform what the Shopify operation teaches about inventory, delivery and cost. And measure how many professionals make a second purchase and how much revenue comes from outside the stores' region.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Ask early who pays the bill",
            body: "The request was a store for end customers. The main customers were companies, and that only came up with the design under way. Sign-ups, prices, products and even the code architecture changed. Today, who buys the most and how they buy is one of my first questions.",
          },
        ],
      },
    },
    es: {
      product: "GeorgiaPro",
      status: "Diseño aprobado",
      title: "Un e-commerce con fecha de estreno en la TV",
      summary:
        "GeorgiaPro ya tenía tiendas físicas de materiales de construcción en Estados Unidos y quería vender online. Había un plazo que no cambiaba: la empresa iba a patrocinar un programa de TV sobre reformas. Empezamos a vender con Shopify mientras yo diseñaba la plataforma propia, que el cliente aprobó.",
      facts: [
        {
          label: "Rol",
          value: "Product Designer",
        },
        {
          label: "Período",
          value: "Abr – oct 2024",
        },
        {
          label: "Plataforma",
          value: "E-commerce",
        },
        {
          label: "Sector",
          value: "Construcción, B2B2C",
        },
      ],
      hero: [
        {
          screen: "produto",
          alt: "Página de un piso vinílico con precio por pie cuadrado y por caja, color y tamaño.",
          caption: "Página de producto",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "El dueño llegó con una gran idea: construir su propio e-commerce y crecer más allá de las tiendas. Conversando, descubrimos el motivo de la prisa. La empresa sería patrocinadora de un programa de reformas en la TV estadounidense, y la tienda tenía que estar en línea y funcionando para entonces.",
          "Todo el proyecto tenía seis meses, pero la tienda debía estar lista en tres. Desarrollar una plataforma entera en ese tiempo era arriesgado, y estrenar en la TV sin haber hecho nunca una entrega online lo era todavía más.",
          "Yo era el único Product Designer del proyecto, con el apoyo ocasional de un especialista en growth y de un desarrollador.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Preguntar el porqué de la fecha",
            body: "La conversación sobre el programa de TV cambió el plan. El objetivo dejó de ser solo construir la tienda y pasó a ser llegar al estreno ya sabiendo operar.",
          },
          {
            title: "Investigar mientras se diseña",
            body: "Mientras yo diseñaba la plataforma, corría una secuencia de investigaciones: competidores, personas y las reglas del mercado estadounidense.",
          },
          {
            title: "Volver a Figma",
            body: "A mitad de camino, el dueño trajo una información nueva: sus principales clientes eran empresas. Volvimos a la ideación y ajustamos también la arquitectura del código.",
          },
        ],
        figures: [
          {
            screen: "arvore-de-produtos",
            alt: "Diagrama del catálogo de pisos, dividido por tipo de material y colección.",
            caption:
              "El catálogo de pisos organizado antes de convertirse en menú",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "Vender antes de tener la plataforma lista",
            body: [
              "Recomendamos abrir la operación online en una semana, con Shopify. La tienda salió en línea para probar el inventario, la entrega y los costos con pedidos reales. Las primeras ventas fueron pocas, y el objetivo de esa fase era aprender a operar. La plataforma propia avanzaba en paralelo.",
            ],
            why: "Un error de inventario o de entrega cuesta poco con diez pedidos. Después de aparecer en la TV, cuesta mucho más.",
            figures: [
              {
                screen: "tv",
                alt: "Página de inicio con categorías y una franja que sortea una reforma completa con el programa de TV.",
                caption: "La promoción ligada al programa de TV",
              },
            ],
          },
          {
            title: "Dos tiendas dentro de una",
            body: [
              "Las empresas y los consumidores finales pasaron a tener registros, productos y precios diferentes, sin renunciar a ninguno de los dos. Quien entra con la cuenta profesional ve su propio precio al lado del precio común.",
            ],
            why: "Las empresas eran los principales clientes. Y su precio no podía quedar visible para todos.",
            figures: [
              {
                screen: "preco",
                alt: "Productos con el precio de la cuenta profesional destacado y el precio común tachado.",
                caption: "El precio de quien tiene cuenta profesional",
              },
              {
                screen: "conta",
                alt: "Registro de cuenta empresarial con datos de la empresa y lista de beneficios.",
                caption: "Registro de empresa",
              },
            ],
          },
          {
            title: "Comprar con las reglas de allá",
            body: [
              "En Estados Unidos, el impuesto cambia según el lugar y solo se define al final de la compra. Las empresas informan su registro fiscal, y algunas tienen exención. El flujo trata cada caso y también permite retirar el pedido en la tienda.",
            ],
            why: "Diseñamos desde Brasil para clientes estadounidenses y brasileños que viven allá. Lo que es obvio aquí podía estar mal allá.",
            figures: [
              {
                screen: "retirada",
                alt: "Etapa de retiro en la tienda de Marietta, con fechas y resumen del pedido.",
                caption: "Retiro en la tienda",
              },
            ],
          },
          {
            title: "Quien está en la obra también vende",
            body: [
              "Diseñamos un programa de afiliados. El profesional comparte un código con el cliente, que recibe un descuento, y gana una comisión por venta. Un panel muestra pedidos, comisiones y productos más vendidos.",
            ],
            why: "Quien decide el material muchas veces es el profesional que está en la casa del cliente.",
            figures: [
              {
                screen: "afiliado",
                alt: "Panel del afiliado con código para compartir, pedidos, comisiones y productos más vendidos.",
                caption: "Panel del afiliado",
              },
            ],
          },
        ],
      },
      results: {
        title: "Lo que se entregó",
        items: [
          {
            date: "Shopify",
            text: "Tienda en línea, con las primeras ventas online.",
          },
          {
            date: "Plataforma propia",
            text: "Diseño aprobado por el cliente: tienda, producto, compra, cuenta profesional y panel del afiliado.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Llevar a la plataforma propia lo que la operación en Shopify enseñe sobre inventario, entrega y costo. Y medir cuántos profesionales hacen una segunda compra y cuánto de la venta viene de fuera de la región de las tiendas.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "Preguntar pronto quién paga la cuenta",
            body: "El pedido era una tienda para el consumidor final. Los principales clientes eran empresas, y eso solo apareció con el diseño en marcha. Cambiaron los registros, los precios, los productos y hasta la arquitectura del código. Hoy, quién compra más y cómo compra es una de mis primeras preguntas.",
          },
        ],
      },
    },
  },
};

export default story;
