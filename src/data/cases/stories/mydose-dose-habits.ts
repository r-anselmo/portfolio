import type { CaseStory } from "./types";

const story: CaseStory = {
  slug: "mydose-dose-habits",
  cover: "prontuario.webp",
  screens: {
    "jornada-consulta": {
      file: "jornada-consulta.webp",
      width: 2514,
      height: 1992,
      frame: "plain",
      mobile: { file: "jornada-consulta-m.webp", width: 1231, height: 949 },
    },
    "jornada-prontuario": {
      file: "jornada-prontuario.webp",
      width: 2458,
      height: 799,
      frame: "plain",
      mobile: { file: "jornada-prontuario-m.webp", width: 1573, height: 561 },
    },
    prontuario: {
      file: "prontuario.webp",
      width: 2400,
      height: 1500,
      frame: "desktop",
    },
    "rede-descobrir": {
      file: "rede-descobrir.jpg",
      width: 780,
      height: 1724,
    },
    "rede-comunidade": {
      file: "rede-comunidade.jpg",
      width: 780,
      height: 1680,
    },
    "rede-atividades": {
      file: "rede-atividades.jpg",
      width: 780,
      height: 1700,
    },
    "rede-ponto": {
      file: "rede-ponto.jpg",
      width: 780,
      height: 1700,
    },
    "denuncia-motivo": {
      file: "denuncia-motivo.jpg",
      width: 780,
      height: 1688,
    },
    "denuncia-tipo": {
      file: "denuncia-tipo.jpg",
      width: 780,
      height: 1688,
    },
    "denuncia-dados": {
      file: "denuncia-dados.jpg",
      width: 780,
      height: 1688,
    },
    "denuncia-risco": {
      file: "denuncia-risco.jpg",
      width: 780,
      height: 1688,
    },
    transcricao: {
      file: "transcricao.webp",
      width: 2186,
      height: 1722,
      frame: "desktop",
    },
    modelo: {
      file: "modelo.webp",
      width: 1528,
      height: 1664,
      frame: "card",
    },
    gravar: {
      file: "gravar.webp",
      width: 1454,
      height: 1235,
      frame: "card",
    },
    assinatura: {
      file: "assinatura.webp",
      width: 2224,
      height: 882,
      frame: "desktop",
    },
    busca: {
      file: "busca.webp",
      width: 940,
      height: 826,
      frame: "card",
    },
    "app-inicio": {
      file: "app-inicio.webp",
      width: 1170,
      height: 2532,
    },
    "app-espaco": {
      file: "app-espaco.webp",
      width: 1170,
      height: 2532,
    },
    "app-protocolos": {
      file: "app-protocolos.webp",
      width: 1170,
      height: 2532,
    },
    "app-protocolo": {
      file: "app-protocolo.webp",
      width: 1170,
      height: 2532,
    },
    "app-meu-dia": {
      file: "app-meu-dia.webp",
      width: 1170,
      height: 2532,
    },
    "app-registrar": {
      file: "app-registrar.webp",
      width: 1170,
      height: 2532,
    },
  },
  content: {
    pt: {
      product: "Dose Habits",
      status: "No ar",
      title: "Da comunidade para o consultório",
      summary:
        "O MyDose nasceu como uma rede social de hábitos saudáveis e virou uma plataforma para profissionais de saúde. Quando a comunidade de um deles não pegava tração, ele cancelava. Com o time, levei o produto para dentro da consulta: prontuário com validade jurídica, agenda, mensagens e gravação que a IA transcreve e transforma em rascunho.",
      facts: [
        {
          label: "Papel",
          value: "Product Designer e, depois, Product Manager",
        },
        {
          label: "Período",
          value: "2024 e Out 2025 – hoje",
        },
        {
          label: "Plataforma",
          value: "Web e aplicativo",
        },
        {
          label: "Setor",
          value: "Saúde",
        },
      ],
      hero: [
        {
          screen: "prontuario",
          alt: "Prontuário com os atendimentos em ordem de data. Nomes e dados estão desfocados.",
          caption: "O prontuário",
        },
      ],
      context: {
        title: "O contexto",
        body: [
          "O MyDose começou como um app de hábitos atômicos: uma rede social em que as pessoas registravam atividades diárias de saúde, compartilhavam e formavam comunidades. Nessa fase, em 2024, eu era UX Designer. Desenhei os anúncios dentro do app, estudei a gamificação e cuidei do que uma comunidade exige para ser segura: denúncia, bloqueio, cancelamento e LGPD. A denúncia cobria de spam a risco de vida, e a pessoa revisava tudo antes de enviar.",
          "Fui para outro projeto e, quando voltei, o produto tinha pivotado. No lugar dos influenciadores estavam médicos e nutricionistas, que passavam protocolos aos pacientes e os transformavam em produto para aumentar a renda.",
          "Só que ainda estávamos presos à comunidade. Os profissionais queriam muito ter a sua e não conseguiam criar. Quando ela não pegava tração, eles iam embora.",
        ],
        figures: [
          {
            screen: "rede-descobrir",
            alt: "Tela para descobrir comunidades de saúde. Rosto e nome desfocados.",
            caption: "2024: descobrir comunidades",
          },
          {
            screen: "rede-comunidade",
            alt: "Página de uma comunidade, com membros, publicações e o botão Entrar na comunidade. Rostos e nomes desfocados.",
            caption: "2024: a página da comunidade",
          },
          {
            screen: "rede-atividades",
            alt: "Atividades do dia, com seis de dez concluídas e o que as pessoas estão fazendo.",
            caption: "2024: as atividades do dia",
          },
          {
            screen: "rede-ponto",
            alt: "Aviso de um ponto ganho por concluir uma corrida, com convite para compartilhar uma foto.",
            caption: "2024: um ponto por atividade concluída",
          },
          {
            screen: "denuncia-motivo",
            alt: "Tela Denunciar mensagem, com cinco motivos, de spam a exposição de dados pessoais.",
            caption: "2024: denunciar uma mensagem",
          },
          {
            screen: "denuncia-tipo",
            alt: "Lista de tipos de abuso ou assédio, de linguagem ofensiva a ameaça de violência.",
            caption: "2024: detalhar o abuso",
          },
          {
            screen: "denuncia-dados",
            alt: "Lista para marcar o que foi publicado sem consentimento, como foto, endereço IP, nome e cartão.",
            caption: "2024: o dado exposto sem consentimento",
          },
          {
            screen: "denuncia-risco",
            alt: "Pergunta sobre automutilação, com o aviso de chamar a emergência se houver perigo imediato.",
            caption: "2024: em risco, a emergência vem antes",
          },
        ],
        closing:
          "A comunidade dependia de tração. O atendimento já acontecia todos os dias.",
      },
      bet: {
        title: "A aposta",
        statement:
          "Acreditamos que mais profissionais vão ficar se o atendimento, o prontuário e o tratamento estiverem dentro do produto, com a comunidade em segundo plano. Saberemos que é verdade quando as consultas forem registradas e finalizadas nele, semana após semana.",
      },
      path: {
        title: "Como chegamos lá",
        steps: [
          {
            title: "A virada para a clínica",
            body: "Propus, junto com o time, trazer para dentro do app o que o profissional já fazia. Éramos um time enxuto: um Head of Design, três desenvolvedores, um Head de CS e eu.",
          },
          {
            title: "Agenda, tratamento e gravação",
            body: "Entre fevereiro e abril de 2026 começamos a construir os agendamentos, o plano de tratamento e a gravação de consultas com transcrição.",
          },
          {
            title: "Do protótipo ao código",
            body: "Foi neste projeto que comecei a construir com IA. Além do protótipo, passei a entregar a solução pronta e testada.",
          },
          {
            title: "A regra antes da tela",
            body: "Para o prontuário, estudei as normas dos conselhos de medicina e de psicologia, a lei de assinatura eletrônica e a LGPD. Mapeei a consulta do início ao fim, presencial e a distância, com o que é obrigatório em cada passo. Isso definiu o que a tela podia prometer.",
          },
          {
            title: "O uso real",
            body: "Uma cliente passou quase um ano sem conseguir adotar o registro anterior. E nenhuma das anamneses existentes tinha mais de um campo preenchido: a estrutura estava sobrando.",
          },
          {
            title: "A implantação",
            body: "Colocamos no ar por partes e acompanhei os clientes de perto, pelo WhatsApp, ajustando o produto com o que aparecia na rotina.",
          },
        ],
        figures: [
          {
            screen: "jornada-consulta",
            alt: "Mapa da consulta: ações, pensamentos, curva de emoção, dificuldades e oportunidades para uma médica.",
            caption:
              "A consulta vista por uma médica: da dificuldade à oportunidade",
          },
          {
            screen: "jornada-prontuario",
            alt: "Etapas da consulta no prontuário: abertura pelo médico, anamnese e evolução, diagnóstico.",
            caption: "Um trecho do mapa do prontuário, passo a passo",
          },
        ],
      },
      changes: {
        title: "O que mudou",
        whyLabel: "Por quê",
        items: [
          {
            title: "A conversa vira rascunho",
            body: [
              "O profissional grava a consulta de dentro do atendimento, ao iniciar ou a qualquer momento, pela mesma barra que tem salvar e finalizar. Antes, confirma que o paciente autorizou.",
              "Depois, a transcrição aparece separada por falante e com o tempo de cada fala, ao lado dos documentos que a IA escreve a partir dela: anamnese, evolução, atestado, encaminhamento. O texto pode ir para um campo do prontuário, e um selo lembra que ele precisa de revisão.",
            ],
            why: "Ouvir e digitar ao mesmo tempo piora os dois. A gravação já existia, solta do prontuário, e no teste interno as duas telas disputavam espaço. Com o time de desenvolvimento, ela virou parte do atendimento. A IA adianta a escrita, e quem atende revisa e assina.",
            figures: [
              {
                screen: "transcricao",
                alt: "Consulta gravada: à esquerda, o áudio e a transcrição por falante; à direita, a anamnese gerada, com o selo IA — revisar. As falas estão desfocadas.",
                caption:
                  "Gravação de teste, sem conversa clínica: a IA deixou N/A onde não havia informação",
              },
            ],
          },
          {
            title: "Escrever primeiro, estruturar só o necessário",
            body: [
              "Comecei desenhando com o SOAP, o roteiro padrão dos livros de medicina. Nos grupos de suporte, os médicos contavam que não trabalhavam assim. Tirei o roteiro e deixei um formulário mais simples.",
              "Logo depois do lançamento, uma cliente simulou um atendimento ao vivo com a gente. Os campos não acompanhavam o jeito dela de trabalhar, e o prontuário atrasava a consulta. O retorno virou um campo só, de texto livre.",
              "Em seguida vieram os modelos. Médicos, psicólogos e nutricionistas queriam montar os próprios, com as escalas que aplicam, e hoje cada profissional ou clínica cria o seu. Vira campo só o que o sistema usa: alergias e medicações, que geram alerta, e medidas e escalas, que viram gráfico.",
            ],
            why: "Cada profissional conta a consulta do próprio jeito. Quando o formulário impõe o mesmo roteiro a todos, quem espera é o paciente.",
            figures: [
              {
                screen: "modelo",
                alt: "Modelo de retorno médico, com campo de texto para a evolução.",
                caption: "O modelo de retorno",
              },
            ],
          },
          {
            title: "Ler e atender no mesmo lugar",
            body: [
              "O MyDose não tinha um prontuário. Tinha um espaço de anotações, apelidado de “bloco de notas”: guardava texto, sem a estrutura de um prontuário eletrônico.",
              "O primeiro plano era bloquear a saída até a pessoa encerrar o atendimento. A rotina das clínicas mostrou outra necessidade: finalizar sem assinar e voltar depois para revisar. E, nos testes internos da gravação, vimos que o médico precisa circular pelo produto para rever o histórico do paciente.",
              "Hoje existe um prontuário só, com dois estados: leitura e edição. Uma barra acompanha o profissional por todo o produto, e o texto é salvo sozinho. Ele abre um exame antigo ou a agenda e volta para onde estava.",
            ],
            why: "A consulta não é linear, e quem atende precisa consultar o passado enquanto escreve o presente. Com o texto salvo e a barra à mão, a pessoa circula pelo produto sem perder o registro.",
            figures: [
              {
                screen: "gravar",
                alt: "Atendimento em curso com o convite para gravar a consulta e a barra com Gravar, Salvar, Finalizar e Finalizar e assinar.",
                caption:
                  "A barra acompanha o atendimento, com a gravação junto",
              },
            ],
          },
          {
            title: "Assinar com o certificado que o médico já tem",
            body: [
              "A assinatura com validade jurídica usa os certificados que os profissionais já usavam em outros lugares. Nas clínicas, uma consulta emenda na outra, e o texto às vezes ainda precisa de revisão. Por isso, dá para finalizar e assinar depois: a pendência fica visível.",
            ],
            why: "Assinar tem que custar menos do que adiar. E a tela nunca diz que algo está assinado quando não está.",
            figures: [
              {
                screen: "assinatura",
                alt: "Atendimentos com o aviso Finalizado, sem assinatura digital, e o botão Assinar.",
                caption: "O que falta assinar fica à vista",
              },
            ],
          },
          {
            title: "A clínica que sai leva tudo",
            body: [
              "Quando uma cliente pediu para sair, o produto só exportava um paciente por vez. No mesmo dia, ela recebeu um pacote único: prontuários completos, gravações com transcrição, cadastro e agenda, por link privado com senha à parte e um guia para abrir.",
            ],
            why: "A forma como um cliente sai também é produto, e o prontuário precisa continuar com quem cuida do paciente.",
            figures: [],
          },
          {
            title: "Achar a consulta em segundos",
            body: [
              "Uma clínica avisou que a busca achava o agendamento, mas não dizia o dia nem a hora. Agora o resultado mostra data, hora, profissional e situação, e abre a agenda na consulta certa. A ficha do paciente também mostra a próxima.",
            ],
            why: "Quem procura está ao telefone com o paciente. A resposta precisa estar na própria linha.",
            figures: [
              {
                screen: "busca",
                alt: "Busca de consultas com data, hora e situação no resultado. Os nomes estão desfocados.",
                caption: "Dia, hora e situação no próprio resultado",
              },
            ],
          },
          {
            title: "A comunidade voltou pelo atendimento",
            body: [
              "Quem nos procurava pela gravação de consultas, pelas mensagens automáticas ou pela agenda passou a ver a comunidade com outros olhos. Com esse contato mais próximo, fomos introduzindo aos poucos os protocolos de tratamento como produto, os cursos, os e-books e outros materiais.",
              "Também mudamos a forma de entrar nela. Cada assunto ganhou um espaço, com a conversa e os protocolos no mesmo lugar, e a página inicial começa pelo que a pessoa tem para fazer hoje.",
            ],
            why: "Antes, a comunidade era a condição para o produto fazer sentido. Agora ela vem depois do atendimento, com pacientes que já existem.",
            figures: [
              {
                screen: "app-inicio",
                alt: "Início do aplicativo: aviso de cinco atividades hoje e a lista de espaços da comunidade, como Dormir melhor e Comer bem.",
                caption: "O início hoje, com dados fictícios",
              },
              {
                screen: "app-espaco",
                alt: "Espaço Dormir melhor, com as abas Feed e Protocolos, uma enquete e publicações de membros.",
                caption: "Um espaço por assunto",
              },
            ],
          },
          {
            title: "O protocolo vira o dia da pessoa",
            body: [
              "O protocolo é dividido em fases, e cada uma mostra só as atividades daquele período. No dia a dia, elas aparecem em uma agenda única, com horário, junto com os desafios e as consultas. A pessoa registra ali mesmo e vê quanto falta na semana.",
            ],
            why: "Quem já tinha cumprido a meta da semana ainda via falta nos outros dias. O plano precisa ajudar a continuar, e não cobrar o que já foi feito.",
            figures: [
              {
                screen: "app-protocolos",
                alt: "Aba Protocolos de um espaço, com um em andamento, no dia 10 de 28, e outro para iniciar.",
                caption: "Em andamento e para iniciar",
              },
              {
                screen: "app-protocolo",
                alt: "Página do protocolo Sono em 4 semanas, com progresso, dias restantes e as atividades da primeira fase.",
                caption: "O protocolo em fases",
              },
              {
                screen: "app-meu-dia",
                alt: "Atividades de hoje de dois protocolos, com horário, contagem da semana e duas já concluídas.",
                caption: "Tudo o que é de hoje",
              },
              {
                screen: "app-registrar",
                alt: "Atividade aberta, com o progresso da semana e os botões Reagendar e Registrar atividade.",
                caption: "Registrar ou reagendar",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "24 de agosto de 2026",
            text: "Prontuário no ar para os clientes, com a gravação dentro do atendimento.",
          },
          {
            date: "14 de outubro",
            text: "Assinatura digital com validade jurídica.",
          },
          {
            date: "18 de novembro",
            text: "Todas as funções do prontuário liberadas.",
          },
          {
            date: "10 de dezembro",
            text: "161 prontuários, 67 gravações e o cadastro de 1.791 pacientes entregues à clínica que saiu.",
          },
          {
            date: "16 de dezembro",
            text: "Nova busca de consultas e próximas consultas na ficha.",
          },
        ],
        pendingTitle: "As reclamações diminuíram",
        pending:
          "O time de CS passou a receber menos reclamações, e por isso acreditamos que o cancelamento caiu. Não tenho a porcentagem. Os eventos de uso são coletados desde 29 de setembro. O que me interessa: quantas consultas são registradas até o fim, quantos rascunhos da IA são editados antes de assinar, quanto tempo a assinatura fica pendente e quantas clínicas mantêm o uso semana após semana.",
      },
      lessons: {
        title: "O que aprendi",
        items: [
          {
            title: "O vocabulário é de quem atende",
            body: "O método do livro parecia certo no papel. O jeito de trabalhar das pessoas mostrou outro caminho.",
          },
          {
            title: "Confiança se constrói com palavras exatas",
            body: "Em saúde, “finalizado” e “assinado” são coisas diferentes. A interface precisa dizer só o que aconteceu.",
          },
          {
            title: "Medir desde o primeiro dia",
            body: "O prontuário entrou no ar um mês antes da medição. Hoje eu colocaria os eventos na primeira entrega.",
          },
        ],
      },
    },
    en: {
      product: "Dose Habits",
      status: "Live",
      title: "From the community to the consulting room",
      summary:
        "MyDose was born as a social network for healthy habits and became a platform for health professionals. When a professional's community didn't gain traction, they canceled. With the team, I took the product into the appointment: a legally valid health record, calendar, messaging and recordings that AI transcribes and turns into a draft.",
      facts: [
        {
          label: "Role",
          value: "Product Designer, then Product Manager",
        },
        {
          label: "Period",
          value: "2024 and Oct 2025 – today",
        },
        {
          label: "Platform",
          value: "Web and mobile app",
        },
        {
          label: "Industry",
          value: "Healthcare",
        },
      ],
      hero: [
        {
          screen: "prontuario",
          alt: "Health record with appointments by date. Names and data are blurred.",
          caption: "The health record",
        },
      ],
      context: {
        title: "The context",
        body: [
          "MyDose started as an atomic habits app: a social network where people logged daily health activities, shared them and formed communities. At that stage, in 2024, I was a UX Designer. I designed the in-app ads, studied gamification and took care of what a community needs to be safe: reporting, blocking, cancellation and data protection. Reporting covered everything from spam to risk of death, and people reviewed it all before sending.",
          "I moved to another project and, when I came back, the product had pivoted. Influencers had given way to doctors and nutritionists, who prescribed protocols to patients and turned them into products to increase their income.",
          "But we were still tied to the community. Professionals really wanted their own and couldn't get it started. When it didn't gain traction, they left.",
        ],
        figures: [
          {
            screen: "rede-descobrir",
            alt: "Screen to discover health communities. Face and name blurred.",
            caption: "2024: discovering communities",
          },
          {
            screen: "rede-comunidade",
            alt: "Community page with members, posts and the Join button. Faces and names blurred.",
            caption: "2024: the community page",
          },
          {
            screen: "rede-atividades",
            alt: "Today's activities, six of ten completed, and what people are doing.",
            caption: "2024: today's activities",
          },
          {
            screen: "rede-ponto",
            alt: "Notice of a point earned for completing a run, with a prompt to share a photo.",
            caption: "2024: one point per completed activity",
          },
          {
            screen: "denuncia-motivo",
            alt: "Report Message screen with five reasons, from spam to exposing personal data.",
            caption: "2024: reporting a message",
          },
          {
            screen: "denuncia-tipo",
            alt: "List of abuse or harassment types, from offensive language to threats of violence.",
            caption: "2024: detailing the abuse",
          },
          {
            screen: "denuncia-dados",
            alt: "Checklist of what was posted without consent, such as photo, IP address, name and card.",
            caption: "2024: data exposed without consent",
          },
          {
            screen: "denuncia-risco",
            alt: "Question about self-harm, with a notice to call emergency services if there is immediate danger.",
            caption: "2024: at risk, emergency help comes first",
          },
        ],
        closing:
          "The community depended on traction. Appointments were already happening every day.",
      },
      bet: {
        title: "The bet",
        statement:
          "We believe more professionals will stay if appointments, records and treatment live inside the product, with the community in the background. We'll know it's true when appointments are recorded and completed in it, week after week.",
      },
      path: {
        title: "How we got there",
        steps: [
          {
            title: "The turn to clinical care",
            body: "Together with the team, I proposed bringing what professionals already did into the app. We were a small team: a Head of Design, three developers, a Head of CS and me.",
          },
          {
            title: "Calendar, treatment and recording",
            body: "Between February and April 2026 we started building scheduling, the treatment plan and appointment recording with transcription.",
          },
          {
            title: "From prototype to code",
            body: "This was the project where I started building with AI. Beyond the prototype, I began delivering the finished, tested solution.",
          },
          {
            title: "The rules before the screen",
            body: "For the health record, I studied the medical and psychology council standards, the electronic signature law and Brazil's data protection law. I mapped the appointment from start to finish, in person and remote, with what is mandatory at each step. That defined what the screen could promise.",
          },
          {
            title: "Real use",
            body: "One client spent almost a year unable to adopt the old notes space. And none of the existing intake forms had more than one field filled in: the structure was getting in the way.",
          },
          {
            title: "The rollout",
            body: "We shipped in parts and I stayed close to clients over WhatsApp, adjusting the product to what came up in their routine.",
          },
        ],
        figures: [
          {
            screen: "jornada-consulta",
            alt: "Appointment map: actions, thoughts, emotion curve, pain points and opportunities for a doctor.",
            caption:
              "The appointment through a doctor's eyes: from pain point to opportunity",
          },
          {
            screen: "jornada-prontuario",
            alt: "Steps of the appointment in the health record: opened by the doctor, history and progress notes, diagnosis.",
            caption: "Part of the health record map, step by step",
          },
        ],
      },
      changes: {
        title: "What changed",
        whyLabel: "Why",
        items: [
          {
            title: "The conversation becomes a draft",
            body: [
              "The professional records from inside the appointment, at the start or at any moment, using the same bar that holds save and complete. Before that, they confirm the patient has agreed.",
              "Afterwards, the transcript appears split by speaker, with the time of each line, next to the documents AI writes from it: intake, progress notes, medical certificate, referral. The text can go into a field of the record, and a label reminds that it needs review.",
            ],
            why: "Listening and typing at the same time makes both worse. Recording already existed, detached from the record, and in our internal test the two screens competed for space. With the engineering team, it became part of the appointment. AI gets the writing started, and the clinician reviews and signs.",
            figures: [
              {
                screen: "transcricao",
                alt: "Recorded appointment: audio and transcript by speaker on the left; the generated intake on the right, labeled AI — review. The lines are blurred.",
                caption:
                  "Test recording with no clinical conversation: AI left N/A where there was no information",
              },
            ],
          },
          {
            title: "Write first, structure only what matters",
            body: [
              "I started designing with SOAP, the textbook script for medical notes. In our support groups, doctors told us they didn't work that way. I dropped the script and kept a simpler form.",
              "Soon after launch, a client simulated an appointment live with us. The fields didn't follow the way she worked, and the record was slowing the appointment down. The follow-up became a single free-text field.",
              "Templates came next. Doctors, psychologists and nutritionists wanted to build their own, with the scales they apply, and today each professional or clinic creates theirs. Only what the system uses becomes a field: allergies and medications, which trigger alerts, and measurements and scales, which become charts.",
            ],
            why: "Each professional tells the story of an appointment their own way. When the form imposes the same script on everyone, the patient is the one who waits.",
            figures: [
              {
                screen: "modelo",
                alt: "Medical follow-up template, with a text field for progress notes.",
                caption: "The follow-up template",
              },
            ],
          },
          {
            title: "Read and see patients in the same place",
            body: [
              "MyDose didn't have a health record. It had a space for notes, nicknamed “the notepad”: it stored text, without the structure of an electronic health record.",
              "The first plan was to block the exit until the appointment was closed. The clinics' routine showed a different need: finishing without signing and coming back later to review. And in our internal tests of the recording, we saw that doctors need to move around the product to go back to the patient's history.",
              "Today there is a single record with two states: reading and editing. A bar follows the professional across the product, and the text saves itself. They can open an old exam or the calendar and return to where they were.",
            ],
            why: "Appointments aren't linear, and clinicians need to check the past while writing the present. With the text saved and the bar at hand, they can move around the product without losing the record.",
            figures: [
              {
                screen: "gravar",
                alt: "Appointment in progress with the prompt to record and the bar with Record, Save, Complete, and Complete and sign.",
                caption: "The bar follows the appointment, recording included",
              },
            ],
          },
          {
            title: "Sign with the certificate doctors already have",
            body: [
              "The legally valid signature uses certificates professionals already used elsewhere. In clinics, one appointment runs into the next, and the text sometimes still needs a review. That's why they can finish now and sign later: the pending item stays visible.",
            ],
            why: "Signing has to cost less than postponing. And the screen never says something is signed when it isn't.",
            figures: [
              {
                screen: "assinatura",
                alt: "Appointments labeled Completed, without digital signature, and the Sign button.",
                caption: "What still needs signing stays in view",
              },
            ],
          },
          {
            title: "A clinic that leaves takes everything",
            body: [
              "When a client asked to leave, the product could only export one patient at a time. On the same day she received a single package: complete records, recordings with transcripts, patient list and calendar, through a private link with a separate password and a guide to open it.",
            ],
            why: "How a client leaves is also part of the product, and the record must stay with whoever cares for the patient.",
            figures: [],
          },
          {
            title: "Find the appointment in seconds",
            body: [
              "A clinic told us that search found the appointment but didn't show the day or time. Now the result shows date, time, professional and status, and opens the calendar on the right appointment. The patient's page also shows the next one.",
            ],
            why: "Whoever is searching is on the phone with the patient. The answer has to be on the line itself.",
            figures: [
              {
                screen: "busca",
                alt: "Appointment search with date, time and status in the result. Names are blurred.",
                caption: "Day, time and status in the result itself",
              },
            ],
          },
          {
            title: "The community came back through care",
            body: [
              "Those who came to us for appointment recording, automated messages or scheduling began to see the community differently. With that closer contact, we gradually introduced treatment protocols as products, courses, e-books and other materials.",
              "We also changed how people enter it. Each topic got its own space, with the conversation and the protocols in the same place, and the home screen starts with what the person has to do today.",
            ],
            why: "Before, the community was the condition for the product to make sense. Now it comes after care, with patients who are already there.",
            figures: [
              {
                screen: "app-inicio",
                alt: "App home: a notice of five activities today and the list of community spaces, such as sleep and food.",
                caption: "Home today, with fictional data",
              },
              {
                screen: "app-espaco",
                alt: "A sleep space with Feed and Protocols tabs, a poll and member posts.",
                caption: "One space per topic",
              },
            ],
          },
          {
            title: "The protocol becomes the person's day",
            body: [
              "The protocol is split into phases, and each one shows only the activities for that period. Day to day, they appear in a single schedule, with times, alongside challenges and appointments. People log them right there and see how much is left in the week.",
            ],
            why: "People who had already met the weekly goal still saw missed days. The plan should help them keep going, not chase what is already done.",
            figures: [
              {
                screen: "app-protocolos",
                alt: "Protocols tab of a space, with one in progress, on day 10 of 28, and another to start.",
                caption: "In progress and to start",
              },
              {
                screen: "app-protocolo",
                alt: "Page of a four-week sleep protocol, with progress, days left and the activities of the first phase.",
                caption: "The protocol in phases",
              },
              {
                screen: "app-meu-dia",
                alt: "Today's activities from two protocols, with times, weekly count and two already done.",
                caption: "Everything for today",
              },
              {
                screen: "app-registrar",
                alt: "An open activity, with weekly progress and buttons to reschedule or log it.",
                caption: "Log or reschedule",
              },
            ],
          },
        ],
      },
      results: {
        title: "Outcome",
        items: [
          {
            date: "August 24, 2026",
            text: "Health record live for clients, with recording inside the appointment.",
          },
          {
            date: "October 14",
            text: "Legally valid digital signature.",
          },
          {
            date: "November 18",
            text: "All record features released.",
          },
          {
            date: "December 10",
            text: "161 records, 67 recordings and a list of 1,791 patients delivered to the clinic that left.",
          },
          {
            date: "December 16",
            text: "New appointment search and upcoming appointments on the patient page.",
          },
        ],
        pendingTitle: "Complaints went down",
        pending:
          "The CS team started getting fewer complaints, which is why we believe cancellations fell. I don't have the percentage. Usage events have been collected since September 29. What I want to see: how many appointments are documented to the end, how many AI drafts are edited before signing, how long signatures stay pending and how many clinics keep using it week after week.",
      },
      lessons: {
        title: "What I learned",
        items: [
          {
            title: "The vocabulary belongs to the clinician",
            body: "The textbook method looked right on paper. The way people work pointed elsewhere.",
          },
          {
            title: "Trust is built with exact words",
            body: "In healthcare, “completed” and “signed” are different things. The interface must say only what happened.",
          },
          {
            title: "Measure from day one",
            body: "The record went live a month before measurement. Today I would ship events in the first release.",
          },
        ],
      },
    },
    es: {
      product: "Dose Habits",
      status: "En producción",
      title: "De la comunidad al consultorio",
      summary:
        "MyDose nació como una red social de hábitos saludables y se volvió una plataforma para profesionales de la salud. Cuando la comunidad de uno de ellos no ganaba tracción, cancelaba. Con el equipo, llevé el producto adentro de la consulta: historia clínica con validez jurídica, agenda, mensajes y grabaciones que la IA transcribe y convierte en borrador.",
      facts: [
        {
          label: "Rol",
          value: "Product Designer y, después, Product Manager",
        },
        {
          label: "Período",
          value: "2024 y Oct 2025 – hoy",
        },
        {
          label: "Plataforma",
          value: "Web y aplicación",
        },
        {
          label: "Sector",
          value: "Salud",
        },
      ],
      hero: [
        {
          screen: "prontuario",
          alt: "Historia clínica con las atenciones por fecha. Los nombres y datos están desenfocados.",
          caption: "La historia clínica",
        },
      ],
      context: {
        title: "El contexto",
        body: [
          "MyDose empezó como una app de hábitos atómicos: una red social donde las personas registraban actividades diarias de salud, las compartían y formaban comunidades. En esa etapa, en 2024, yo era UX Designer. Diseñé los anuncios dentro de la app, estudié la gamificación y me ocupé de lo que una comunidad exige para ser segura: denuncia, bloqueo, cancelación y protección de datos. La denuncia cubría desde spam hasta riesgo de vida, y la persona revisaba todo antes de enviar.",
          "Pasé a otro proyecto y, cuando volví, el producto había pivotado. En lugar de los influencers había médicos y nutricionistas, que indicaban protocolos a sus pacientes y los convertían en producto para aumentar sus ingresos.",
          "Pero seguíamos atados a la comunidad. Los profesionales querían mucho tener la suya y no lograban crearla. Cuando no ganaba tracción, se iban.",
        ],
        figures: [
          {
            screen: "rede-descobrir",
            alt: "Pantalla para descubrir comunidades de salud. Rostro y nombre desenfocados.",
            caption: "2024: descubrir comunidades",
          },
          {
            screen: "rede-comunidade",
            alt: "Página de una comunidad, con miembros, publicaciones y el botón para entrar. Rostros y nombres desenfocados.",
            caption: "2024: la página de la comunidad",
          },
          {
            screen: "rede-atividades",
            alt: "Actividades del día, seis de diez completadas, y lo que hacen las personas.",
            caption: "2024: las actividades del día",
          },
          {
            screen: "rede-ponto",
            alt: "Aviso de un punto ganado por completar una carrera, con invitación a compartir una foto.",
            caption: "2024: un punto por actividad completada",
          },
          {
            screen: "denuncia-motivo",
            alt: "Pantalla para denunciar un mensaje, con cinco motivos, de spam a exposición de datos personales.",
            caption: "2024: denunciar un mensaje",
          },
          {
            screen: "denuncia-tipo",
            alt: "Lista de tipos de abuso o acoso, de lenguaje ofensivo a amenazas de violencia.",
            caption: "2024: detallar el abuso",
          },
          {
            screen: "denuncia-dados",
            alt: "Lista para marcar lo publicado sin consentimiento, como foto, dirección IP, nombre y tarjeta.",
            caption: "2024: el dato expuesto sin consentimiento",
          },
          {
            screen: "denuncia-risco",
            alt: "Pregunta sobre autolesión, con el aviso de llamar a emergencias si hay peligro inmediato.",
            caption: "2024: ante el riesgo, primero la emergencia",
          },
        ],
        closing:
          "La comunidad dependía de la tracción. La atención ya ocurría todos los días.",
      },
      bet: {
        title: "La apuesta",
        statement:
          "Creemos que más profesionales se quedarán si la atención, la historia clínica y el tratamiento están dentro del producto, con la comunidad en segundo plano. Sabremos que es cierto cuando las consultas se registren y se finalicen en él, semana tras semana.",
      },
      path: {
        title: "Cómo llegamos ahí",
        steps: [
          {
            title: "El giro hacia la clínica",
            body: "Junto con el equipo, propuse llevar a la app lo que el profesional ya hacía. Éramos un equipo reducido: un Head of Design, tres desarrolladores, un Head de CS y yo.",
          },
          {
            title: "Agenda, tratamiento y grabación",
            body: "Entre febrero y abril de 2026 empezamos a construir la agenda, el plan de tratamiento y la grabación de consultas con transcripción.",
          },
          {
            title: "Del prototipo al código",
            body: "Fue en este proyecto donde empecé a construir con IA. Además del prototipo, pasé a entregar la solución lista y probada.",
          },
          {
            title: "La norma antes que la pantalla",
            body: "Para la historia clínica, estudié las normas de los consejos de medicina y de psicología, la ley de firma electrónica y la ley brasileña de protección de datos. Mapeé la consulta de principio a fin, presencial y a distancia, con lo que es obligatorio en cada paso. Eso definió lo que la pantalla podía prometer.",
          },
          {
            title: "El uso real",
            body: "Una clienta pasó casi un año sin lograr adoptar el registro anterior. Y ninguna de las anamnesis existentes tenía más de un campo completo: la estructura sobraba.",
          },
          {
            title: "La implantación",
            body: "Lo lanzamos por partes y acompañé de cerca a los clientes, por WhatsApp, ajustando el producto con lo que aparecía en la rutina.",
          },
        ],
        figures: [
          {
            screen: "jornada-consulta",
            alt: "Mapa de la consulta: acciones, pensamientos, curva de emoción, dificultades y oportunidades para una médica.",
            caption:
              "La consulta vista por una médica: de la dificultad a la oportunidad",
          },
          {
            screen: "jornada-prontuario",
            alt: "Etapas de la consulta en la historia clínica: apertura por el médico, anamnesis y evolución, diagnóstico.",
            caption: "Una parte del mapa de la historia clínica, paso a paso",
          },
        ],
      },
      changes: {
        title: "Qué cambió",
        whyLabel: "Por qué",
        items: [
          {
            title: "La conversación se vuelve borrador",
            body: [
              "El profesional graba desde la propia atención, al iniciar o en cualquier momento, con la misma barra que tiene guardar y finalizar. Antes, confirma que el paciente lo autorizó.",
              "Después, la transcripción aparece separada por hablante y con el tiempo de cada intervención, al lado de los documentos que la IA escribe a partir de ella: anamnesis, evolución, certificado, derivación. El texto puede ir a un campo de la historia, y una etiqueta recuerda que necesita revisión.",
            ],
            why: "Escuchar y escribir al mismo tiempo empeora las dos cosas. La grabación ya existía, separada de la historia, y en la prueba interna las dos pantallas se disputaban el espacio. Con el equipo de desarrollo, pasó a ser parte de la atención. La IA adelanta la escritura, y quien atiende revisa y firma.",
            figures: [
              {
                screen: "transcricao",
                alt: "Consulta grabada: a la izquierda, el audio y la transcripción por hablante; a la derecha, la anamnesis generada, con la etiqueta IA — revisar. Las intervenciones están desenfocadas.",
                caption:
                  "Grabación de prueba, sin conversación clínica: la IA dejó N/A donde no había información",
              },
            ],
          },
          {
            title: "Escribir primero, estructurar solo lo necesario",
            body: [
              "Empecé diseñando con el SOAP, el guion estándar de los libros de medicina. En los grupos de soporte, los médicos contaban que no trabajaban así. Quité el guion y dejé un formulario más simple.",
              "Poco después del lanzamiento, una clienta simuló una consulta en vivo con nosotros. Los campos no seguían su forma de trabajar, y la historia clínica retrasaba la consulta. El control pasó a ser un solo campo, de texto libre.",
              "Después llegaron los modelos. Médicos, psicólogos y nutricionistas querían armar los suyos, con las escalas que aplican, y hoy cada profesional o clínica crea el propio. Solo se vuelve campo lo que el sistema usa: alergias y medicaciones, que generan alertas, y medidas y escalas, que se vuelven gráficos.",
            ],
            why: "Cada profesional cuenta la consulta a su manera. Cuando el formulario impone el mismo guion a todos, quien espera es el paciente.",
            figures: [
              {
                screen: "modelo",
                alt: "Modelo de control médico, con campo de texto para la evolución.",
                caption: "El modelo de control",
              },
            ],
          },
          {
            title: "Leer y atender en el mismo lugar",
            body: [
              "MyDose no tenía una historia clínica. Tenía un espacio de notas, apodado “bloc de notas”: guardaba texto, sin la estructura de una historia clínica electrónica.",
              "El primer plan era bloquear la salida hasta cerrar la consulta. La rutina de las clínicas mostró otra necesidad: finalizar sin firmar y volver después para revisar. Y, en las pruebas internas de la grabación, vimos que el médico necesita moverse por el producto para revisar el historial del paciente.",
              "Hoy existe una sola historia clínica, con dos estados: lectura y edición. Una barra acompaña al profesional por todo el producto, y el texto se guarda solo. Abre un examen antiguo o la agenda y vuelve a donde estaba.",
            ],
            why: "La consulta no es lineal, y quien atiende necesita mirar el pasado mientras escribe el presente. Con el texto guardado y la barra a mano, la persona se mueve por el producto sin perder el registro.",
            figures: [
              {
                screen: "gravar",
                alt: "Atención en curso con la invitación a grabar y la barra con Grabar, Guardar, Finalizar y Finalizar y firmar.",
                caption:
                  "La barra acompaña la atención, con la grabación incluida",
              },
            ],
          },
          {
            title: "Firmar con el certificado que el médico ya tiene",
            body: [
              "La firma con validez jurídica usa los certificados que los profesionales ya usaban en otros lugares. En las clínicas, una consulta sigue a la otra, y el texto a veces todavía necesita revisión. Por eso se puede finalizar y firmar después: el pendiente queda visible.",
            ],
            why: "Firmar tiene que costar menos que postergar. Y la pantalla nunca dice que algo está firmado cuando no lo está.",
            figures: [
              {
                screen: "assinatura",
                alt: "Atenciones con el aviso Finalizado, sin firma digital, y el botón Firmar.",
                caption: "Lo que falta firmar queda a la vista",
              },
            ],
          },
          {
            title: "La clínica que se va se lleva todo",
            body: [
              "Cuando una clienta pidió irse, el producto solo exportaba un paciente por vez. El mismo día recibió un paquete único: historias completas, grabaciones con transcripción, registro de pacientes y agenda, por enlace privado con contraseña aparte y una guía para abrirlo.",
            ],
            why: "La forma en que un cliente se va también es producto, y la historia debe seguir con quien cuida al paciente.",
            figures: [],
          },
          {
            title: "Encontrar la consulta en segundos",
            body: [
              "Una clínica avisó que la búsqueda encontraba la cita, pero no decía el día ni la hora. Ahora el resultado muestra fecha, hora, profesional y estado, y abre la agenda en la consulta correcta. La ficha del paciente también muestra la próxima.",
            ],
            why: "Quien busca está al teléfono con el paciente. La respuesta debe estar en la propia línea.",
            figures: [
              {
                screen: "busca",
                alt: "Búsqueda de consultas con fecha, hora y estado en el resultado. Los nombres están desenfocados.",
                caption: "Día, hora y estado en el propio resultado",
              },
            ],
          },
          {
            title: "La comunidad volvió a través de la atención",
            body: [
              "Quienes nos buscaban por la grabación de consultas, los mensajes automáticos o la agenda empezaron a ver la comunidad con otros ojos. Con ese contacto más cercano, fuimos introduciendo de a poco los protocolos de tratamiento como producto, los cursos, los e-books y otros materiales.",
              "También cambiamos la forma de entrar en ella. Cada tema ganó un espacio, con la conversación y los protocolos en el mismo lugar, y la pantalla de inicio empieza por lo que la persona tiene para hacer hoy.",
            ],
            why: "Antes, la comunidad era la condición para que el producto tuviera sentido. Ahora viene después de la atención, con pacientes que ya existen.",
            figures: [
              {
                screen: "app-inicio",
                alt: "Inicio de la aplicación: aviso de cinco actividades hoy y la lista de espacios de la comunidad, como sueño y alimentación.",
                caption: "El inicio hoy, con datos ficticios",
              },
              {
                screen: "app-espaco",
                alt: "Espacio sobre el sueño, con las pestañas Feed y Protocolos, una encuesta y publicaciones de miembros.",
                caption: "Un espacio por tema",
              },
            ],
          },
          {
            title: "El protocolo se vuelve el día de la persona",
            body: [
              "El protocolo se divide en fases, y cada una muestra solo las actividades de ese período. En el día a día, aparecen en una agenda única, con horario, junto con los desafíos y las consultas. La persona registra allí mismo y ve cuánto falta en la semana.",
            ],
            why: "Quien ya había cumplido la meta de la semana todavía veía faltas en los otros días. El plan debe ayudar a continuar, y no reclamar lo que ya se hizo.",
            figures: [
              {
                screen: "app-protocolos",
                alt: "Pestaña Protocolos de un espacio, con uno en curso, en el día 10 de 28, y otro para empezar.",
                caption: "En curso y para empezar",
              },
              {
                screen: "app-protocolo",
                alt: "Página de un protocolo de sueño de cuatro semanas, con progreso, días restantes y las actividades de la primera fase.",
                caption: "El protocolo en fases",
              },
              {
                screen: "app-meu-dia",
                alt: "Actividades de hoy de dos protocolos, con horario, conteo de la semana y dos ya hechas.",
                caption: "Todo lo de hoy",
              },
              {
                screen: "app-registrar",
                alt: "Actividad abierta, con el progreso de la semana y los botones para reprogramar o registrar.",
                caption: "Registrar o reprogramar",
              },
            ],
          },
        ],
      },
      results: {
        title: "Resultado",
        items: [
          {
            date: "24 de agosto de 2026",
            text: "Historia clínica en producción para los clientes, con la grabación dentro de la atención.",
          },
          {
            date: "14 de octubre",
            text: "Firma digital con validez jurídica.",
          },
          {
            date: "18 de noviembre",
            text: "Todas las funciones de la historia liberadas.",
          },
          {
            date: "10 de diciembre",
            text: "161 historias, 67 grabaciones y el registro de 1.791 pacientes entregados a la clínica que se fue.",
          },
          {
            date: "16 de diciembre",
            text: "Nueva búsqueda de consultas y próximas consultas en la ficha.",
          },
        ],
        pendingTitle: "Las quejas disminuyeron",
        pending:
          "El equipo de CS empezó a recibir menos quejas, y por eso creemos que las cancelaciones bajaron. No tengo el porcentaje. Los eventos de uso se recopilan desde el 29 de septiembre. Lo que me interesa: cuántas consultas se registran hasta el final, cuántos borradores de la IA se editan antes de firmar, cuánto tiempo queda pendiente la firma y cuántas clínicas mantienen el uso semana tras semana.",
      },
      lessons: {
        title: "Lo que aprendí",
        items: [
          {
            title: "El vocabulario es de quien atiende",
            body: "El método del libro parecía correcto en el papel. La forma de trabajar de las personas mostró otro camino.",
          },
          {
            title: "La confianza se construye con palabras exactas",
            body: "En salud, “finalizado” y “firmado” son cosas distintas. La interfaz debe decir solo lo que ocurrió.",
          },
          {
            title: "Medir desde el primer día",
            body: "La historia salió a producción un mes antes de la medición. Hoy pondría los eventos en la primera entrega.",
          },
        ],
      },
    },
  },
};

export default story;
