import { load } from "cheerio"
import { words } from "lodash-es"

export function readingTime(html: string): string {
  // Preserve the Gatsby estimate, including words from escaped HTML entities.
  const text = load(html, {}, false)
    .root()
    .text()
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
  return String(Math.max(1, Math.round(words(text).length / 265)))
}
