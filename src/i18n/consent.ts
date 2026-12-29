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
    title: "Coloco no ar, meço e melhoro.",
    text: "É assim que faço Growth Design, e este site segue a mesma regra. Posso medir sua visita com Google Analytics e Microsoft Clarity? Só começa se você aceitar.",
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
    title: "I ship, measure and improve.",
    text: "That's how I do Growth Design, and this site follows the same rule. May I measure your visit with Google Analytics and Microsoft Clarity? It only starts if you accept.",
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
    title: "Pongo en marcha, mido y mejoro.",
    text: "Así hago Growth Design, y este sitio sigue la misma regla. ¿Puedo medir tu visita con Google Analytics y Microsoft Clarity? Solo empieza si aceptas.",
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
