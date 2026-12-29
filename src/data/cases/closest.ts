import { homeCases } from "./home";

const plain = (text: string) =>
  text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[^a-z0-9]/g, "");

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

/** O case cujo nome mais se parece com o fim do endereço, se algum parecer. */
export function closestCase(pathname: string) {
  const last = pathname.split("/").filter(Boolean).pop() ?? "";
  let typed = last;
  try {
    typed = decodeURIComponent(last);
  } catch {
    // Endereço com % solto: compara como veio.
  }
  typed = plain(typed.slice(0, 60));
  if (typed.length < 3) return undefined;

  let best: { slug: string; title: string } | undefined;
  let score = 0.65;
  for (const { slug, title } of homeCases) {
    if (!slug) continue;
    const s = Math.max(
      likeness(typed, plain(slug)),
      likeness(typed, plain(title)),
    );
    if (s > score) {
      score = s;
      best = { slug, title };
    }
  }
  return best;
}
