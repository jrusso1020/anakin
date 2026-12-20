import { test, expect } from "bun:test"
import { existsSync, readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import { load } from "cheerio"
import threadIds from "../src/lib/disqus-ids.json"
import { tagPath } from "../src/lib/tags"

const read = (file: string) => readFileSync(join("public", file), "utf8")
const content = readdirSync("content/blog").filter((slug) =>
  existsSync(join("content/blog", slug, "index.md"))
)

test("the footer credits the production framework", () => {
  const $ = load(read("index.html"))
  expect($('footer a[href="https://astro.build/"]').text().trim()).toBe("Astro")
})

test("posts have a stable canonical URL, social preview, RSS entry and comment thread", () => {
  const feed = load(read("rss.xml"), { xml: true })
  const links = feed("item guid")
    .toArray()
    .map((item) => feed(item).text())
  expect(links.length).toBe(content.length)
  const threads = new Set()
  const ids: Record<string, string> = threadIds
  for (const slug of content) {
    const $ = load(read(slug + "/index.html"))
    const url = "https://boredhacking.com/" + slug + "/"
    expect($('link[rel="canonical"]').attr("href")).toBe(url)
    expect(links).toContain(url)
    expect($("article h1").text().length).toBeGreaterThan(0)
    expect($("#disqus_thread").attr("data-identifier")).toBe(
      ids[slug] ?? "/" + slug + "/"
    )
    threads.add($("#disqus_thread").attr("data-identifier"))
    expect(existsSync(join("public/__og-image", slug + ".png"))).toBe(true)
  }
  expect(threads.size).toBe(content.length)
})

test("navigation, media, styles, responsive variants and islands resolve in the static output", () => {
  const missing = new Set<string>()
  for (const file of readdirSync("public", {
    recursive: true,
    encoding: "utf8",
  }).filter((name) => name.endsWith(".html"))) {
    const $ = load(read(file))
    const check = (src?: string) => {
      if (!src?.startsWith("/") || src.startsWith("//")) return
      const path = decodeURIComponent(
        new URL(src, "https://boredhacking.com").pathname
      )
      if (!existsSync(join("public", path))) missing.add(file + " -> " + src)
    }
    $("[src],[href],[poster],astro-island,[srcset]").each((_, el) => {
      for (const attr of [
        "src",
        "href",
        "poster",
        "component-url",
        "renderer-url",
      ])
        check($(el).attr(attr))
      for (const variant of $(el).attr("srcset")?.split(",") ?? [])
        check(variant.trim().split(" ")[0])
    })
  }
  expect([...missing]).toEqual([])
  expect(tagPath("a/b testing")).toBe("/tags/a/b-testing/")
  expect(load(read("projects/index.html"))("video track")).toHaveLength(2)
  expect(read("404.html")).toEqual(read("404/index.html"))
  expect(read("barely-look-at-code-engineering-judgment/index.html")).toContain(
    "url=/coding-with-ai-agents-2026/"
  )
  expect(read("sw.js")).toContain("registration.unregister")
})

test("the sitemap lists every canonical page once and excludes previews and errors", () => {
  const feed = load(read("sitemap.xml"), { xml: true })
  const urls = feed("urlset > url > loc")
    .toArray()
    .map((el) => feed(el).text())
  const pages = []
  for (const file of readdirSync("public", {
    recursive: true,
    encoding: "utf8",
  })) {
    if (!file.endsWith(".html")) continue
    const $ = load(read(file))
    if ($('meta[name="robots"][content="noindex"]').length) continue
    const path = "/" + file.replace(/index\.html$/, "")
    const url = "https://boredhacking.com" + path
    expect($('link[rel="canonical"]').attr("href")).toBe(url)
    pages.push(url)
  }
  expect(urls.sort()).toEqual(pages.sort())
  expect(read("robots.txt")).toContain(
    "Sitemap: https://boredhacking.com/sitemap.xml"
  )
  expect(read("404.html")).toContain('name="robots" content="noindex"')
})

test("readers and crawlers see the same articles, author and projects", () => {
  const schema = (file: string) => {
    const $ = load(read(file))
    const data = JSON.parse($('script[type="application/ld+json"]').text())
    expect(data.url).toBe($('link[rel="canonical"]').attr("href"))
    expect(data.image).toBe($('meta[property="og:image"]').attr("content"))
    return data
  }
  const person = schema("about/index.html").mainEntity
  expect(person["@type"]).toBe("Person")
  expect(person.name).toBe("James Russo")
  expect(schema("index.html").author).toEqual(person)
  for (const slug of content) {
    const file = slug + "/index.html"
    const article = schema(file)
    expect(article["@type"]).toBe("BlogPosting")
    expect(article.author).toEqual(person)
    const post = load(read(file))
    expect(post("article h1")).toHaveLength(1)
    expect(article.headline).toBe(post("article h1").text())
    let previous = 0
    for (const heading of post("article :header").toArray()) {
      const level = Number(heading.tagName.slice(1))
      expect(level).toBeLessThanOrEqual(previous + 1)
      previous = level
    }
    expect(Number.isFinite(Date.parse(article.datePublished))).toBe(true)
  }
  const projects = schema("projects/index.html")
  const $ = load(read("projects/index.html"))
  expect(projects.image).toBe(
    "https://boredhacking.com/__og-image/projects.png"
  )
  expect($('meta[name="twitter:card"]').attr("content")).toBe(
    "summary_large_image"
  )
  const items = projects.mainEntity.itemListElement
  expect(items.length).toBeGreaterThan(1)
  for (const item of items) {
    expect($("main").text()).toContain(item.name)
    expect(item.url).toMatch(/^https:\/\//)
  }
  const png = readFileSync("public/__og-image/projects.png")
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
})

test("shared CSS and preload use local font assets", () => {
  const $ = load(read("index.html"))
  const preload = $('link[rel="preload"][as="font"]').attr("href")
  expect(preload).toMatch(/^\/_astro\/inter-.*\.woff2$/)
  const css = $('link[rel="stylesheet"]')
    .toArray()
    .map((el) => read($(el).attr("href")!))
    .join("")
  expect(css).toContain(preload!)
  expect(css).toContain("jetbrains-mono")
  expect(css).not.toMatch(/fonts\.googleapis|Merriweather|Montserrat/i)
})
