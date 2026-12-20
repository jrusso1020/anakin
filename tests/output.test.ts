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
