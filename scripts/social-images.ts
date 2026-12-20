// Render the same 1200x630 templates as the blog, without starting an HTTP server.
import { readdir, readFile, copyFile, mkdir } from "node:fs/promises"
import puppeteer from "puppeteer"

const dir = "public/__og-image"
const cards = (await readdir(dir, { withFileTypes: true })).filter((entry) =>
  entry.isDirectory()
)
if (!cards.some((entry) => entry.name === "home"))
  throw new Error("Missing home preview")
const browser = await puppeteer.launch()
try {
  const page = await browser.newPage()
  await page.setViewport({ width: 1200, height: 630 })
  await page.setJavaScriptEnabled(false)
  for (const { name } of cards) {
    const html = await readFile(dir + "/" + name + "/index.html", "utf8")
    const styles = html.match(
      /<link rel="stylesheet" href="(\/_astro\/[\w.-]+\.css)">/
    )
    if (!styles) throw new Error("No social preview stylesheet for " + name)
    const css = await readFile("public" + styles[1], "utf8")
    await page.setContent(
      html.replace(styles[0], () => "<style>" + css + "</style>")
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
