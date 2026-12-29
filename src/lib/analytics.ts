/**
 * Medição de uso: Google Analytics 4 e Microsoft Clarity.
 *
 * Nada é baixado nem enviado antes de a pessoa aceitar, e só no endereço
 * público. Cada evento leva um único parâmetro, `detail`.
 */
const GA_ID = "G-BGR14X6QG9";
const CLARITY_ID = "100okuflp9c";
const HOST = "rodrigoanselmo.com";

const CHOICE_KEY = "medicao";
const OWN_KEY = "medicao-propria";
/** ?minhas-visitas=fora deixa de contar este navegador; =contar desfaz. */
const OWN_PARAM = "minhas-visitas";
const YEAR = 365 * 24 * 60 * 60;

export type Choice = "yes" | "no";
type EventName =
  | "contact_click"
  | "resume_download"
  | "case_open"
  | "case_end"
  | "next_case"
  | "language_change"
  | "not_found"
  | "backstage_open";

type Queue = ((...args: unknown[]) => void) & { q?: unknown[] };
declare global {
  interface Window {
    dataLayer?: unknown[];
    clarity?: Queue;
  }
}

// O navegador pode bloquear o armazenamento: sem ele, a pergunta só se repete.
const read = (key: string) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};
const save = (key: string, value: string | null) => {
  try {
    if (value === null) localStorage.removeItem(key);
    else localStorage.setItem(key, value);
  } catch {
    /* sem armazenamento */
  }
};

let running = false;
const waiting = new Set<() => void>();

function gtag(..._args: unknown[]) {
  // O gtag.js só entende o objeto `arguments`, não uma lista comum.
  // eslint-disable-next-line prefer-rest-params
  (window.dataLayer ??= []).push(arguments);
}

/** A resposta vale por um ano; depois, o site pergunta de novo. */
export function currentChoice(): Choice | null {
  const [choice, at] = (read(CHOICE_KEY) ?? "").split("|");
  if (choice !== "yes" && choice !== "no") return null;
  return Date.now() - Number(at) < YEAR * 1000 ? choice : null;
}

export const isOwnVisit = () => read(OWN_KEY) === "1";

export function choose(choice: Choice) {
  save(CHOICE_KEY, `${choice}|${Date.now()}`);
  if (choice === "yes") start();
  else {
    clearCookies();
    // Recarregar é o único jeito de tirar da página os scripts já ligados.
    if (running) location.reload();
  }
}

function clearCookies() {
  for (const cookie of document.cookie.split("; ")) {
    const name = cookie.split("=")[0];
    if (!/^(_ga|_clck$|_clsk$)/.test(name)) continue;
    for (const domain of ["", `; domain=.${HOST}`])
      document.cookie = `${name}=; path=/; max-age=0${domain}`;
  }
}

function load(src: string) {
  const script = document.createElement("script");
  script.async = true;
  script.src = src;
  document.head.append(script);
}

function start() {
  if (running || location.hostname !== HOST || isOwnVisit()) return;
  running = true;

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  load(`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`);

  const clarity: Queue = (...args) => {
    (clarity.q ??= []).push(args);
  };
  window.clarity = clarity;
  clarity("consentv2", { ad_Storage: "denied", analytics_Storage: "granted" });
  load(`https://www.clarity.ms/tag/${CLARITY_ID}`);

  document.addEventListener("click", onClick, true);
  waiting.forEach((run) => run());
  waiting.clear();
}

export function track(name: EventName, detail: string) {
  if (!running) return;
  gtag("event", name, { detail: detail.slice(0, 100) });
  window.clarity?.("event", name);
}

/** Roda agora, ou assim que a pessoa aceitar. Devolve como cancelar. */
export function whenMeasuring(run: () => void) {
  if (running) run();
  else waiting.add(run);
  return () => {
    waiting.delete(run);
  };
}

function onClick(e: MouseEvent) {
  const el = (e.target as Element).closest<HTMLElement>("a, [data-ev]");
  if (!el) return;
  // data-ev="nome:detalhe", para o que o endereço do link não diz sozinho.
  if (el.dataset.ev) {
    const [name, detail = ""] = el.dataset.ev.split(":");
    track(name as EventName, detail);
    return;
  }
  const { href, protocol, hostname } = el as HTMLAnchorElement;
  if (el.hasAttribute("download"))
    track("resume_download", href.split("/").pop() ?? "");
  else if (protocol === "mailto:") track("contact_click", "email");
  else if (hostname === "wa.me") track("contact_click", "whatsapp");
  else if (hostname.endsWith("linkedin.com"))
    track("contact_click", "linkedin");
}

/** Na chegada, antes do roteador: lê ?minhas-visitas e liga se já aceitou. */
export function setUpAnalytics() {
  const url = new URL(location.href);
  const own = url.searchParams.get(OWN_PARAM);
  if (own === "fora" || own === "contar") {
    save(OWN_KEY, own === "fora" ? "1" : null);
    url.searchParams.delete(OWN_PARAM);
    history.replaceState(history.state, "", url);
    ownVisitChanged = true;
  }
  if (isOwnVisit() || currentChoice() !== "yes") clearCookies();
  else start();
}

/** Esta visita acabou de usar o endereço ?minhas-visitas. */
export let ownVisitChanged = false;
