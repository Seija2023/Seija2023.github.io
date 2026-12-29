import type { CollectionEntry } from "astro:content";

type Post = CollectionEntry<"blog">;

// Only controls discovery. All entries are still built at their original URLs.
const siteRecords = new Set(["welcome", "technology-notes", "life-notes"]);

export const isTestPost = (post: Post) => post.id === "测试页面";
export const isRegularPost = (post: Post) => !siteRecords.has(post.id) && !isTestPost(post);
export const byNewest = (a: Post, b: Post) =>
  b.data.pubDate.getTime() - a.data.pubDate.getTime();
