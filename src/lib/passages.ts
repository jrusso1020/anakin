import { load } from "cheerio"

export const matrixSlug = "decision-matrix-vs-pros-cons-engineering-decisions"

// Index and render the same fragments. The legacy RSS HTML stays untouched.
export function passages(html: string) {
  const $ = load(html, {}, false)
  const used = new Set<string>()
  const sections: [string, string][] = []
  $("h2,h3,h4,h5,h6,p,li,pre").each((_, node) => {
    const block = $(node)
    if (block.is("li") && block.find("p,ul,ol,pre").length) return
    const text = block.text().replace(/\s+/g, " ").trim()
    if (!text) return
    const heading = node.tagName.startsWith("h")
    const key = text
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .slice(0, 48)
      .replace(/^-|-$/g, "")
    const base = (heading ? "section-" : "p-") + (key || "text")
    let id = base
    for (let i = 2; used.has(id); i++) id = base + "-" + i
    used.add(id)
    block.attr("id", id)
    sections.push([id, text])
    if (heading) {
      const link = $("<a>").attr({
        class: "permalink",
        href: "#" + id,
        "aria-label": "Link to " + text,
      })
      block.append(link)
    }
  })
  return { html: $.html(), sections }
}
