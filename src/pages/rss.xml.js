import rss from "@astrojs/rss";
import { getCollection } from "astro:content";

import { isTestPost, byNewest } from "../utils/posts";
import { SITE } from "../utils/config";
import { urlFor } from "../utils/urlFor";

export async function GET(context) {
  const posts = await getCollection("blog");
  const sortedPosts = posts.filter(post => !isTestPost(post)).sort(byNewest);
  return rss({
    title: SITE.title,
    description: SITE.description,
    site: context.site,
    items: sortedPosts.map((post) => ({
      ...post.data,
      link: urlFor(`blog/${post.id}/`),
    })),
  });
}
