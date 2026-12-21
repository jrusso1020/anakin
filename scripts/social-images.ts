// Render the same 1200x630 templates as the blog, without starting an HTTP server.
import { readdir, readFile, copyFile, mkdir } from "node:fs/promises"
import puppeteer from "puppeteer"
import { readFileSync } from "node:fs"

const dir = "public/__og-image"
const cards = (await readdir(dir, { withFileTypes: true })).filter((entry) =>
  entry.isDirectory()
)
if (!cards.some((entry) => entry.name === "home"))
  throw new Error("Missing home preview")
// A page created with setContent has no site origin for root-relative URLs.
// Resolve the hashed local fonts once for consistent, offline rendering.
const stylesheets = new Map<string, string>()
function inlineStyles(path: string) {
  if (!stylesheets.has(path)) {
    const css = readFileSync("public" + path, "utf8").replace(
      /url\(["']?(\/_astro\/[\w.-]+\.woff2)["']?\)/g,
      (_, file) =>
        "url(data:font/woff2;base64," +
        readFileSync("public" + file).toString("base64") +
        ")"
    )
    stylesheets.set(path, css)
  }
  return stylesheets.get(path)!
}
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  await page.setJavaScriptEnabled(false)
  for (const { name } of cards) {
    const html = await readFile(dir + "/" + name + "/index.html", "utf8")
    const styled = html.replace(
      /<link rel="stylesheet" href="(\/_astro\/[\w.-]+\.css)">/g,
      (_, path) => "<style>" + inlineStyles(path) + "</style>"
    )
    if (styled === html)
      throw new Error("No social preview stylesheet for " + name)
    await page.setContent(
      styled
        // The renderer has no HTTP origin. Only inline local built illustrations.
        .replace(
          /src="(\/_astro\/[\w.-]+\.webp)"/g,
          (_, file) =>
            'src="data:image/webp;base64,' +
            readFileSync("public" + file).toString("base64") +
            '"'
        )
    )
    await page.evaluate(async () => {
      await document.fonts.ready
    })
    await page.screenshot({ path: `${dir}/${name}.png`, type: "png" })
  }
  console.log("Generated " + cards.length + " social previews")
} finally {
  await browser.close()
}

// The S3 error document and direct visits use different paths.
await mkdir("public/404", { recursive: true })
await copyFile("public/404.html", "public/404/index.html")
