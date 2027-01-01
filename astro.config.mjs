import { readFileSync } from 'node:fs';
import { URL } from 'node:url';

import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import astroExpressiveCode from 'astro-expressive-code';
import { pluginCollapsibleSections } from '@expressive-code/plugin-collapsible-sections';
import { pluginLineNumbers } from '@expressive-code/plugin-line-numbers';
import icon from "astro-icon";
import react from "@astrojs/react";
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import mermaid from './src/plugins/mermaid.mjs';
import rehypeLazyLoadImage from './src/plugins/lazyLoadImage.mjs';
import journalFonts from './src/plugins/journalFonts.mjs';

// The sitemap integration sees URLs, not collection data. Use the rendered robots
// directive so the sitemap and the article can never disagree about hidden posts.
let outputDir;
const articleSitemap = sitemap({
  filter(page) {
    const { pathname } = new URL(page);
    if (!pathname.startsWith('/blog/')) return true;
    const file = new URL(`.${pathname.replace(/\/?$/, '/')}index.html`, outputDir);
    const head = readFileSync(file, 'utf8').split('</head>', 1)[0];
    return !/<meta\b(?=[^>]*\bname=["']robots["'])[^>]*\bnoindex\b/i.test(head);
  },
});

// https://astro.build/config
export default defineConfig({
  site: 'https://seija2023.github.io',
  markdown: {
    remarkPlugins: [remarkMath],
    rehypePlugins: [rehypeKatex, rehypeLazyLoadImage],
    syntaxHighlight: false
  },
  integrations: [mermaid(), astroExpressiveCode({
    // You can use any of the themes bundled with Shiki by name,
    // specify a path to JSON theme file, or pass an instance
    // of the `ExpressiveCodeTheme` class here:
    themes: ['github-light', 'github-dark'],
    useDarkModeMediaQuery: false,
    themeCssSelector: (theme) => `[data-theme='${theme.type}']`,
    shiki: {
      // You can pass additional plugin options here,
      // e.g. to load custom language grammars:
      langs: [
        // import('./some-exported-grammar.mjs'),
        // JSON.parse(fs.readFileSync('./some-json-grammar.json', 'utf-8'))
      ]
    },
    plugins: [pluginCollapsibleSections(), pluginLineNumbers()]
  }), mdx(), {
    name: 'blog:output-dir',
    hooks: { 'astro:build:generated': ({ dir }) => { outputDir = dir; } },
  }, articleSitemap, icon(), react(), journalFonts()]
});
