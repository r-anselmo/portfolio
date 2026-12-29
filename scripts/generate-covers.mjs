/**
 * Writes public/cases/<slug>/capa/: a small version of each screen used in the
 * home covers, served to phones instead of the full-size image. Run it after
 * changing src/data/cases/covers.ts or one of its images: `npm run covers`.
 */
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { createServer } from "vite";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const server = await createServer({
  root,
  configFile: false,
  appType: "custom",
  logLevel: "error",
  optimizeDeps: { noDiscovery: true },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
let COVERS, smallCover;
try {
  ({ COVERS, smallCover } = await server.ssrLoadModule(
    "/src/data/cases/covers.ts",
  ));
} finally {
  await server.close();
}

// About three times the width each device has on a phone screen.
const WIDTH = { laptop: 800, phone: 360 };

let count = 0;
for (const [slug, { device, screens }] of Object.entries(COVERS)) {
  const dir = path.join(root, "public/cases", slug);
  await rm(path.join(dir, "capa"), { recursive: true, force: true });
  await mkdir(path.join(dir, "capa"));
  for (const file of screens) {
    await sharp(path.join(dir, file))
      .resize({ width: WIDTH[device], withoutEnlargement: true })
      .webp({ quality: 82, effort: 6 })
      .toFile(path.join(dir, smallCover(file)));
    count++;
  }
}
console.log(`${count} covers`);
