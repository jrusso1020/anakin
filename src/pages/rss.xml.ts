import rss from "@astrojs/rss"
import { posts } from "@/lib/posts"
import { siteUrl } from "@/lib/site"
import { pageUrl } from "@/lib/urls"
export function GET() {
  return rss({
    title: "Boredhacking's RSS Feed",
    site: siteUrl,
    description:
      "Blog discussing software engineering, web development, technology, and life ",
    items: posts.map((post) => ({
      title: post.frontmatter.title,
      description: post.excerpt,
      pubDate: post.published,
      link: pageUrl(siteUrl, post.fields.slug),
      content: post.html,
    })),
  })
}
