import { getImage } from "astro:assets"
import type { ImageMetadata } from "astro"
import { parse } from "yaml"
import { z } from "astro/zod"
import { encode, decode } from "html-entities"
import { words } from "lodash-es"
import { unified } from "unified"
import remarkParse from "remark-parse"
import gfm from "remark-gfm"
import { retext } from "retext"
import smartypants from "retext-smartypants"
import prune from "underscore.string/prune"
import rehype from "remark-rehype"
import stringify from "rehype-stringify"
import { visit } from "unist-util-visit"
import type { Root } from "mdast"
import Prism from "prismjs"
import "prismjs/components/prism-bash"
import "prismjs/components/prism-elixir"
import "prismjs/components/prism-python"
import "prismjs/components/prism-ruby"
import "prismjs/components/prism-yaml"

import { legacyImages } from "./images"

const metadata = z.object({
  title: z.string(),
  description: z.string(),
  date: z.coerce.date(),
  tags: z.array(z.string()),
  banner: z.string().optional(),
  bannerAlt: z.string().optional(),
})
const files = import.meta.glob<string>("/content/blog/*/index.md", {
  query: "?raw",
  import: "default",
  eager: true,
})
const sources = import.meta.glob<ImageMetadata>("/content/blog/*/*.png", {
  import: "default",
  eager: true,
})
// Static image generation is only available in an Astro render context.
// RSS keeps the original source. Browser pages get the responsive variants.
export async function articleHtml(post: Post) {
  let html = post.html
  for (const [path, src] of Object.entries(sources)) {
    const original = `src="${encode(src.src)}"`
    if (
      !path.startsWith("/content/blog/" + post.slug + "/") ||
      !html.includes(original)
    )
      continue
    const image = await getImage({
      src,
      width: Math.min(590, src.width),
      widths: [148, 295, 590, 885, 1180],
      format: "webp",
    })
    html = html.replaceAll(
      original,
      () =>
        `src="${encode(image.src)}" srcset="${encode(image.srcSet.attribute)}" sizes="(max-width: 590px) 100vw, 590px"`
    )
  }
  return html
}
const format = new Intl.DateTimeFormat("en-US", {
  month: "long",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
})

// Preserve Prism classes, responsive widths and links from the original blog.
// Only repository Markdown is trusted to include HTML such as the inline video.
const typography = retext().use(smartypants)
function article(slug: string, excerpt: string[]) {
  return () => (tree: Root) => {
    visit(tree, (node) => {
      if (node.type === "text")
        node.value = String(typography.processSync(node.value))
      if (node.type === "text" || node.type === "inlineCode")
        excerpt.push(node.value)
      if (node.type === "image") excerpt.push(node.alt || "")
      if (["paragraph", "heading", "tableCell", "break"].includes(node.type))
        excerpt.push(" ")
      if (node.type === "code" || node.type === "inlineCode") {
        const lang = node.type === "code" ? node.lang?.toLowerCase() : undefined
        const language =
          lang &&
          Object.hasOwn(Prism.languages, lang) &&
          /^[a-z0-9-]+$/.test(lang)
            ? lang
            : "text"
        const code = Prism.highlight(
          node.value,
          Prism.languages[language],
          language
        )
        const markup = `<code class="language-${language}">${code}</code>`
        const value =
          node.type === "code"
            ? `<pre class="language-${language}">${markup}</pre>`
            : markup
        Object.assign(node, { type: "html", value })
      } else if (node.type === "image" && node.url.startsWith("./")) {
        const path = slug + "/" + node.url.slice(2)
        const src = sources["/content/blog/" + path]
        if (!src) throw new Error("Missing article image " + path)
        // Match the space reserved by the old 148px preview, including rounding.
        const previewHeight = Math.round((src.height * 148) / src.width)
        const image = `<img src="${encode(src.src)}" width="${src.width}" height="${src.height}" alt="${encode(node.alt || "")}" loading="lazy" style="width:100%;margin:0;aspect-ratio:148/${previewHeight}">`
        const original = legacyImages[path]
        const content = original
          ? `<a href="${original}" target="_blank" rel="noopener" style="display:block">${image}</a>`
          : image
        Object.assign(node, {
          type: "html",
          value: `<span style="display:block;margin:auto;max-width:590px">${content}</span>`,
        })
      }
    })
  }
}

function parsePost(path: string, source: string) {
  const slug = path.split("/").at(-2)!
  const parts = /^---\r?\n([\s\S]*?)\r?\n---\r?\n/.exec(source)
  if (
    !parts ||
    !/^[a-z0-9-]+$/.test(slug) ||
    ["home", "404", "tags", "projects", "about"].includes(slug)
  )
    throw new Error("Invalid post " + path)
  const data = metadata.parse(parse(parts[1]))
  const excerpt: string[] = []
  const html = String(
    unified()
      .use(remarkParse)
      .use(gfm)
      .use(article(slug, excerpt))
      .use(rehype, { allowDangerousHtml: true })
      .use(stringify, { allowDangerousHtml: true })
      .processSync(source.slice(parts[0].length))
  )
  const encodedText = html.replace(/<[^>]+>/g, "").trim()
  // The original 265 wpm estimate counted escaped HTML entities too.
  const text = decode(encodedText)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
  const bannerPath = data.banner
    ? slug + "/" + data.banner.replace(/^\.\//, "")
    : ""
  const banner = data.banner
    ? (legacyImages[bannerPath] ?? sources["/content/blog/" + bannerPath]?.src)
    : undefined
  if (data.banner && !banner) throw new Error("Missing banner " + bannerPath)
  return {
    slug,
    banner,
    bannerSource: sources["/content/blog/" + bannerPath],
    html,
    published: data.date,
    fields: { slug: "/" + slug + "/" },
    frontmatter: { ...data, date: format.format(data.date) },
    excerpt: prune(excerpt.join("").trim(), 140, "…"),
    timeToRead: String(Math.max(1, Math.round(words(text).length / 265))),
  }
}
export type Post = ReturnType<typeof parsePost>
export const posts = Object.entries(files)
  .map(([path, source]) => parsePost(path, source))
  .sort(
    (a, b) =>
      b.published.getTime() - a.published.getTime() ||
      b.slug.localeCompare(a.slug)
  )
export const tags = [...new Set(posts.flatMap((p) => p.frontmatter.tags))]
  .sort()
  .map((name) => ({
    name,
    items: posts.filter((post) => post.frontmatter.tags.includes(name)),
  }))
