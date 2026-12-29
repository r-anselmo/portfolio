import type { Locale } from "./config";

export interface PrivacyCopy {
  docTitle: string;
  description: string;
  title: [string, string];
  lead: string;
  choice: {
    title: string;
    yes: string;
    no: string;
    none: string;
    own: string;
  };
  sections: { title: string; body: string[] }[];
  links: { label: string; google: string; microsoft: string };
  rights: { title: string; body: string };
  updated: string;
}

export const privacyCopy: Record<Locale, PrivacyCopy> = {
  pt: {
    docTitle: "Privacidade | Rodrigo Anselmo",
    description:
      "O que este site mede, com quais ferramentas, por quanto tempo e como mudar sua escolha.",
    title: ["O que eu meço", "e por quê"],
    lead: "Quero saber quais cases ajudam e onde o site atrapalha. Para isso, uso duas ferramentas de medição. Elas só ligam se você aceitar.",
    choice: {
      title: "Sua escolha",
      yes: "Você aceitou. Sua visita é medida neste navegador.",
      no: "Você recusou. Sua visita não é medida.",
      none: "Você ainda não escolheu. Sua visita não é medida.",
      own: "Este navegador está fora da contagem.",
    },
    sections: [
      {
        title: "O que é medido",
        body: [
          "Páginas abertas, de onde você veio, cliques, rolagem, downloads, tipo de aparelho, navegador, idioma e localização aproximada.",
          "O Clarity também grava como a página foi usada: movimento do cursor, toques e rolagem.",
          "Não peço seu nome nem seu e-mail, e não uso esses dados para anúncios.",
        ],
      },
      {
        title: "Quem recebe os dados",
        body: [
          "O Google, pelo Google Analytics, e a Microsoft, pelo Clarity. As duas empresas podem guardar dados fora do Brasil e seguem as próprias políticas de privacidade.",
        ],
      },
      {
        title: "Por quanto tempo",
        body: [
          "Google Analytics: até 14 meses. Clarity: 30 dias para as gravações e até 9 meses para os mapas de clique e uma amostra das gravações.",
          "Os cookies delas neste site duram até dois anos e são apagados se você recusar. Sua escolha vale por um ano: depois, pergunto de novo.",
          "A Microsoft ainda grava cookies de identificação nos endereços dela (Clarity e Bing), por até 13 meses. Esses eu não consigo apagar: só limpando os cookies do seu navegador.",
        ],
      },
      {
        title: "O que acontece mesmo sem aceitar",
        body: [
          "Sua resposta fica guardada só neste navegador. O site é hospedado no GitHub e usa fontes do Google: como em qualquer site, esses servidores recebem seu endereço IP para entregar a página.",
        ],
      },
    ],
    links: {
      label: "Políticas de privacidade",
      google: "Privacidade no Google",
      microsoft: "Privacidade na Microsoft",
    },
    rights: {
      title: "Seus direitos",
      body: "Você pode mudar de ideia aqui, quando quiser. Para saber que dados existem sobre você ou pedir que sejam apagados, como garante a LGPD, escreva para mim. O responsável por este site é Rodrigo Anselmo.",
    },
    updated: "Atualizado em 29 de dezembro de 2026.",
  },
  en: {
    docTitle: "Privacy | Rodrigo Anselmo",
    description:
      "What this site measures, with which tools, for how long, and how to change your choice.",
    title: ["What I measure", "and why"],
    lead: "I want to know which case studies help and where the site gets in the way. For that, I use two measurement tools. They only turn on if you accept.",
    choice: {
      title: "Your choice",
      yes: "You accepted. Your visit is measured in this browser.",
      no: "You declined. Your visit is not measured.",
      none: "You haven't chosen yet. Your visit is not measured.",
      own: "This browser is not being counted.",
    },
    sections: [
      {
        title: "What is measured",
        body: [
          "Pages opened, where you came from, clicks, scrolling, downloads, device type, browser, language and approximate location.",
          "Clarity also records how the page was used: cursor movement, taps and scrolling.",
          "I don't ask for your name or email, and I don't use this data for ads.",
        ],
      },
      {
        title: "Who receives the data",
        body: [
          "Google, through Google Analytics, and Microsoft, through Clarity. Both companies may store data outside your country and follow their own privacy policies.",
        ],
      },
      {
        title: "For how long",
        body: [
          "Google Analytics: up to 14 months. Clarity: 30 days for recordings, and up to 9 months for click maps and a sample of recordings.",
          "Their cookies on this site last up to two years and are deleted if you decline. Your choice is valid for a year: after that, I ask again.",
          "Microsoft also sets identification cookies on its own addresses (Clarity and Bing), for up to 13 months. I can't delete those: only clearing your browser's cookies does.",
        ],
      },
      {
        title: "What happens even if you decline",
        body: [
          "Your answer is kept only in this browser. The site is hosted on GitHub and uses Google fonts: as with any site, those servers receive your IP address in order to deliver the page.",
        ],
      },
    ],
    links: {
      label: "Privacy policies",
      google: "Privacy at Google",
      microsoft: "Privacy at Microsoft",
    },
    rights: {
      title: "Your rights",
      body: "You can change your mind here at any time. To find out what data exists about you or ask for it to be deleted, write to me. Rodrigo Anselmo is responsible for this site.",
    },
    updated: "Updated on December 29, 2026.",
  },
  es: {
    docTitle: "Privacidad | Rodrigo Anselmo",
    description:
      "Qué mide este sitio, con qué herramientas, durante cuánto tiempo y cómo cambiar tu elección.",
    title: ["Qué mido", "y por qué"],
    lead: "Quiero saber qué casos ayudan y dónde el sitio estorba. Para eso, uso dos herramientas de medición. Solo se activan si aceptas.",
    choice: {
      title: "Tu elección",
      yes: "Aceptaste. Tu visita se mide en este navegador.",
      no: "Rechazaste. Tu visita no se mide.",
      none: "Todavía no elegiste. Tu visita no se mide.",
      own: "Este navegador está fuera del conteo.",
    },
    sections: [
      {
        title: "Qué se mide",
        body: [
          "Páginas abiertas, de dónde vienes, clics, desplazamiento, descargas, tipo de dispositivo, navegador, idioma y ubicación aproximada.",
          "Clarity también graba cómo se usó la página: movimiento del cursor, toques y desplazamiento.",
          "No pido tu nombre ni tu correo, y no uso estos datos para anuncios.",
        ],
      },
      {
        title: "Quién recibe los datos",
        body: [
          "Google, a través de Google Analytics, y Microsoft, a través de Clarity. Ambas empresas pueden guardar datos fuera de tu país y siguen sus propias políticas de privacidad.",
        ],
      },
      {
        title: "Durante cuánto tiempo",
        body: [
          "Google Analytics: hasta 14 meses. Clarity: 30 días para las grabaciones y hasta 9 meses para los mapas de clics y una muestra de las grabaciones.",
          "Sus cookies en este sitio duran hasta dos años y se borran si rechazas. Tu elección vale un año: después, vuelvo a preguntar.",
          "Microsoft también guarda cookies de identificación en sus propias direcciones (Clarity y Bing), hasta 13 meses. Esas no puedo borrarlas: solo limpiando las cookies de tu navegador.",
        ],
      },
      {
        title: "Qué ocurre aunque no aceptes",
        body: [
          "Tu respuesta se guarda solo en este navegador. El sitio está alojado en GitHub y usa fuentes de Google: como en cualquier sitio, esos servidores reciben tu dirección IP para entregar la página.",
        ],
      },
    ],
    links: {
      label: "Políticas de privacidad",
      google: "Privacidad en Google",
      microsoft: "Privacidad en Microsoft",
    },
    rights: {
      title: "Tus derechos",
      body: "Puedes cambiar de idea aquí cuando quieras. Para saber qué datos existen sobre ti o pedir que se borren, escríbeme. El responsable de este sitio es Rodrigo Anselmo.",
    },
    updated: "Actualizado el 29 de diciembre de 2026.",
  },
};
