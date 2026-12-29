import type { Locale } from "./config";

export interface NotFoundCopy {
  docTitle: string;
  error: string;
  /** Duas frases: a segunda leva a cor. */
  title: [string, string];
  lead: string;
  paths: string;
  /** Quando o endereço lembra o de um case. */
  guess: (name: string) => string;
  /** Quando o endereço lembra o assunto de um case. */
  topic: (label: string, name: string) => string;
  seeCase: (name: string) => string;
  about: string;
  aboutText: string;
  resumeText: string;
  talk: string;
  talkText: string;
  why: string;
  notes: { title: string; text: string }[];
}

export const notFoundCopy: Record<Locale, NotFoundCopy> = {
  pt: {
    docTitle: "Página não encontrada | Rodrigo Anselmo",
    error: "Erro 404",
    title: ["Este caminho não existe.", "Desenhei outros para você."],
    lead: "O endereço pode ter mudado ou ter sido digitado errado. Escolha por onde seguir.",
    paths: "Caminhos para seguir",
    guess: (name) => `Você procurava o case ${name}?`,
    topic: (label, name) => `Um case sobre ${label}: ${name}`,
    seeCase: (name) => `Ver o case ${name}`,
    about: "Me conhecer",
    aboutText: "Do Direito ao design, e no que acredito.",
    resumeText: "Em PDF, com minha trajetória e meus projetos.",
    talk: "Falar comigo",
    talkText: "Abre uma conversa no WhatsApp.",
    why: "Por que esta tela existe",
    notes: [
      {
        title: "UX",
        text: "A tela diz o que aconteceu, sem culpar ninguém, e mostra para onde ir. O caminho mais provável, pelo endereço digitado, vem primeiro.",
      },
      {
        title: "Growth",
        text: "Quem cai aqui costuma ir embora. Em vez de um beco sem saída, a pessoa encontra um próximo passo.",
      },
      {
        title: "Produto",
        text: "O caminho feliz é só um dos caminhos. O que acontece fora dele também faz parte da experiência.",
      },
    ],
  },
  en: {
    docTitle: "Page not found | Rodrigo Anselmo",
    error: "Error 404",
    title: ["This path doesn't exist.", "I designed others for you."],
    lead: "The address may have changed or been mistyped. Choose where to go next.",
    paths: "Paths to follow",
    guess: (name) => `Looking for the ${name} case?`,
    topic: (label, name) => `A case about ${label}: ${name}`,
    seeCase: (name) => `See the ${name} case`,
    about: "Get to know me",
    aboutText: "From law to design, and what I believe in.",
    resumeText: "A PDF with my background and projects.",
    talk: "Talk to me",
    talkText: "Opens a WhatsApp chat.",
    why: "Why this screen exists",
    notes: [
      {
        title: "UX",
        text: "The screen says what happened, blames no one and shows where to go. The likeliest path, judging by the address, comes first.",
      },
      {
        title: "Growth",
        text: "People who land here usually leave. Instead of a dead end, they find a next step.",
      },
      {
        title: "Product",
        text: "The happy path is only one of the paths. What happens outside it is part of the experience too.",
      },
    ],
  },
  es: {
    docTitle: "Página no encontrada | Rodrigo Anselmo",
    error: "Error 404",
    title: ["Este camino no existe.", "Diseñé otros para ti."],
    lead: "La dirección puede haber cambiado o estar mal escrita. Elige por dónde seguir.",
    paths: "Caminos para seguir",
    guess: (name) => `¿Buscabas el caso ${name}?`,
    topic: (label, name) => `Un caso sobre ${label}: ${name}`,
    seeCase: (name) => `Ver el caso ${name}`,
    about: "Conocerme",
    aboutText: "Del Derecho al diseño, y en qué creo.",
    resumeText: "En PDF, con mi trayectoria y mis proyectos.",
    talk: "Hablar conmigo",
    talkText: "Abre una conversación en WhatsApp.",
    why: "Por qué existe esta pantalla",
    notes: [
      {
        title: "UX",
        text: "La pantalla dice qué pasó, sin culpar a nadie, y muestra adónde ir. El camino más probable, según la dirección, va primero.",
      },
      {
        title: "Growth",
        text: "Quien llega aquí suele irse. En lugar de un callejón sin salida, encuentra un próximo paso.",
      },
      {
        title: "Producto",
        text: "El camino feliz es solo uno de los caminos. Lo que pasa fuera de él también es parte de la experiencia.",
      },
    ],
  },
};
