/**
 * Draws the favicon and the images shown when a link is shared (WhatsApp,
 * LinkedIn, Slack): one per home and per case, in each language, with the same
 * texts, covers and colors as the site. The files go to public/ and are
 * committed, because the deploy has no browser to draw them.
 *
 * Run it again when a case title, cover or color changes:
 *   CHROME=/path/to/chrome node scripts/generate-share-images.mjs
 * Needs macOS (sips) and any Chrome or Chromium.
 */
import { execFile } from "node:child_process";
import {
  mkdir,
  mkdtemp,
  readFile,
  rm,
  stat,
  writeFile,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { promisify } from "node:util";
import { createServer } from "vite";

const run = promisify(execFile);
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const pub = path.join(root, "public");
const chrome =
  process.env.CHROME ??
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

const server = await createServer({
  root,
  configFile: false,
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
  resolve: { alias: { "@": path.join(root, "src") } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
let LOCALES, shareImage, stories, homeCopy, CASE_COLORS;
try {
  ({ LOCALES, shareImage } = await server.ssrLoadModule("/src/i18n/config.ts"));
  ({ stories } = await server.ssrLoadModule(
    "/src/data/cases/stories/index.ts",
  ));
  ({ homeCopy } = await server.ssrLoadModule("/src/i18n/home.ts"));
  ({ CASE_COLORS } = await server.ssrLoadModule("/src/data/cases/colors.ts"));
} finally {
  await server.close();
}

const tmp = await mkdtemp(path.join(tmpdir(), "share-images-"));
const fileUrl = (file) => pathToFileURL(path.join(pub, file)).href;
const escape = (text) =>
  text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const page = (css, body) => `<!doctype html><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&display=block" rel="stylesheet">
<style>
*{box-sizing:border-box;margin:0}
body{width:100vw;height:100vh;overflow:hidden;position:relative;font-family:Archivo;color:#fff;background:#0a0a0b}
${css}
</style>${body}`;

async function shoot(html, width, height) {
  // A folder per image, browser profile included, so they can run together.
  const dir = await mkdtemp(path.join(tmp, "shot-"));
  const source = path.join(dir, "page.html");
  const png = path.join(dir, "page.png");
  await writeFile(source, html);
  await run(chrome, [
    "--headless",
    `--user-data-dir=${path.join(dir, "profile")}`,
    "--hide-scrollbars",
    "--allow-file-access-from-files",
    "--force-device-scale-factor=1",
    "--default-background-color=00000000",
    "--virtual-time-budget=8000",
    `--window-size=${width},${height}`,
    `--screenshot=${png}`,
    pathToFileURL(source).href,
  ]);
  return png;
}

async function share(file, html) {
  const png = await shoot(html, 1200, 630);
  const target = path.join(pub, file);
  await mkdir(path.dirname(target), { recursive: true });
  await run("sips", [
    ...["-s", "format", "jpeg", "-s", "formatOptions", "82"],
    ...[png, "--out", target],
  ]);
  // WhatsApp may drop the image of a preview when it is heavier than this.
  const { size } = await stat(target);
  if (size > 300_000) throw new Error(`${file} is ${size} bytes, over 300 kB`);
}

const home = (locale) => {
  const [first, second, third] = homeCopy[locale].role.split(" · ");
  return page(
    `.photo{position:absolute;right:-130px;top:0;height:630px;-webkit-mask:linear-gradient(90deg,transparent 8%,#000 42%)}
    .text{position:absolute;left:60px;top:50%;transform:translateY(-50%)}
    h1{font-size:108px;line-height:.98;font-weight:800;font-stretch:122%;letter-spacing:-.025em}
    .role{margin-top:30px;color:#ffd21f;font-size:28px;line-height:1.25;font-weight:600;font-stretch:115%}
    .lead{margin-top:24px;width:470px;font-size:22px;line-height:1.4}`,
    `<img class="photo" src="${fileUrl("rodrigo-luz.jpg")}">
    <div class="text"><h1>Rodrigo<br>Anselmo</h1>
    <p class="role">${first} · ${second}<br>${third}</p>
    <p class="lead">${escape(homeCopy[locale].lead)}</p></div>`,
  );
};

const caseCard = (story, locale) => {
  const { product, title } = story.content[locale];
  const color = CASE_COLORS[story.slug];
  // Same rule as the site: dark text, except over the blue of Dose Scale.
  const ink = color === "#4634FF" ? "#fff" : "#0a0a0b";
  return page(
    `body{background:${color};color:${ink}}
    .text{position:absolute;left:60px;top:56px;bottom:56px;width:570px;display:flex;flex-direction:column}
    .product{font-size:30px;font-weight:700;font-stretch:115%}
    h1{margin:auto 0;font-size:${title.length > 60 ? 46 : 54}px;line-height:1.06;font-weight:800;font-stretch:115%;letter-spacing:-.025em;text-wrap:balance}
    .by{font-size:24px;font-weight:600;font-stretch:110%}
    /* Whole screens, never cropped. */
    .area{position:absolute;left:660px;right:50px;top:50px;bottom:50px;display:grid;place-items:center}
    .shot{max-width:490px;max-height:530px;box-shadow:0 20px 50px #0004;border-radius:14px}`,
    `<div class="text"><p class="product">${escape(product)}</p>
    <h1>${escape(title)}</h1><p class="by">Rodrigo Anselmo</p></div>
    <div class="area"><img class="shot" src="${fileUrl(`cases/${story.slug}/${story.cover}`)}"></div>`,
  );
};

// The photo cut out over the yellow of the home, already framed as a square.
const iconSource = pathToFileURL(path.join(root, "scripts/assets/favicon.png"));
const icon = (radius) =>
  page(
    `body{background:transparent}
    img{display:block;width:100%;height:100%;border-radius:${radius}%}`,
    `<img src="${iconSource.href}">`,
  );

/** An .ico is a list of sizes and offsets followed by the PNGs themselves. */
function ico(images) {
  const header = Buffer.alloc(6 + 16 * images.length);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);
  let offset = header.length;
  images.forEach(({ size, png }, i) => {
    const at = 6 + 16 * i;
    header.writeUInt8(size, at);
    header.writeUInt8(size, at + 1);
    header.writeUInt16LE(1, at + 4);
    header.writeUInt16LE(32, at + 6);
    header.writeUInt32LE(png.length, at + 8);
    header.writeUInt32LE(offset, at + 12);
    offset += png.length;
  });
  return Buffer.concat([header, ...images.map(({ png }) => png)]);
}

try {
  // Drawn large and scaled down: Chrome does not open windows this small.
  const big = path.join(tmp, "icon.png");
  await run("cp", [await shoot(icon(22), 768, 768), big]);
  const scaled = async (size) => {
    const out = path.join(tmp, `icon-${size}.png`);
    await run("sips", ["-z", `${size}`, `${size}`, big, "--out", out]);
    return readFile(out);
  };
  const images = [];
  for (const size of [16, 32, 48])
    images.push({ size, png: await scaled(size) });
  await writeFile(path.join(pub, "favicon.ico"), ico(images));
  await writeFile(path.join(pub, "icon-192.png"), await scaled(192));
  // iOS rounds the corners by itself and paints transparency black.
  await run("cp", [await shoot(icon(0), 768, 768), big]);
  await writeFile(path.join(pub, "apple-touch-icon.png"), await scaled(180));

  const queue = LOCALES.flatMap((locale) => [
    [shareImage(locale), home(locale)],
    ...stories.map((story) => [
      shareImage(locale, story.slug),
      caseCard(story, locale),
    ]),
  ]);
  const worker = async () => {
    for (let job; (job = queue.shift()); ) await share(...job);
  };
  await Promise.all(Array.from({ length: 4 }, worker));
} finally {
  await rm(tmp, { recursive: true, force: true });
}
