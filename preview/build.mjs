// Run after `npm run build`: node preview/build.mjs. Writes preview/dist/, which is not committed.
import { build } from "esbuild";
import { cpSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";

const css = readdirSync("out/_next/static/css")
  .map((f) => readFileSync(`out/_next/static/css/${f}`, "utf8"))
  .join("\n")
  .replace(/url\(\/hero\//g, "url(hero/")
  .replace(/url\(\/_next\/static\/media\/([^)]+)\)/g, (_, f) =>
    f.endsWith(".woff2") ? `url(data:font/woff2;base64,${readFileSync(`out/_next/static/media/${f}`).toString("base64")})` : "url(data:,)",
  );
const js = await build({
  entryPoints: ["preview/main.tsx"],
  bundle: true,
  write: false,
  minify: true,
  jsx: "automatic",
  define: { "process.env.NEXT_PUBLIC_PREVIEW": '"1"', "process.env.NODE_ENV": '"production"' },
});
mkdirSync("preview/dist", { recursive: true });
cpSync("public/hero", "preview/dist/hero", { recursive: true });
for (const f of readdirSync("public").filter((f) => /^team-.*\.webp$/.test(f))) cpSync(`public/${f}`, `preview/dist/${f}`);
writeFileSync(
  "preview/dist/index.html",
  `<!DOCTYPE html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>AISS sandbox preview</title><meta name="claude:search" content="A private preview of the redesigned AISS sandbox: a dark navy page with a live demo picture, nine illustrated tiles, four typed request slips, and a workshop of blueprints coloured in as far as each project is built."><style>${css}</style></head><body><div id="root"></div><script>${js.outputFiles[0].text.replaceAll("</script", "<\\/script")}</script></body></html>`,
);
