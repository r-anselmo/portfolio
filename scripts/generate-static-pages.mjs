/**
 * Writes one HTML file per public route into dist/, so GitHub Pages answers
 * 200 (instead of the 404.html fallback) and crawlers and link previews get
 * the whole page (text, metadata, structured data) without running JavaScript.
 * Also writes sitemap.xml and robots.txt. Runs after `vite build`; in the
 * browser the app takes over this same HTML (see src/main.tsx).
 */
import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

// Before React loads: its production build, the one visitors get.
process.env.NODE_ENV = "production";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dist = path.join(root, "dist");

const server = await createServer({
  root,
  configFile: false,
  mode: "production",
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": path.join(root, "src") } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});

let config, dictionaries, stories, homeCopy, privacyCopy, renderRoute;
try {
  config = await server.ssrLoadModule("/src/i18n/config.ts");
  ({ dictionaries } = await server.ssrLoadModule(
    "/src/i18n/dictionaries/index.ts",
  ));
  ({ stories } = await server.ssrLoadModule(
    "/src/data/cases/stories/index.ts",
  ));
  ({ homeCopy } = await server.ssrLoadModule("/src/i18n/home.ts"));
  ({ privacyCopy } = await server.ssrLoadModule("/src/i18n/privacy.ts"));
  ({ renderRoute } = await server.ssrLoadModule("/src/entry-server.tsx"));
} finally {
  await server.close();
}

const { DEFAULT_LOCALE, LOCALES, OG_LOCALES, SITE_ORIGIN, shareImage } = config;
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

const manifestDir = path.join(dist, ".vite");
const manifest = JSON.parse(
  await readFile(path.join(manifestDir, "manifest.json"), "utf8"),
);
await rm(manifestDir, { recursive: true });

/**
 * Tags for the files a route needs besides the entry. The styles must be in the
 * HTML: loaded by the script, the text would show up unstyled first.
 */
function assetTags(routeFile) {
  const css = new Set();
  const js = new Set();
  const visit = (key) => {
    const chunk = manifest[key];
    if (!chunk) throw new Error(`"${key}" is not in the build manifest`);
    if (chunk.isEntry || js.has(chunk.file)) return;
    chunk.imports?.forEach(visit);
    js.add(chunk.file);
    chunk.css?.forEach((file) => css.add(file));
  };
  visit("src/routes/$lang/route.tsx?tsr-split=component");
  visit(`src/routes/$lang/${routeFile}?tsr-split=component`);
  return [
    ...[...css].map((f) => `<link rel="stylesheet" crossorigin href="/${f}">`),
    ...[...js].map(
      (f) => `<link rel="modulepreload" crossorigin href="/${f}">`,
    ),
  ];
}
const HOME_ASSETS = assetTags("index.tsx");
const PRIVACY_ASSETS = assetTags("privacy.tsx");
const CASE_ASSETS = assetTags("cases/$slug.tsx");

const PERSON_ID = `${SITE_ORIGIN}/#person`;
const person = (locale) => ({
  "@type": "Person",
  "@id": PERSON_ID,
  name: "Rodrigo Anselmo",
  url: SITE_ORIGIN,
  image: `${SITE_ORIGIN}/rodrigo.jpg`,
  jobTitle: homeCopy[locale].role.split(" · "),
  description: homeCopy[locale].lead,
  sameAs: ["https://www.linkedin.com/in/rodrigo-anselmo-da-silva"],
});

// "<" escaped so no text can close the script tag.
const jsonLd = (graph) =>
  `<script type="application/ld+json">${JSON.stringify({
    "@context": "https://schema.org",
    "@graph": graph,
  }).replace(/</g, "\\u003c")}</script>`;

async function render({
  locale,
  route,
  title,
  description,
  type,
  image = shareImage(locale),
  imageAlt = title,
  assets,
  graph,
}) {
  const url = (l) => `${SITE_ORIGIN}/${l}${route}`;
  // React puts a preload before the content for every image that is not lazy.
  // Only the main photo is worth it: the others would compete with the text.
  const preloads = [];
  const body = (await renderRoute(`/${locale}${route}`)).replace(
    /<link rel="preload" as="image"[^>]*>/g,
    (tag) => {
      if (tag.includes('fetchPriority="high"')) preloads.push(tag);
      return "";
    },
  );
  const tags = [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}" />`,
    `<meta property="og:site_name" content="Rodrigo Anselmo" />`,
    `<meta property="og:title" content="${escape(title)}" />`,
    `<meta property="og:description" content="${escape(description)}" />`,
    `<meta property="og:type" content="${type}" />`,
    `<meta property="og:url" content="${url(locale)}" />`,
    `<meta property="og:locale" content="${OG_LOCALES[locale]}" />`,
    `<meta property="og:image" content="${SITE_ORIGIN}/${image}" />`,
    `<meta property="og:image:type" content="image/jpeg" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${escape(imageAlt)}" />`,
    `<link rel="canonical" href="${url(locale)}" />`,
    ...LOCALES.map(
      (l) =>
        `<link rel="alternate" hreflang="${htmlLang(l)}" href="${url(l)}" />`,
    ),
    `<link rel="alternate" hreflang="x-default" href="${url(DEFAULT_LOCALE)}" />`,
    ...preloads,
    ...assets,
    jsonLd(graph),
  ];
  return template
    .replace(/<html lang="[^"]*"/, () => `<html lang="${htmlLang(locale)}"`)
    .replace("</head>", () => `  ${tags.join("\n    ")}\n  </head>`)
    .replace('<div id="root"></div>', () => `<div id="root">${body}</div>`);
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
  const home = await render({
    locale,
    route: "",
    title,
    description,
    type: "website",
    assets: HOME_ASSETS,
    graph: [
      {
        "@type": "WebSite",
        name: "Rodrigo Anselmo",
        url: SITE_ORIGIN,
        inLanguage: htmlLang(locale),
        publisher: { "@id": PERSON_ID },
      },
      person(locale),
    ],
  });
  // /pt and /pt/ are both linked to, so both need a file.
  await write(`${locale}.html`, home);
  await write(`${locale}/index.html`, home);
  if (locale === DEFAULT_LOCALE) await write("index.html", home);
  count++;

  // Reachable from every page, but left out of the sitemap.
  await write(
    `${locale}/privacy.html`,
    await render({
      locale,
      route: "/privacy",
      title: privacyCopy[locale].docTitle,
      description: privacyCopy[locale].description,
      type: "website",
      assets: PRIVACY_ASSETS,
      graph: [person(locale)],
    }),
  );
  count++;

  for (const story of stories) {
    const { product, summary, title: headline } = story.content[locale];
    const url = `${SITE_ORIGIN}/${locale}/cases/${story.slug}`;
    await write(
      `${locale}/cases/${story.slug}.html`,
      await render({
        locale,
        route: `/cases/${story.slug}`,
        title: `${product} | Rodrigo Anselmo`,
        description: summary,
        type: "article",
        image: shareImage(locale, story.slug),
        imageAlt: `${product}: ${headline}`,
        assets: CASE_ASSETS,
        graph: [
          {
            "@type": "Article",
            headline,
            about: product,
            description: summary,
            url,
            image: story.cover
              ? `${SITE_ORIGIN}/cases/${story.slug}/${story.cover}`
              : `${SITE_ORIGIN}/${shareImage(locale)}`,
            inLanguage: htmlLang(locale),
            author: { "@id": PERSON_ID },
          },
          person(locale),
        ],
      }),
    );
    count++;
  }
}

// Every page in every language, each one pointing to its translations.
const routes = ["", ...stories.map((story) => `/cases/${story.slug}`)];
const alternates = (route) =>
  [...LOCALES.map((l) => [htmlLang(l), l]), ["x-default", DEFAULT_LOCALE]]
    .map(
      ([lang, l]) =>
        `    <xhtml:link rel="alternate" hreflang="${lang}" href="${SITE_ORIGIN}/${l}${route}"/>`,
    )
    .join("\n");
await write(
  "sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${routes
  .flatMap((route) =>
    LOCALES.map(
      (l) =>
        `  <url>\n    <loc>${SITE_ORIGIN}/${l}${route}</loc>\n${alternates(route)}\n  </url>`,
    ),
  )
  .join("\n")}
</urlset>
`,
);
await write(
  "robots.txt",
  `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`,
);
console.log(`${count} static pages written to dist/`);
