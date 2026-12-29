/**
 * Writes one HTML file per public route into dist/, so GitHub Pages answers
 * 200 (instead of the 404.html fallback) and crawlers and link previews get
 * the right title, description and language without running JavaScript.
 * Runs after `vite build`; the app itself still renders on the client.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const server = await createServer({
  root,
  configFile: false,
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": path.join(root, "src") } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

let config, dictionaries, stories;
try {
  config = await server.ssrLoadModule("/src/i18n/config.ts");
  ({ dictionaries } = await server.ssrLoadModule(
    "/src/i18n/dictionaries/index.ts",
  ));
  ({ stories } = await server.ssrLoadModule("/src/data/cases/stories/index.ts"));
} finally {
  await server.close();
}

const { DEFAULT_LOCALE, LOCALES, OG_LOCALES, SITE_ORIGIN } = config;
const htmlLang = (locale) => (locale === "pt" ? "pt-BR" : locale);

const escape = (text) =>
  text
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");

// The build's index.html without the tags that change from page to page.
const template = (await readFile(path.join(dist, "index.html"), "utf8"))
  .replace(/\s*<title>[\s\S]*?<\/title>/, "")
  .replace(/\s*<meta\s+(?:name="description"|property="og:[^"]*")[^>]*>/g, "");

function render({ locale, route, title, description, type }) {
  const url = (l) => `${SITE_ORIGIN}/${l}${route}`;
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:site_name" content="Rodrigo Anselmo" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${url(locale)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[locale]}" />`,
    `<meta property="og:image" content="${SITE_ORIGIN}/og.jpg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<link rel="canonical" href="${url(locale)}" />`,
    ...LOCALES.map(
      (l) =>
        `<link rel="alternate" hreflang="${htmlLang(l)}" href="${url(l)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${url(DEFAULT_LOCALE)}" />`,
  ];
  return template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${htmlLang(locale)}"`)
    .replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`);
}

async function write(file, html) {
  const target = path.join(dist, file);
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, html);
}

// Any other address: GitHub Pages serves this with status 404 and the app
// shows its own "not found" page, in the language of the address.
await write(
  "404.html",
  template.replace(
    "</head>",
    () =>
      `  <title>Página não encontrada | Rodrigo Anselmo</title>\n    <meta name="robots" content="noindex" />\n  </head>`,
  ),
);

let count = 0;
for (const locale of LOCALES) {
  const { title, description } = dictionaries[locale].meta;
  const home = render({ locale, route: "", title, description, type: "website" });
  // /pt and /pt/ are both linked to, so both need a file.
  await write(`${locale}.html`, home);
  await write(`${locale}/index.html`, home);
  if (locale === DEFAULT_LOCALE) await write("index.html", home);
  count++;

  for (const story of stories) {
    const { product, summary } = story.content[locale];
    await write(
      `${locale}/cases/${story.slug}.html`,
      render({
        locale,
        route: `/cases/${story.slug}`,
        title: `${product} | Rodrigo Anselmo`,
        description: summary,
        type: "article",
      }),
    );
    count++;
  }
}
console.log(`${count} static pages written to dist/`);
