import assert from "node:assert/strict";
import { copyFileSync, globSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import test from "node:test";

import { assertCoverage, auditFonts, buildFonts } from "../src/plugins/journalFonts.mjs";

const root = resolve(import.meta.dirname, "..");
const font = "fonts/journal-sc.woff2";
const page = text => `<!doctype html><head><link rel="preload" as="font" href="/${font}">
<link rel="stylesheet" href="/_astro/blog.css"><style>article[data-test]{font:400 1rem var(--serif)}</style></head>
<body><header><nav><a>项目</a></nav></header><dialog id="search"><input placeholder="关键词"></dialog>
<article data-test>${text}</article><p>𱍐</p><script>/* 𱍐 */</script></body>`;

function fixture(t) {
  const dir = mkdtempSync(join(tmpdir(), "journal-check-"));
  t.after(() => rmSync(dir, { recursive: true, force: true }));
  mkdirSync(join(dir, "fonts"));
  mkdirSync(join(dir, "_astro"));
  copyFileSync(join(root, "public", font), join(dir, font));
  writeFileSync(join(dir, "_astro/blog.css"), `@font-face{font-family:"Journal SC";src:url(/${font})}
    header nav a,dialog,.icon::before { font-family: var(--serif) }`);
  writeFileSync(join(dir, "search.json"), "[]");
  writeFileSync(join(dir, "index.html"), page("偶像大师入坑指南与全企划图鉴"));
  return dir;
}

test("project, search and comment labels are in the base font; skip body and code", async t => {
  const dir = fixture(t);
  writeFileSync(join(dir, "project.html"), page("系列爱好者的非官方中文图鉴网站通过关系图谱多语言检索帮助访客探索整个系列<code>𱍐</code><div id='comments'></div>"));
  assertCoverage(auditFonts(dir, root));
  await buildFonts(dir, root);
  assert.equal(globSync("fonts/*.woff2", { cwd: dir }).length, 1);
});

test("supplement new titles, kana and non-BMP characters only where needed", async t => {
  const dir = fixture(t);
  const privatePage = join(dir, "hidden.html");
  writeFileSync(privatePage, page("鎏&#x20BB7;").replace("<head>", '<head><meta name="robots" content="noindex">'));
  writeFileSync(join(dir, "search.json"), JSON.stringify([{ data: { title: "磁場かなカ\u3099￥" } }]));
  const before = auditFonts(dir, root);
  assert.ok(before.gaps.get("index.html").includes("磁".codePointAt(0)));
  assert.ok(before.gaps.get("index.html").includes(0x3099));
  assert.ok(before.gaps.get("index.html").includes(0xffe5));
  assert.ok(before.gaps.get("hidden.html").includes(0x20bb7));
  assert.throws(() => assertCoverage(before), /hidden.html: .*U\+20BB7/);
  await buildFonts(dir, root);
  assertCoverage(auditFonts(dir, root));
  const home = readFileSync(join(dir, "index.html"), "utf8");
  assert.match(home, /U\+78C1/);
  assert.doesNotMatch(home, /U\+20BB7|U\+938F/);
  assert.match(readFileSync(privatePage, "utf8"), /U\+20BB7/);
  await buildFonts(dir, root);
  assert.equal(readFileSync(join(dir, "index.html"), "utf8"), home);
  rmSync(join(dir, globSync("fonts/journal-*.woff2", { cwd: dir }).find(name => name !== font)));
  assert.throws(() => auditFonts(dir, root), /ENOENT/);
});

test("a character outside the source font fails with the page and code point", async t => {
  const dir = fixture(t);
  writeFileSync(join(dir, "index.html"), page("𱍐"));
  await assert.rejects(buildFonts(dir, root), /index.html: U\+31350/);
});

test("mismatched preload and missing font file both fail", t => {
  const dir = fixture(t);
  writeFileSync(join(dir, "index.html"), page("").replace("woff2", "woff2?v=stale"));
  assert.throws(() => auditFonts(dir, root), /preload/);
  writeFileSync(join(dir, "index.html"), page(""));
  rmSync(join(dir, font));
  assert.throws(() => auditFonts(dir, root), /ENOENT/);
});
