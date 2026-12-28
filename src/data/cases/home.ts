import type { LocalizedText } from "./types";

export interface HomeCase {
  /** Só existe quando o case já tem página própria. */
  slug?: string;
  title: string;
  line: LocalizedText;
}

export const homeCases: HomeCase[] = [
  {
    slug: "mydose-dose-scale",
    title: "Dose Scale",
    line: {
      pt: "Uma IA de marketing para profissionais de saúde que vendia, mas não segurava os clientes. Refizemos o produto em torno de uma conversa, com ele no ar.",
      en: "A marketing AI for health professionals that sold but didn't keep its clients. We rebuilt the product around a conversation, while it was live.",
      es: "Una IA de marketing para profesionales de la salud que se vendía, pero no retenía a sus clientes. Rehicimos el producto en torno a una conversación, con él en producción.",
    },
  },
  {
    slug: "mydose-dose-habits",
    title: "Dose Habits",
    line: {
      pt: "De rede social de hábitos a parceiro do consultório: prontuário com validade jurídica e consultas gravadas que a IA transforma em rascunho.",
      en: "From a social network for habits to a partner in the consulting room: a legally valid health record and recorded appointments that AI turns into a draft.",
      es: "De red social de hábitos a aliado del consultorio: historia clínica con validez jurídica y consultas grabadas que la IA convierte en borrador.",
    },
  },
  {
    slug: "mercado-farma",
    title: "Mercado Farma",
    line: {
      pt: "Growth para o e-commerce de medicamentos do Grupo NC: mais farmácias comprando on-line, com cadastro aberto, feiras e liveshops que chegaram a R$ 2 milhões em uma edição.",
      en: "Growth for Grupo NC's medicine e-commerce: more pharmacies buying online, through open sign-up, trade fairs and live shopping that reached R$ 2 million in a single edition.",
      es: "Growth para el e-commerce de medicamentos de Grupo NC: más farmacias comprando online, con registro abierto, ferias y liveshops que llegaron a R$ 2 millones en una edición.",
    },
  },
  {
    slug: "vitamine-se",
    title: "Vitamine-se",
    line: {
      pt: "Consultoria de growth design e UX/UI para um e-commerce de suplementos: o funil, da página de produto ao checkout, transformado em hipóteses para testar.",
      en: "Growth design and UX/UI consulting for a supplements e-commerce: the funnel, from product page to checkout, turned into hypotheses to test.",
      es: "Consultoría de growth design y UX/UI para un e-commerce de suplementos: el embudo, de la página de producto al checkout, convertido en hipótesis para probar.",
    },
  },
  {
    slug: "pieracciani",
    title: "Pieracciani",
    line: {
      pt: "Site novo para uma consultoria de inovação que mudava de marca: três frentes claras, um quiz que parte do desafio e edição sem código.",
      en: "A new website for an innovation consultancy going through a rebrand: three clear areas, a quiz that starts from the challenge and no-code editing.",
      es: "Sitio nuevo para una consultora de innovación que cambiaba de marca: tres frentes claros, un quiz que parte del desafío y edición sin código.",
    },
  },
  {
    slug: "pier-x",
    title: "Pier X",
    line: {
      pt: "Plataforma para gerir a Lei do Bem: horas registradas por quem trabalhou, planilhas do Excel aceitas e um formulário que aparece aos poucos.",
      en: "A platform to manage Brazil's R&D tax incentive: hours recorded by those who worked them, Excel files welcome and a form that unfolds step by step.",
      es: "Plataforma para gestionar la Lei do Bem: horas registradas por quien las trabajó, planillas de Excel aceptadas y un formulario que aparece de a poco.",
    },
  },
  {
    slug: "radar-da-inovacao",
    title: "Radar da Inovação",
    line: {
      pt: "Editais de fomento em um só lugar, com uma nota que mostra quais combinam com cada empresa.",
      en: "Funding calls in one place, with a score that shows which ones fit each company.",
      es: "Convocatorias de financiación en un solo lugar, con un puntaje que muestra cuáles encajan con cada empresa.",
    },
  },
  {
    slug: "moodbe",
    title: "MoodBe",
    line: {
      pt: "Um app de encontros que quer tirar as pessoas do app. Entrevistas em dois países mudaram o perfil, a conversa e a segurança.",
      en: "A dating app that wants to get people off the app. Interviews in two countries changed profiles, chat and safety.",
      es: "Una app de citas que quiere sacar a las personas de la app. Entrevistas en dos países cambiaron el perfil, la conversación y la seguridad.",
    },
  },
  {
    slug: "sara",
    title: "Sara",
    line: {
      pt: "Uma Wikipédia dos medicamentos: a bula de papel vira busca, tópicos e vídeo, fácil para qualquer pessoa.",
      en: "A Wikipedia of medicines: the paper leaflet becomes search, topics and video, easy for anyone.",
      es: "Una Wikipedia de los medicamentos: el prospecto en papel se vuelve búsqueda, temas y video, fácil para cualquier persona.",
    },
  },
  {
    slug: "georgiapro",
    title: "GeorgiaPro",
    line: {
      pt: "Uma loja americana de materiais de construção com três meses para vender on-line antes de estrear na TV.",
      en: "An American building materials store with three months to start selling online before its TV premiere.",
      es: "Una tienda estadounidense de materiales de construcción con tres meses para vender online antes de estrenar en la TV.",
    },
  },
  {
    slug: "aion-solution",
    title: "Aion Solution",
    line: {
      pt: "Dados de lucratividade do varejo traduzidos em próximas ações, cada uma para a pessoa certa.",
      en: "Retail profitability data translated into next actions, each one for the right person.",
      es: "Datos de rentabilidad del retail traducidos en próximas acciones, cada una para la persona correcta.",
    },
  },
  {
    slug: "eadtech",
    title: "EaD Tech",
    line: {
      pt: "Uma plataforma de ensino refeita em um mês, com o cliente final do lado.",
      en: "A learning platform rebuilt in one month, side by side with the end client.",
      es: "Una plataforma de enseñanza rehecha en un mes, junto al cliente final.",
    },
  },
  {
    slug: "portal-de-licitacoes",
    title: "Portal de Licitações",
    line: {
      pt: "Licitações que o fornecedor encontra a tempo e entende rápido.",
      en: "Public tenders that suppliers find in time and understand quickly.",
      es: "Licitaciones que el proveedor encuentra a tiempo y entiende rápido.",
    },
  },
];

/** O próximo case que já tem página, na ordem da home. No fim, volta ao começo. */
export function nextHomeCase(slug: string): HomeCase & { slug: string } {
  const withPage = homeCases.filter(
    (c): c is HomeCase & { slug: string } => c.slug !== undefined,
  );
  const index = withPage.findIndex((c) => c.slug === slug);
  return withPage[(index + 1) % withPage.length];
}
