import type { Locale } from "./config";

export interface ConsentCopy {
  label: string;
  title: string;
  text: string;
  privacy: string;
  accept: string;
  refuse: string;
  /** Para o próprio Rodrigo, depois de usar ?minhas-visitas. */
  own: { out: string; back: string; close: string };
}

export const consentCopy: Record<Locale, ConsentCopy> = {
  pt: {
    label: "Medição de uso",
    title: "Posso medir sua visita?",
    text: "Uso Google Analytics e Microsoft Clarity para entender o que funciona aqui. Eles só ligam se você aceitar.",
    privacy: "Privacidade",
    accept: "Aceitar",
    refuse: "Recusar",
    own: {
      out: "Este navegador não será contado.",
      back: "Este navegador volta a ser contado, se aceitar a medição.",
      close: "Fechar",
    },
  },
  en: {
    label: "Usage measurement",
    title: "May I measure your visit?",
    text: "I use Google Analytics and Microsoft Clarity to understand what works here. They only turn on if you accept.",
    privacy: "Privacy",
    accept: "Accept",
    refuse: "Decline",
    own: {
      out: "This browser won't be counted.",
      back: "This browser will be counted again, if it accepts measurement.",
      close: "Close",
    },
  },
  es: {
    label: "Medición de uso",
    title: "¿Puedo medir tu visita?",
    text: "Uso Google Analytics y Microsoft Clarity para entender qué funciona aquí. Solo se activan si aceptas.",
    privacy: "Privacidad",
    accept: "Aceptar",
    refuse: "Rechazar",
    own: {
      out: "Este navegador no se contará.",
      back: "Este navegador vuelve a contarse, si acepta la medición.",
      close: "Cerrar",
    },
  },
};
