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

test("home keeps the full archive accessible and project demos opt-in", () => {
  const $ = load(read("index.html"))
  const feed = load(read("rss.xml"), { xml: true })
  const links = feed("item guid")
    .toArray()
    .map((el) => new URL(feed(el).text()).pathname)
  expect($("#writing .recent h3 a")).toHaveLength(4)
  expect($("#writing details[open]")).toHaveLength(0)
  expect(
    $("#writing .recent h3 a, #writing .archive li a")
      .toArray()
      .map((el) => $(el).attr("href"))
  ).toEqual(links)
  expect($("nav a[href='/projects/']")).toHaveLength(1)
  expect($("main dialog video track[kind=captions]")).toHaveLength(2)
  expect($("main dialog [preload=none]")).toHaveLength(3)
  expect($("main audio[src]")).toHaveLength(0)
  for (const id of ["hyperframes", "earbrief"]) {
    expect($("[data-demo=" + id + "]").attr("href")).toBe("/projects/#" + id)
    expect($("dialog#" + id)).toHaveLength(1)
  }
})

test("the reading path keeps its navigation and all linked topic entries", () => {
  const topicPages = new Map<string, Set<string>>()
  for (const slug of [...content, "about", "projects", "tags", "404", ""]) {
    const $ = load(read(join(slug, "index.html")))
    expect(
      $('header nav[aria-label="Main"] a')
        .map((_, a) => $(a).text().trim())
        .get()
    ).toEqual(["Writing", "Projects", "About"])
    expect($("main#content h1")).toHaveLength(1)
    expect($('footer a[href="https://x.com/Rames_Jusso"]')).toHaveLength(1)
    for (const tag of $("article .topics a").toArray()) {
      const url = $(tag).attr("href")!
      if (!topicPages.has(url)) {
        const page = load(read(url + "index.html"))
        topicPages.set(
          url,
          new Set(
            page(".rows a")
              .map((_, a) => page(a).attr("href")!)
              .get()
          )
        )
      }
      expect(topicPages.get(url)?.has("/" + slug + "/")).toBe(true)
    }
  }
  expect(topicPages.size).toBeGreaterThan(0)
  const home = load(read("index.html"))
  expect(home("a[data-demo=sample]").attr("href")).toBe("/projects/#earbrief")
  expect(home("dialog#sample audio[data-src]")).toHaveLength(1)
  expect(home('.work a[href="/projects/"]')).toHaveLength(1)
})

test("the introduction has labeled profiles and recent writing has a gist", () => {
  const $ = load(read("index.html"))
  expect(
    $(".intro .profiles a")
      .map((_, a) => $(a).text().trim())
      .get()
  ).toEqual(["GitHub", "LinkedIn", "@Rames_Jusso"])
  expect(
    $(".intro .profiles a")
      .map((_, a) => $(a).attr("href"))
      .get()
  ).toEqual(
    $(".colophon a[aria-label]")
      .map((_, a) => $(a).attr("href"))
      .get()
  )
  expect($(".recent li p").length).toBe(4)
  const matrix = $(
    ".recent a[href='/decision-matrix-vs-pros-cons-engineering-decisions/']"
  )
  if (matrix.length)
    expect($(".recent a.try").attr("href")).toContain("#decision-lab")
  expect($(".bay [data-layer]")).toHaveLength(4)
  expect($(".bay .transport[hidden]")).toHaveLength(1)
})

test("the public index links to real and unique passages and projects", () => {
  const index = JSON.parse(
    read("search.json")
  ) as import("../src/pages/search.json").SearchEntry[]
  expect(
    index.filter(
      (e) => content.includes(e.url.split("/")[1]) && !e.url.includes("#")
    ).length
  ).toBe(content.length)
  for (const { url, sections } of index) {
    const [page, fragment] = url.split("#")
    const $ = load(read(page + "index.html"))
    const targets = new Set<string>()
    $("[id]").each((_, el) => {
      const id = $(el).attr("id")!
      expect(targets.has(id)).toBe(false)
      targets.add(id)
    })
    if (fragment) expect(targets.has(fragment)).toBe(true)
    for (const [id] of sections) if (id) expect(targets.has(id)).toBe(true)
  }
  const lab = load(
    read("decision-matrix-vs-pros-cons-engineering-decisions/index.html")
  )
  expect(lab("#decision-lab details[open] table tbody tr")).toHaveLength(3)
  expect(
    lab(".score")
      .map((_, el) => lab(el).attr("data-scores"))
      .get()
  ).toEqual(["3,1,2,3", "1,3,1,1", "3,3,3,2"])
  expect(
    load(read("coding-with-ai-agents-2026/index.html"))(".banner img")
  ).toHaveLength(1)
})

test("the public site uses one navigation, search, theme and footer", () => {
  const home = load(read("index.html"))
  const profiles = home(".intro .profiles a")
    .map((_, a) => home(a).attr("href"))
    .get()
  const sitemap = load(read("sitemap.xml"), { xml: true })
  const paths = sitemap("urlset > url > loc")
    .map((_, loc) => new URL(sitemap(loc).text()).pathname)
    .get()
  for (const path of [...paths, "/404/"]) {
    const $ = load(read(decodeURIComponent(path) + "index.html"))
    expect($(".brand").text().trim()).toBe("Bored Hacking")
    expect($(".mast [data-find]")).toHaveLength(1)
    expect($("dialog#finder")).toHaveLength(1)
    expect($(".mast [data-theme-toggle]")).toHaveLength(1)
    expect(
      $(".colophon .profiles a")
        .map((_, a) => $(a).attr("href"))
        .get()
    ).toEqual(profiles)
    expect($("main h1")).toHaveLength(1)
    if (path === "/about/")
      expect(
        $("main .profiles a")
          .map((_, a) => $(a).attr("href"))
          .get()
      ).toEqual(profiles)
  }
})

test("HyperFrames is a framework across cards, project details, About and search", () => {
  for (const file of [
    "index.html",
    "projects/index.html",
    "about/index.html",
    "search.json",
  ]) {
    const text = file.endsWith(".html")
      ? load(read(file))("main").text()
      : read(file)
    expect(text).toContain("code-to-video framework")
    expect(text).toContain("editor")
    expect(text).toContain("renderer")
  }
})

test("only the two project films and audio sample are marked for measurement on each surface", () => {
  for (const path of ["index.html", "projects/index.html"]) {
    const $ = load(read(path))
    expect(
      $("video[data-project-media]")
        .map((_, el) => $(el).attr("data-project-media"))
        .get()
    ).toEqual(["hyperframes", "earbrief"])
    expect($('audio[data-project-media="sample"]')).toHaveLength(1)
  }
})
