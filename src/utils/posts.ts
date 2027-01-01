import type { CollectionEntry } from "astro:content";

type Post = CollectionEntry<"blog">;

// Filter before pagination and taxonomy generation. Only detail routes may include hidden posts.
export const isPublicPost = (post: Post) => post.data.status === "public";
export const hasPostPage = (post: Post) => isPublicPost(post) || post.data.status === "hidden";

const siteRecords = new Set(["welcome", "technology-notes", "life-notes"]);

export const isTestPost = (post: Post) => post.id === "测试页面";
export const isSiteRecord = (post: Post) => isPublicPost(post) && siteRecords.has(post.id);
export const isIndexablePost = (post: Post) => isPublicPost(post) && !isTestPost(post);
export const isRegularPost = (post: Post) => isIndexablePost(post) && !siteRecords.has(post.id);
export const byNewest = (a: Post, b: Post) =>
  b.data.pubDate.getTime() - a.data.pubDate.getTime() || a.id.localeCompare(b.id, "en");
