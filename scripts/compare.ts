// Usage: bun run compare /path/to/clean/gatsby/public
import { load } from "cheerio"
import { readFileSync, readdirSync, existsSync } from "node:fs"
import { join } from "node:path"
import { gzipSync } from "node:zlib"

const baseline = process.argv[2]
if (!baseline || !existsSync(join(baseline, "page-data/app-data.json"))) {
  throw new Error("Pass the clean Gatsby public directory")
}
const current = "public"
const read = (root: string, file: string) =>
  readFileSync(join(root, file), "utf8")
const mismatches: Record<string, string[]> = {}
function compare(
  file: string,
  key: string,
  oldValue: unknown,
  newValue: unknown
) {
  const a = JSON.stringify(oldValue)
  const b = JSON.stringify(newValue)
  if (a === b) return
  const list = (mismatches[key] ??= [])
  list.push(file)
  if (list.length <= 3) {
    let i = 0
    while (a[i] === b[i]) i++
    console.error(
      file,
      key,
      a.slice(Math.max(i - 24, 0), i + 55),
      "=>",
      b.slice(Math.max(i - 24, 0), i + 55)
    )
  }
}

function snapshot(root: string, file: string) {
  const $ = load(read(root, file))
  // Only the framework attribution changed at launch.
  if (root === baseline)
    $('footer a[href="https://www.gatsbyjs.org"]').attr(
      "href",
      "https://astro.build/"
    )
  const meta = $("meta[name],meta[property],link[rel=canonical]")
    .toArray()
    .map((el) => [
      $(el).attr("name") || $(el).attr("property") || "canonical",
      $(el).attr("content") ?? $(el).attr("href"),
    ])
    .filter(([key]) => key !== "generator")
    .sort()
  $("script,style,noscript,[hidden],#disqus_thread").remove()
  const text = (selector: string) =>
    $(selector).text().replace(/\s+/g, " ").trim()
  return {
    title: text("title"),
    meta,
    links: $("body a")
      .toArray()
      .map((el) => $(el).attr("href")),
    text: text("main"),
    headings: $("h1,h2,h3,h4")
      .toArray()
      .map((el) => $(el).text().trim()),
    images: $("main img:not([aria-hidden=true])")
      .toArray()
      .map((el) => $(el).attr("alt")),
    media: $("video,video source,audio source,track")
      .toArray()
      .map((el) => [$(el).attr("src"), $(el).attr("poster")]),
    code: $("main pre")
      .toArray()
      .map((el) => [$(el).attr("class"), $(el).text()]),
  }
}
const pages = readdirSync(baseline, {
  recursive: true,
  encoding: "utf8",
}).filter(
  (f) =>
    (f === "404.html" || f.endsWith("index.html")) &&
    !f.startsWith("__og-image/")
)
for (const file of pages) {
  if (!existsSync(join(current, file))) {
    compare(file, "missing", true, false)
    continue
  }
  const old = snapshot(baseline, file),
    next = snapshot(current, file)
  for (const key of Object.keys(old) as (keyof typeof old)[])
    compare(file, key, old[key], next[key])
}
for (const file of readdirSync(join(baseline, "__og-image")).filter((f) =>
  f.endsWith(".png")
)) {
  const path = join("__og-image", file)
  compare(
    file,
    "preview",
    true,
    existsSync(join(current, path)) &&
      readFileSync(join(baseline, path)).equals(
        readFileSync(join(current, path))
      )
  )
}
function feed(root: string) {
  const $ = load(read(root, "rss.xml"), { xml: true })
  return $("item")
    .toArray()
    .map((item) =>
      ["title", "link", "guid", "pubDate", "description"].map((key) =>
        $(item).find(key).text()
      )
    )
}
compare("rss.xml", "items", feed(baseline), feed(current))
function scripts(root: string, file: string) {
  const $ = load(read(root, file))
  const sources = $("script[src]")
    .toArray()
    .map((el) => $(el).attr("src")!)
    .filter((src) => src.startsWith("/"))
  const inline = $("script:not([src])")
    .toArray()
    .map((el) => $(el).html())
    .join("\n")
  // Projects is the only React island. Count its runtime and component graph too.
  if ($("astro-island").length)
    sources.push(
      ...readdirSync(join(root, "_astro"))
        .filter((x) => x.endsWith(".js"))
        .map((x) => "_astro/" + x)
    )
  const files = [inline, ...sources.map((s) => read(root, s))]
  return files.reduce((sum, src) => sum + gzipSync(src).length, 0)
}
for (const file of [
  "index.html",
  "hello-world/index.html",
  "projects/index.html",
]) {
  console.log(
    file,
    "first-party script tags + island bundles (gzip bytes)",
    scripts(baseline, file),
    scripts(current, file)
  )
}
console.log(
  pages.length,
  "pages",
  feed(current).length,
  "feed items",
  mismatches
)
if (Object.keys(mismatches).length) process.exitCode = 1
