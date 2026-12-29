import { isLocale } from "@/i18n/config";
import { homeCases } from "./home";
import { intents, topics } from "./topics";
import type { LocalizedText } from "./types";

interface Found {
  slug: string;
  title: string;
}

export type Wanted =
  | ({ kind: "case" } & Found)
  | ({ kind: "topic"; label: LocalizedText } & Found)
  | { kind: "about" | "resume" | "talk" };

const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

const decode = (text: string) => {
  try {
    return decodeURIComponent(text);
  } catch {
    // Endereço com % solto: compara como veio.
    return text;
  }
};

/** Quantas letras é preciso trocar, tirar ou pôr para ir de uma palavra à outra. */
function distance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const next = [i];
    for (let j = 1; j <= b.length; j++) {
      next[j] = Math.min(
        row[j] + 1,
        next[j - 1] + 1,
        row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1),
      );
    }
    row = next;
  }
  return row[b.length];
}

function likeness(typed: string, name: string): number {
  if (typed === name) return 1;
  // Pedaço do nome ("farma") ou nome com sobra ("sara-app").
  const [short, long] =
    typed.length < name.length ? [typed, name] : [name, typed];
  if (short.length >= 4 && long.includes(short)) return 0.9;
  return 1 - distance(typed, name) / long.length;
}

function byName(typed: string): Found | undefined {
  if (typed.length < 3) return undefined;
  let best: Found | undefined;
  let score = 0.65;
  for (const { slug, title } of homeCases) {
    if (!slug) continue;
    const s = Math.max(
      ...[slug, title].map((n) =>
        likeness(typed, plain(n).replace(/[^a-z0-9]/g, "")),
      ),
    );
    if (s > score) {
      score = s;
      best = { slug, title };
    }
  }
  return best;
}

/** Palavra curta só vale inteira; a longa aceita plural e uma letra errada. */
function matches(tokens: string[], word: string): boolean {
  if (word.length < 5)
    return tokens.some((t) => t === word || t === `${word}s`);
  return (
    tokens.join("").includes(word) ||
    tokens.some((t) => t.length >= 5 && distance(t, word) <= 1)
  );
}

const weight = (tokens: string[], words: string[]) =>
  words.reduce((sum, w) => sum + (matches(tokens, w) ? w.length : 0), 0);

/**
 * O que a pessoa parecia procurar, só pelo endereço: o nome de um case, uma
 * página (contato, currículo, sobre) ou um assunto. Nada sai do navegador.
 */
export function whatWasWanted(
  pathname: string,
  search = "",
): Wanted | undefined {
  const params = new URLSearchParams(search);
  const query = ["q", "s", "search", "busca"]
    .map((k) => params.get(k))
    .find(Boolean);
  const parts = pathname
    .split("/")
    .filter((p, i) => p && !(i === 1 && isLocale(p)) && p !== "cases")
    .map(decode);
  if (query) parts.push(query);
  const clean = parts.map((p) => plain(p.slice(0, 80)));
  const last = clean[clean.length - 1] ?? "";
  const tokens = clean.flatMap((p) => p.split(/[^a-z0-9]+/)).filter(Boolean);
  if (!tokens.length) return undefined;

  const named = byName(last.replace(/[^a-z0-9]/g, ""));
  if (named) return { kind: "case", ...named };

  for (const kind of ["talk", "resume", "about"] as const)
    if (weight(tokens, intents[kind])) return { kind };

  let best: Wanted | undefined;
  let score = 0;
  for (const { slug, label, words } of topics) {
    const s = weight(tokens, words);
    const title = homeCases.find((c) => c.slug === slug)?.title;
    if (s > score && title) {
      score = s;
      best = { kind: "topic", slug, title, label };
    }
  }
  return best;
}
