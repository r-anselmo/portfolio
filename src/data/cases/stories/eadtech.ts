import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "eadtech",
  cover: "interesses.webp",
  screens: {
    "diagrama-afinidade": {
      file: "diagrama-afinidade.webp",
      width: 3310,
      height: 1350,
      frame: "plain",
      mobile: { file: "diagrama-afinidade-m.webp", width: 660, height: 1050 },
    },
    "aula-celular": {
      file: "aula-celular.webp",
      width: 1170,
      height: 2532,
    },
    "inicio-celular": {
      file: "inicio-celular.webp",
      width: 1170,
      height: 2532,
    },
    "ranking-celular": {
      file: "ranking-celular.webp",
      width: 1170,
      height: 2532,
    },
    "torneios-antes": {
      file: "torneios-antes.webp",
      width: 2400,
      height: 1583,
      frame: "desktop",
    },
    torneios: {
      file: "torneios.webp",
      width: 2400,
      height: 1528,
      frame: "desktop",
    },
    interesses: {
      file: "interesses.webp",
      width: 2400,
      height: 1480,
      frame: "desktop",
      mobile: {
        file: "interesses-m.webp",
        width: 1200,
        height: 919,
      },
    },
    colecoes: {
      file: "colecoes.webp",
      width: 2400,
      height: 1707,
      frame: "desktop",
    },
    forum: {
      file: "forum.webp",
      width: 2400,
      height: 1600,
      frame: "desktop",
    },
    loja: {
      file: "loja.webp",
      width: 2200,
      height: 1584,
      frame: "desktop",
    },
  },
  content: {
    pt: {
      product: "EaD Tech",
      status: "No ar em parte",
      title: "Uma plataforma de ensino refeita em um mês",
      summary:
        "A EaD Tech queria uma nova experiência de ensino on-line, com total liberdade para criar. A primeira versão foi aprovada por ela, mas não pelo cliente que usaria a plataforma, uma grande instituição. Com um mês de prazo, sentei com a equipe dele e refiz o projeto a partir do que precisavam.",
      facts: [
        {
          label: "Papel",
          value: "Product design e UX/UI",
        },
        {
          label: "Período",
          value: "Ago 2023 – mai 2024",
        },
        {
          label: "Plataforma",
          value: "Web e celular",
        },
        {
          label: "Setor",
          value: "Educação",
        },
      ],
      hero: [
        {
          screen: "aula-celular",
          alt: "Sala de aula no celular.",
          caption: "Aula",
        },
        {
          screen: "inicio-celular",
          alt: "Início da plataforma no celular.",
          caption: "Início",
        },
        {
          screen: "ranking-celular",
          alt: "Ranking dos alunos no celular.",
          caption: "Ranking",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "Foi um dos meus primeiros grandes desafios, bem no início da minha transição de carreira. O pedido era modernizar toda a experiência, com inspiração em grandes referências. No projeto, éramos eu, outra designer e um desenvolvedor.",
          "A métrica principal era a retenção. Um curso só cumpre o papel dele quando a pessoa volta para continuar, e isso importava tanto para o aluno quanto para o negócio.",
        ],
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "Criar com liberdade",
            body: "Levantamos os requisitos e começamos a ideação enquanto agendávamos entrevistas com alunos. A primeira versão tinha interface futurista, loja de pontos e recomendação de cursos. A EaD Tech aprovou.",
          },
          {
            title: "Ouvir um não",
            body: "Quando o cliente final viu, não gostou. Era muito diferente do que imaginava. Ele já tinha protótipos e esboços próprios, que não tinham chegado até nós. Faltava um mês.",
          },
          {
            title: "Sentar com quem vai usar",
            body: "Sentei com a equipe do cliente, analisei tudo o que ela já tinha e recriei o projeto com base nas dores e necessidades dela.",
          },
        ],
        figures: [
          {
            screen: "diagrama-afinidade",
            alt: "Diagrama de afinidade com notas agrupadas em navegação, layout, funcionalidades, comunidade e gamificação.",
            caption:
              "O que encontramos na plataforma antiga, agrupado por tema",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "Do futurista ao familiar",
            body: [
              "O visual escuro deu lugar a uma interface clara, com as cores do cliente e as opções de acessibilidade no topo. O menu ficou mais curto. As boas ideias da primeira versão continuaram: coleções, comunidade, pontos e torneios.",
            ],
            why: "Um mês não dava para recomeçar do zero. Dava para separar o que era ideia boa do que era gosto nosso.",
            figures: [
              {
                screen: "torneios-antes",
                alt: "Primeira versão da página de torneios, com fundo escuro e avatar ilustrado.",
                caption: "Torneios, na primeira versão",
              },
              {
                screen: "torneios",
                alt: "Versão final da página de torneios, com fundo claro e menu de acessibilidade no topo.",
                caption: "A mesma página, refeita com o cliente",
              },
            ],
          },
          {
            title: "O aluno monta o próprio caminho",
            body: [
              "No cadastro, ele conta o que desperta a curiosidade dele, e as recomendações já partem dali. Depois, organiza os cursos em coleções que crescem com o tempo.",
            ],
            why: "A gente cuida mais do que ajudou a montar.",
            figures: [
              {
                screen: "interesses",
                alt: "Etapa de interesses do cadastro, com temas para escolher.",
                caption: "Interesses no primeiro acesso",
              },
              {
                screen: "colecoes",
                alt: "Página do aluno com treinamentos, coleções e registro de acesso diário.",
                caption: "Treinamentos e coleções, na primeira versão",
              },
            ],
          },
          {
            title: "A conversa entra na aula",
            body: [
              "O fórum ficava longe de onde a dúvida nascia. A comunidade passou para dentro da sala de aula, entre alunos e com o professor.",
            ],
            why: "Uma dúvida respondida na hora mantém a pessoa estudando.",
            figures: [
              {
                screen: "forum",
                alt: "Fóruns das turmas com mensagens e conexões ao lado.",
                caption: "Fóruns e conexões",
              },
            ],
          },
          {
            title: "Pontos que viram algo",
            body: [
              "Estudar e participar rende pontos, que podem ser trocados em uma loja. Torneios por tempo limitado ajudam a chamar de volta quem se afastou.",
              "Ao analisar as telas de competição, percebi que um placar motiva alguns alunos e pressiona outros. No desenho final, demos menos peso aos primeiros colocados e mais às regras, aos prêmios e à posição de cada um, com o próximo passo para avançar.",
            ],
            why: "O progresso em um curso longo é difícil de sentir. Os pontos dão um retorno pequeno a cada passo.",
            figures: [
              {
                screen: "loja",
                alt: "Loja de pontos com o saldo de moedas do aluno e prêmios como cursos, ingressos de cinema e tutoria.",
                caption: "A loja de pontos",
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
            text: "Versão refeita aprovada pelo cliente e no ar em parte.",
          },
          {
            date: "Pesquisa",
            text: "Entrevistas com alunos, leitura do Hotjar e trabalho direto com a equipe do cliente.",
          },
          {
            date: "Interface",
            text: "Cadastro, coleções, sala de aula, comunidade, loja e torneios, no computador e no celular.",
          },
        ],
        pendingTitle: "Próximos passos",
        pending:
          "Medir quantos alunos voltam na semana seguinte e quantos concluem o curso. O tempo na plataforma sozinho não diz se alguém aprendeu.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "Liberdade total também é um sinal",
            body: "Quando ninguém coloca limites, falta alguém na conversa. Hoje pergunto quem mais precisa aprovar.",
          },
        ],
      },
    },
    en: {
      product: "EaD Tech",
      status: "Partially live",
      title: "A learning platform rebuilt in one month",
      summary:
        "EaD Tech wanted a new online learning experience, with total freedom to create. It approved the first version, but the client who would use the platform, a large institution, did not. With one month left, I sat down with that client's team and rebuilt the project around what they needed.",
      facts: [
        {
          label: "Role",
          value: "Product design and UX/UI",
        },
        {
          label: "Period",
          value: "Aug 2023 – May 2024",
        },
        {
          label: "Platform",
          value: "Web and mobile",
        },
        {
          label: "Industry",
          value: "Education",
        },
      ],
      hero: [
        {
          screen: "aula-celular",
          alt: "Classroom on mobile.",
          caption: "Lesson",
        },
        {
          screen: "inicio-celular",
          alt: "Platform home on mobile.",
          caption: "Home",
        },
        {
          screen: "ranking-celular",
          alt: "Student ranking on mobile.",
          caption: "Ranking",
        },
      ],
      context: {
        title: "The context",
        body: [
          "It was one of my first big challenges, right at the start of my career change. The request was to modernize the entire experience, inspired by major references. The project team was me, another designer and a developer.",
          "The North Star metric was retention. A course only does its job when people come back to continue, and that mattered to students as much as to the business.",
        ],
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "Creating freely",
            body: "We gathered requirements and started ideation while scheduling interviews with students. The first version had a futuristic interface, a points store and course recommendations. EaD Tech approved it.",
          },
          {
            title: "Hearing a no",
            body: "When the end client saw it, they didn't like it. It was very different from what they had imagined. They already had their own prototypes and sketches, which had not reached us. There was one month left.",
          },
          {
            title: "Sitting down with who will use it",
            body: "I sat down with the client's team, analyzed everything they already had and recreated the project based on their pains and needs.",
          },
        ],
        figures: [
          {
            screen: "diagrama-afinidade",
            alt: "Affinity diagram with notes grouped into navigation, layout, features, community and gamification.",
            caption: "What we found on the old platform, grouped by topic",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "From futuristic to familiar",
            body: [
              "The dark look gave way to a light interface, with the client's colors and accessibility options at the top. The menu got shorter. The good ideas from the first version stayed: collections, community, points and tournaments.",
            ],
            why: "One month wasn't enough to start from scratch. It was enough to separate the good ideas from our own taste.",
            figures: [
              {
                screen: "torneios-antes",
                alt: "First version of the tournaments page, with a dark background and an illustrated avatar.",
                caption: "Tournaments, in the first version",
              },
              {
                screen: "torneios",
                alt: "Final version of the tournaments page, with a light background and an accessibility menu at the top.",
                caption: "The same page, rebuilt with the client",
              },
            ],
          },
          {
            title: "Students build their own path",
            body: [
              "At sign-up, students say what sparks their curiosity, and recommendations start from there. Later, they organize courses into collections that grow over time.",
            ],
            why: "We take better care of what we helped build.",
            figures: [
              {
                screen: "interesses",
                alt: "Interests step at sign-up, with topics to choose.",
                caption: "Interests on first access",
              },
              {
                screen: "colecoes",
                alt: "Student page with courses, collections and daily access log.",
                caption: "Courses and collections, in the first version",
              },
            ],
          },
          {
            title: "Conversation enters the classroom",
            body: [
              "The forum was far from where questions came up. The community moved into the classroom, among students and with the teacher.",
            ],
            why: "A question answered right away keeps people studying.",
            figures: [
              {
                screen: "forum",
                alt: "Class forums with messages and connections on the side.",
                caption: "Forums and connections",
              },
            ],
          },
          {
            title: "Points that become something",
            body: [
              "Studying and taking part earns points, which can be exchanged in a store. Limited-time tournaments help bring back those who drifted away.",
              "While analyzing the competition screens, I realized that a leaderboard motivates some students and pressures others. In the final design, we gave less weight to the top places and more to the rules, the prizes and each student's own position, with the next step to move forward.",
            ],
            why: "Progress in a long course is hard to feel. Points give a small return at every step.",
            figures: [
              {
                screen: "loja",
                alt: "Points store with the student's coin balance and rewards such as courses, movie tickets and tutoring.",
                caption: "The points store",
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
            text: "Rebuilt version approved by the client and partially live.",
          },
          {
            date: "Research",
            text: "Student interviews, Hotjar review and direct work with the client's team.",
          },
          {
            date: "Interface",
            text: "Sign-up, collections, classroom, community, store and tournaments, on desktop and mobile.",
          },
        ],
        pendingTitle: "Next steps",
        pending:
          "Measure how many students come back the following week and how many finish the course. Time on the platform alone doesn't say whether anyone learned.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "Total freedom is also a sign",
            body: "When nobody sets limits, someone is missing from the conversation. Today I ask who else needs to approve.",
          },
        ],
      },
    },
    es: {
      product: "EaD Tech",
      status: "En producción en parte",
      title: "Una plataforma de enseñanza rehecha en un mes",
      summary:
        "EaD Tech quería una nueva experiencia de enseñanza online, con total libertad para crear. Aprobó la primera versión, pero no el cliente que usaría la plataforma, una gran institución. Con un mes de plazo, me senté con su equipo y rehíce el proyecto a partir de lo que necesitaban.",
      facts: [
        {
          label: "Rol",
          value: "Product design y UX/UI",
        },
        {
          label: "Período",
          value: "Ago 2023 – may 2024",
        },
        {
          label: "Plataforma",
          value: "Web y móvil",
        },
        {
          label: "Sector",
          value: "Educación",
        },
      ],
      hero: [
        {
          screen: "aula-celular",
          alt: "Aula en el celular.",
          caption: "Clase",
        },
        {
          screen: "inicio-celular",
          alt: "Inicio de la plataforma en el celular.",
          caption: "Inicio",
        },
        {
          screen: "ranking-celular",
          alt: "Ranking de alumnos en el celular.",
          caption: "Ranking",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "Fue uno de mis primeros grandes desafíos, justo al inicio de mi transición de carrera. El pedido era modernizar toda la experiencia, con inspiración en grandes referentes. En el proyecto éramos yo, otra diseñadora y un desarrollador.",
          "La métrica principal era la retención. Un curso solo cumple su papel cuando la persona vuelve para continuar, y eso importaba tanto para el alumno como para el negocio.",
        ],
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "Crear con libertad",
            body: "Relevamos los requisitos y empezamos la ideación mientras agendábamos entrevistas con alumnos. La primera versión tenía interfaz futurista, tienda de puntos y recomendación de cursos. EaD Tech la aprobó.",
          },
          {
            title: "Escuchar un no",
            body: "Cuando el cliente final la vio, no le gustó. Era muy distinta de lo que imaginaba. Ya tenía prototipos y bocetos propios, que no nos habían llegado. Faltaba un mes.",
          },
          {
            title: "Sentarse con quien la va a usar",
            body: "Me senté con el equipo del cliente, analicé todo lo que ya tenía y recreé el proyecto a partir de sus dolores y necesidades.",
          },
        ],
        figures: [
          {
            screen: "diagrama-afinidade",
            alt: "Diagrama de afinidad con notas agrupadas en navegación, diseño, funcionalidades, comunidad y gamificación.",
            caption:
              "Lo que encontramos en la plataforma antigua, agrupado por tema",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "De lo futurista a lo familiar",
            body: [
              "El aspecto oscuro dio lugar a una interfaz clara, con los colores del cliente y las opciones de accesibilidad arriba. El menú quedó más corto. Las buenas ideas de la primera versión continuaron: colecciones, comunidad, puntos y torneos.",
            ],
            why: "Un mes no alcanzaba para empezar de cero. Alcanzaba para separar las buenas ideas de nuestro propio gusto.",
            figures: [
              {
                screen: "torneios-antes",
                alt: "Primera versión de la página de torneos, con fondo oscuro y avatar ilustrado.",
                caption: "Torneos, en la primera versión",
              },
              {
                screen: "torneios",
                alt: "Versión final de la página de torneos, con fondo claro y menú de accesibilidad arriba.",
                caption: "La misma página, rehecha con el cliente",
              },
            ],
          },
          {
            title: "El alumno arma su propio camino",
            body: [
              "En el registro, cuenta qué despierta su curiosidad, y las recomendaciones parten de ahí. Después, organiza los cursos en colecciones que crecen con el tiempo.",
            ],
            why: "Cuidamos más lo que ayudamos a armar.",
            figures: [
              {
                screen: "interesses",
                alt: "Etapa de intereses del registro, con temas para elegir.",
                caption: "Intereses en el primer acceso",
              },
              {
                screen: "colecoes",
                alt: "Página del alumno con cursos, colecciones y registro de acceso diario.",
                caption: "Cursos y colecciones, en la primera versión",
              },
            ],
          },
          {
            title: "La conversación entra en la clase",
            body: [
              "El foro quedaba lejos de donde nacía la duda. La comunidad pasó adentro del aula, entre alumnos y con el profesor.",
            ],
            why: "Una duda respondida en el momento mantiene a la persona estudiando.",
            figures: [
              {
                screen: "forum",
                alt: "Foros de los cursos con mensajes y conexiones al lado.",
                caption: "Foros y conexiones",
              },
            ],
          },
          {
            title: "Puntos que se vuelven algo",
            body: [
              "Estudiar y participar da puntos, que se pueden cambiar en una tienda. Los torneos por tiempo limitado ayudan a traer de vuelta a quien se alejó.",
              "Al analizar las pantallas de competencia, noté que una tabla de posiciones motiva a algunos alumnos y presiona a otros. En el diseño final, dimos menos peso a los primeros puestos y más a las reglas, a los premios y a la posición de cada uno, con el próximo paso para avanzar.",
            ],
            why: "El progreso en un curso largo es difícil de sentir. Los puntos dan una pequeña respuesta en cada paso.",
            figures: [
              {
                screen: "loja",
                alt: "Tienda de puntos con el saldo de monedas del alumno y premios como cursos, entradas de cine y tutoría.",
                caption: "La tienda de puntos",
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
            text: "Versión rehecha aprobada por el cliente y en producción en parte.",
          },
          {
            date: "Investigación",
            text: "Entrevistas con alumnos, lectura de Hotjar y trabajo directo con el equipo del cliente.",
          },
          {
            date: "Interfaz",
            text: "Registro, colecciones, aula, comunidad, tienda y torneos, en la computadora y en el celular.",
          },
        ],
        pendingTitle: "Próximos pasos",
        pending:
          "Medir cuántos alumnos vuelven la semana siguiente y cuántos terminan el curso. El tiempo en la plataforma por sí solo no dice si alguien aprendió.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "La libertad total también es una señal",
            body: "Cuando nadie pone límites, falta alguien en la conversación. Hoy pregunto quién más tiene que aprobar.",
          },
        ],
      },
    },
  },
};

export default story;
