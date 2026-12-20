import { encode } from "html-entities"
import { posts, tags } from "@/lib/posts"
import { tagPath } from "@/lib/tags"
import { siteUrl } from "@/lib/site"

export function GET() {
  const paths = new Set([
    "/",
    "/about/",
    "/projects/",
    "/tags/",
    ...posts.map((post) => post.fields.slug),
    ...tags.map(({ name }) => tagPath(name)),
  ])
  const urls = [...paths].map(
    (path) =>
      "<url><loc>" + encode(new URL(path, siteUrl).href) + "</loc></url>"
  )
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.join("\n") +
      "\n</urlset>\n",
    { headers: { "Content-Type": "application/xml; charset=utf-8" } }
  )
}
