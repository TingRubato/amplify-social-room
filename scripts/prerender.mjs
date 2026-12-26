/**
 * [INPUT]: depends on dist/ from vite build; depends on render from dist-ssr/entry-server.js; depends on ROUTES, headTags and sitemap from ./seo.mjs
 * [OUTPUT]: provides dist/index.html, dist/speakings/index.html, dist/sitemap.xml and the empty app shell dist/404.html
 * [POS]: the last step of npm run build. It fails the build when a page lacks its text or its stylesheet.
 * [PROTOCOL]: Update this header on change, then check AGENTS.md
 */
import assert from "node:assert/strict";
import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { render } from "../dist-ssr/entry-server.js";
import { ROUTES, headTags, sitemap } from "./seo.mjs";

const ROOT = '<div id="root"></div>';
const shell = await readFile("dist/index.html", "utf8");
assert(shell.includes(ROOT), "dist/index.html has no empty #root");
const [TITLE] = shell.match(/<title>.*<\/title>/) ?? assert.fail("dist/index.html has no title");
await writeFile("dist/404.html", shell);
await writeFile("dist/sitemap.xml", sitemap());

const assets = await readdir("dist/assets");

for (const route of ROUTES) {
  const { path, file, text, chunk } = route;
  const body = await render(path);
  const plain = body.replace(/<[^>]*>/g, "").replace(/\s+/g, " ");
  assert(plain.includes(text), `${path}: "${text}" is missing from the HTML`);

  for (const [, name] of body.matchAll(/(?:src|href)="\/assets\/([^"]+)"/g)) {
    assert(assets.includes(decodeURIComponent(name)), `${path}: asset ${name} is not in dist`);
  }

  let css = "";
  if (chunk) {
    const found = assets.filter((a) => a.startsWith(`${chunk}-`) && a.endsWith(".css"));
    assert.equal(found.length, 1, `${path}: expected one ${chunk} stylesheet`);
    css = `  <link rel="stylesheet" crossorigin href="/assets/${found[0]}">\n  `;
  }

  // Function replacers keep "$" in the page text literal.
  const html = shell
    .replace(TITLE, () => headTags(route))
    .replace("</head>", () => `${css}</head>`)
    .replace(ROOT, () => `<div id="root" data-route="${path}">${body}</div>`);
  await mkdir(`dist/${file}`.replace(/\/[^/]*$/, ""), { recursive: true });
  await writeFile(`dist/${file}`, html);
  console.log(`prerendered ${path} -> dist/${file} (${html.length} bytes, ${plain.length} text characters)`);
}
