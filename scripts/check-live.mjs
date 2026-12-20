// Run after the upload, against the public CDN. A 200 alone can hide a fallback.
import assert from "node:assert/strict"
import { readFile } from "node:fs/promises"
import { setTimeout as delay } from "node:timers/promises"

const site = "https://boredhacking.com"
async function request(path, status, type, headers = {}) {
  const response = await fetch(site + path, {
    redirect: "manual",
    signal: AbortSignal.timeout(15000),
    headers,
  })
  assert.equal(response.status, status, path + " returned " + response.status)
  if (type) assert.match(response.headers.get("content-type") || "", type, path)
  return response
}

async function verify() {
  const files = new Set()
  for (const path of ["/", "/projects/"]) {
    const response = await request(path, 200, /^text\/html/)
    assert.match(response.headers.get("cache-control") || "", /must-revalidate/)
    const html = await response.text()
    const expected = await readFile("public" + path + "index.html", "utf8")
    assert.ok(html === expected, path + " does not match the deployed artifact")
    for (const [, asset] of html.matchAll(
      /(?:href|component-url|renderer-url)="(\/_astro\/[^"]+\.(?:css|js))"/g
    ))
      files.add(asset)
  }
  for (const ext of [".css", ".js"])
    assert.ok(
      [...files].some((path) => path.endsWith(ext)),
      "Missing " + ext
    )
  for (const path of files) {
    const response = await request(
      path,
      200,
      path.endsWith(".css") ? /^text\/css/ : /javascript/
    )
    assert.match(response.headers.get("cache-control") || "", /immutable/)
    assert.ok((await response.text()).length > 0, path + " is empty")
  }
  for (const path of ["/rss.xml", "/sitemap.xml"]) {
    const xml = await request(path, 200, /xml/)
    assert.ok(
      (await xml.text()) === (await readFile("public" + path, "utf8")),
      path + " is stale"
    )
  }
  const sw = await request("/sw.js", 200, /javascript/)
  assert.match(await sw.text(), /registration.unregister/)
  const redirect = await request(
    "/barely-look-at-code-engineering-judgment/",
    301
  )
  assert.equal(
    new URL(redirect.headers.get("location"), site).href,
    site + "/coding-with-ai-agents-2026/"
  )
  for (const film of ["earbrief-film", "hyperframes-launch"]) {
    const video = await request(
      "/media/projects/" + film + ".mp4",
      206,
      /^video\/mp4/,
      { Range: "bytes=0-31" }
    )
    assert.equal((await video.arrayBuffer()).byteLength, 32)
  }
  for (const path of [
    "/__check_missing_page__/",
    "/__check_missing_script__.js",
  ]) {
    const error = await request(path, 404, /^text\/html/)
    assert.match(await error.text(), /<title>404: Not Found/)
  }
}

for (let attempt = 1; ; attempt++) {
  try {
    await verify()
    break
  } catch (error) {
    if (attempt >= 4) throw error
    console.warn(error.message, "Retrying after CDN propagation.")
    await delay(15000)
  }
}
