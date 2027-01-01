// Build-time only. Follow the site's actual serif selectors, including Astro's
// scoped attributes, instead of collecting every character in Markdown or JS.
import { createHash } from "node:crypto";
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, URL } from "node:url";

import { load } from "cheerio";
import { create } from "fontkit";
import postcss from "postcss";

const read = path => readFileSync(path, "utf8");
const code = n => "U+" + n.toString(16).toUpperCase().padStart(4, "0");
const eastAsian = /[\p{Script=Han}\p{Script=Hiragana}\p{Script=Katakana}\u3000-\u303f\u309b-\u309c\u30fb-\u30fc\ufe30-\ufe4f\uff01-\uff9f\uffe0-\uffe6]|[\u3099-\u309a]/gu;

function inspectStyles(css) {
  const selectors = new Set();
  const faces = [];
  const sheet = postcss.parse(css);
  sheet.walkDecls(/^font(-family)?$/, decl => {
    if (decl.parent.type === "rule" && decl.value.includes("var(--serif)")) {
      for (const selector of decl.parent.selectors) {
        // Generated decoration is not a DOM text node.
        if (!selector.includes("::")) selectors.add(selector);
      }
    }
  });
  sheet.walkAtRules("font-face", rule => {
    const props = Object.fromEntries(rule.nodes.map(d => [d.prop, d.value]));
    if (props["font-family"]?.replace(/["']/g, "") !== "Journal SC") return;
    const url = props.src?.match(/url\(["']?(\/fonts\/[\w.-]+\.woff2(?:\?[\w=-]+)?)/)?.[1];
    if (!url) throw new Error("Journal SC must reference a local WOFF2 file");
    // Supplemental rules are emitted below as exact single code points.
    const range = props["unicode-range"]?.split(",").map(s => Number("0x" + s.trim().slice(2)));
    faces.push({ url, range: range && new Set(range) });
  });
  return { selectors: [...selectors], faces };
}

function openFont(file) {
  const font = create(readFileSync(file));
  if (font.type !== "WOFF2" || font.postscriptName !== "NotoSerifCJKsc-Regular" ||
      !font.version.startsWith("Version 2.003;")) {
    throw new Error(`Unexpected Journal SC font: ${file}`);
  }
  return font;
}

function pageText($, selectors, searchText) {
  $("script, style, template, svg, pre, code, kbd, .katex").remove();
  if (!selectors.length) throw new Error("Missing blog serif selectors");
  const target = $(selectors.join(","));
  if (!target.length) throw new Error("No rendered blog serif elements found");
  return [
    target.text(),
    $("#search input").attr("placeholder") ?? "",
    searchText,
    // These Chinese labels are rendered by the external Waline client.
    $("#comments").length ? "评论按正序按倒序按热度" : "",
  ].join("");
}

export function auditFonts(dir, root) {
  const sheets = new Map();
  const fonts = new Map();
  const required = new Set();
  const gaps = new Map();
  const files = globSync("**/*.html", { cwd: dir });
  if (!files.includes("index.html")) throw new Error("No build output. Run pnpm run build first.");
  // The overlay inserts status messages and matching titles at runtime.
  const searchText = read(join(root, "src/components/Search.astro")) +
    JSON.parse(read(join(dir, "search.json"))).map(item => item.data.title).join("");

  for (const file of files) {
    const $ = load(read(join(dir, file)));
    const styles = $("style").toArray().map(el => inspectStyles($(el).text()));
    for (const el of $('link[rel="stylesheet"]').toArray()) {
      const href = $(el).attr("href");
      if (!href?.startsWith("/_astro/")) continue;
      const path = new URL(href, "https://seija2023.github.io").pathname;
      if (!path.startsWith("/_astro/")) throw new Error("Unexpected stylesheet path");
      if (!sheets.has(href)) sheets.set(href, inspectStyles(read(join(dir, path))));
      styles.push(sheets.get(href));
    }
    const faces = styles.flatMap(s => s.faces);
    const preload = $('link[rel="preload"][as="font"]').toArray().map(el => $(el).attr("href"));
    if (!faces.some(face => !face.range && preload.includes(face.url))) {
      throw new Error(`${file}: Journal SC preload and @font-face must match`);
    }
    for (const { url } of faces) {
      if (!fonts.has(url)) fonts.set(url, openFont(join(dir, url.split("?")[0])));
    }
    const text = pageText($, styles.flatMap(s => s.selectors), searchText);
    const missing = [];
    for (const char of new Set(text.match(eastAsian))) {
      const n = char.codePointAt(0);
      required.add(n);
      const supported = faces.some(({ url, range }) =>
        (!range || range.has(n)) && fonts.get(url).hasGlyphForCodePoint(n));
      if (!supported) missing.push(n);
    }
    if (missing.length) gaps.set(file, missing.sort((a, b) => a - b));
  }
  return { pages: files.length, required, gaps };
}

export function assertCoverage(report) {
  if (!report.gaps.size) return;
  const lines = [...report.gaps].map(([file, points]) => `${file}: ${points.map(code).join(" ")}`);
  throw new Error("Journal SC missing glyphs (page and Unicode):\n" + lines.join("\n"));
}

async function supplement(dir, gaps) {
  // Only load the pinned source slices if the compact, preloaded font needs help.
  const { default: subset } = await import("subset-font");
  const path = fileURLToPath(import.meta.resolve("@office-rs/fonts-notoserifcjksc/dist/manifest.json"));
  const { slices } = JSON.parse(read(path)).families.notoserifcjksc;
  const source = new Map();
  for (const slice of slices) {
    for (const [start, end] of slice.codepoints) {
      for (let n = start; n <= end; n++) source.set(n, slice.url);
    }
  }
  const rules = new Map();
  for (const [file, missing] of gaps) {
    // Keep glyph lists page-local. Do not insert hidden article titles or
    // unrelated text into the shared CSS or another page's markup.
    const groups = Map.groupBy(missing, n => source.get(n));
    let css = "";
    for (const [slice, points] of groups) {
      if (!slice) continue; // The final pass reports every unsupported character.
      const range = points.map(code).join(",");
      if (!rules.has(range)) {
        const bytes = await subset(readFileSync(join(dirname(path), slice)),
          points.map(n => String.fromCodePoint(n)).join(""),
          { targetFormat: "woff2", noHinting: true, keepFeatures: ["locl"], preserveNameIds: [13, 14] });
        const id = createHash("sha256").update(bytes).digest("hex").slice(0, 16);
        const name = `journal-${id}.woff2`;
        writeFileSync(join(dir, "fonts", name), bytes);
        rules.set(range, `@font-face{font-family:"Journal SC";font-weight:400 500;font-display:swap;src:url("/fonts/${name}") format("woff2");unicode-range:${range}}`);
      }
      css += rules.get(range);
    }
    if (css) {
      const html = join(dir, file);
      writeFileSync(html, read(html).replace("</head>", `<style data-journal-fonts>${css}</style></head>`));
    }
  }
  return rules.size;
}

export async function buildFonts(dir, root) {
  let report = auditFonts(dir, root);
  let added = 0;
  if (report.gaps.size) {
    added = await supplement(dir, report.gaps);
    report = auditFonts(dir, root);
  }
  assertCoverage(report);
  return `${report.pages} pages, ${report.required.size} CJK characters, ${added} supplemental fonts, 0 missing`;
}

export default function journalFonts() {
  let root;
  return {
    name: "blog:journal-fonts",
    hooks: {
      "astro:config:done": ({ config }) => { root = fileURLToPath(config.root); },
      "astro:build:done": async ({ dir, logger }) => {
        logger.info(await buildFonts(fileURLToPath(dir), root));
      },
    },
  };
}
