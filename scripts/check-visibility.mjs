// Run with Node 24 after installing dependencies. Each build uses only synthetic posts.
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import console from "node:console";
import {
  cpSync, existsSync, globSync, mkdirSync, mkdtempSync,
  readFileSync, rmSync, writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";

const root = resolve(import.meta.dirname, "..");
// Use the installed dependencies through the parent directory, outside the real content tree.
mkdirSync(join(root, ".astro"), { recursive: true });
const work = mkdtempSync(join(root, ".astro", "visibility-"));
const posts = join(work, "src/content/blog");
const dist = join(work, "dist");
const read = file => readFileSync(join(dist, file), "utf8");
const page = id => `blog/${id}/index.html`;
const noindex = /<meta\b(?=[^>]*\bname=["']robots["'])[^>]*\bnoindex\b/i;

function prepare() {
  for (const entry of ["src", "public", "package.json", "astro.config.mjs", "postcss.config.cjs", "tsconfig.json"]) {
    cpSync(join(root, entry), join(work, entry), {
      recursive: true, filter: path => path !== join(root, "src/content/blog"),
    });
  }
  mkdirSync(posts, { recursive: true });
}

function build(entries) {
  for (const [i, [id, status]] of Object.entries(entries).entries()) {
    const fields = [
      "---", `title: title-${id}`, `description: description-${id}`, `pubDate: 2026-01-0${i + 1}`,
      `categories: [生活记录, 技术分享, qa-group, category-${id}]`, `tags: [qa-tag, tag-${id}]`,
    ];
    if (status) fields.push(`status: ${status}`);
    writeFileSync(join(posts, `${id}.md`), [...fields, "---", `body-${id}`, ""].join("\n"));
  }
  execFileSync(process.execPath, [join(root, "node_modules/astro/astro.js"), "build", "--silent"], {
    cwd: work, stdio: "inherit", env: { ...process.env, ASTRO_TELEMETRY_DISABLED: "1" },
  });
  for (const file of ["index.html", "archives/index.html", "life/index.html", "tech/index.html", "rss.xml", "search.json"]) {
    assert.ok(read(file).length, `Empty ${file}`);
  }
}

function checkPublic(id) {
  const html = read(page(id));
  assert.ok(html.includes(`body-${id}`) && html.includes('id="comments"'), `Missing article or comments for ${id}`);
  assert.doesNotMatch(html, noindex);
  for (const file of ["index.html", "archives/index.html", "life/index.html", "tech/index.html",
    "categories/qa-group/index.html", "tags/qa-tag/index.html", "rss.xml", "search.json"]) {
    assert.ok(read(file).includes(`title-${id}`), `Missing ${id} from ${file}`);
  }
  assert.ok(globSync("sitemap-*.xml", { cwd: dist }).some(file => read(file).includes(`/blog/${id}/`)),
    `Missing sitemap entry for ${id}`);
}

function checkUnlisted(id, hidden) {
  if (hidden) {
    const html = read(page(id));
    assert.match(html, noindex);
    assert.ok(html.includes(`body-${id}`) && html.includes('id="comments"'), `Missing hidden page or comments for ${id}`);
  } else {
    assert.ok(!existsSync(join(dist, page(id))), `Draft page generated for ${id}`);
  }
  // Both metadata and routes must stay out of public output, including adjacent-post links.
  for (const file of globSync("**/*.{html,json,xml}", { cwd: dist })) {
    if (hidden && join(dist, file) === join(dist, page(id))) continue;
    assert.ok(!file.includes(id) && !read(file).includes(id), `Leaked ${id} in ${file}`);
  }
}

try {
  prepare();
  const entries = { "qa-legacy": null, "qa-secret": "hidden", "qa-draft": "draft", "qa-public": "public" };
  build(entries);
  checkPublic("qa-legacy");
  checkPublic("qa-public");
  checkUnlisted("qa-secret", true);
  checkUnlisted("qa-draft", false);
  assert.ok(read(page("qa-legacy")).includes("/blog/qa-public/"));
  assert.ok(read(page("qa-public")).includes("/blog/qa-legacy/"));

  build(Object.fromEntries(Object.keys(entries).map(id => [id, "draft"])));
  for (const id of Object.keys(entries)) checkUnlisted(id, false);
  assert.deepEqual(JSON.parse(read("search.json")), []);
  assert.doesNotMatch(read("rss.xml"), /<item\b/);

  build({ ...entries, "qa-secret": "public", "qa-draft": "public" });
  for (const id of Object.keys(entries)) checkPublic(id);
  console.log("Visibility checks passed: mixed states, all drafts, publication at original URLs.");
} finally {
  rmSync(work, { recursive: true, force: true });
}
