/**
 * As telas de cada capa, em public/cases/<slug>/. A primeira é a que fica à
 * vista; as outras passam dentro do aparelho quando a capa está em destaque.
 * Só telas cheias: imagem que já é mockup vira um aparelho dentro do outro.
 * A largura aparece sempre inteira e a sobra sai por baixo, como numa página
 * aberta. Para não faltar altura, no notebook a imagem vai até 1,83:1.
 *
 * Depois de mudar esta lista, rode `npm run covers`.
 */
export const COVERS: Record<
  string,
  { device: "laptop" | "phone"; screens: string[] }
> = {
  "mydose-dose-scale": {
    device: "phone",
    screens: ["pilha.jpg", "vitrine.jpg", "exemplo.jpg"],
  },
  "mydose-dose-habits": {
    device: "laptop",
    screens: ["prontuario.webp", "transcricao.webp"],
  },
  "mercado-farma": { device: "laptop", screens: ["entrada.webp"] },
  "pier-x": {
    device: "laptop",
    screens: ["horas.webp", "acessos.webp", "planilha.webp"],
  },
  "vitamine-se": {
    device: "laptop",
    screens: ["produto.webp", "catalogo.webp", "tela-depois.webp"],
  },
  pieracciani: {
    device: "laptop",
    screens: ["inicio.webp", "consultoria.webp"],
  },
  "radar-da-inovacao": {
    device: "laptop",
    screens: ["editais.webp", "hub.webp", "projeto.webp"],
  },
  moodbe: {
    device: "phone",
    screens: ["encontros.webp", "habitos.webp", "meus-encontros.webp"],
  },
  sara: {
    device: "phone",
    screens: ["inicio.webp", "bula.webp", "lembretes.webp"],
  },
  georgiapro: {
    device: "laptop",
    screens: ["produto.webp", "conta.webp", "retirada.webp"],
  },
  "aion-solution": {
    device: "laptop",
    screens: ["painel.webp", "simulador.webp"],
  },
  eadtech: {
    device: "laptop",
    screens: ["torneios.webp", "colecoes.webp", "loja.webp"],
  },
  "portal-de-licitacoes": {
    device: "laptop",
    screens: ["portal.webp", "inicio.webp", "manuais.webp"],
  },
};

/** A versão pequena de cada tela, para o celular (scripts/generate-covers.mjs). */
export const smallCover = (file: string) =>
  `capa/${file.replace(/\.\w+$/, ".webp")}`;
