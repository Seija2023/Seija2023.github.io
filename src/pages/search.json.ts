import { getCollection } from "astro:content";

import { byNewest, isIndexablePost } from "../utils/posts";

export async function GET() {
  const sortedPosts = (await getCollection("blog", isIndexablePost)).sort(byNewest);
  const searchList = sortedPosts.map((post) => ({
    id: post.id,
    data: {
      title: post.data.title,
      description: post.data.description,
      categories: post.data.categories,
      tags: post.data.tags,
      keywords: post.data.keywords,
      pubDate: post.data.pubDate,
    },
  }));

  return new Response(JSON.stringify(searchList), {
    headers: {
      "Content-Type": "application/json; charset=utf-8",
    },
  });
}
