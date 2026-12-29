/**
 * Writes src/data/cases/previews.ts: a tiny version of each case image, shown
 * blurred in its place while the real one downloads. Run it after adding or
 * changing images in public/cases: `npm run previews`.
 */
import { readdir, writeFile } from "node:fs/promises";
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
  resolve: { alias: { "@": path.join(root, "src") } },
  server: { middlewareMode: true, hmr: false, ws: false, watch: null },
});
let stories;
try {
  ({ stories } = await server.ssrLoadModule(
    "/src/data/cases/stories/index.ts",
  ));
} finally {
  await server.close();
}

const lines = [];
for (const { slug, screens } of stories) {
  const dir = path.join(root, "public/cases", slug);
  const present = new Set(await readdir(dir));
  const files = new Set(
    Object.values(screens).flatMap((s) =>
      s.mobile ? [s.file, s.mobile.file] : [s.file],
    ),
  );
  for (const file of files) {
    if (!present.has(file)) throw new Error(`${slug}/${file} does not exist`);
    const tiny = await sharp(path.join(dir, file))
      .flatten({ background: "#fff" })
      .resize(10, 10, { fit: "inside" })
      .webp({ quality: 30, effort: 6 })
      .toBuffer();
    lines.push(`  "${slug}/${file}":\n    "${tiny.toString("base64")}",`);
  }
}
await writeFile(
  path.join(root, "src/data/cases/previews.ts"),
  `/** Gerado por scripts/generate-previews.mjs. WebP em base64. */
export const PREVIEWS: Record<string, string> = {
${lines.join("\n")}
};
`,
);
console.log(`${lines.length} previews`);
