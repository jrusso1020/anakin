import assert from "node:assert/strict"
import { spawnSync } from "node:child_process"
import { mkdtempSync, mkdirSync, rmSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { test } from "node:test"
import { fileURLToPath } from "node:url"

const script = fileURLToPath(
  new URL("../../scripts/deploy-site.sh", import.meta.url)
)

// Give the script only a recording stub on PATH. These tests never contact AWS.
function runDeploy(t, { incomplete = false, fail = false } = {}) {
  const cwd = mkdtempSync(join(tmpdir(), "blog-deploy-"))
  t.after(() => rmSync(cwd, { recursive: true, force: true }))
  for (const path of ["projects", "__og-image"]) {
    mkdirSync(join(cwd, "public", path), { recursive: true })
  }
  for (const path of [
    "projects/index.html",
    "404.html",
    "sitemap.xml",
    "__og-image/projects.png",
    "__og-image/home.png",
    "sw.js",
    "rss.xml",
  ]) {
    writeFileSync(join(cwd, "public", path), "data")
  }
  if (!incomplete) writeFileSync(join(cwd, "public/index.html"), "index")
  writeFileSync(
    join(cwd, "aws"),
    '#!/bin/bash\nprintf "%s\\t" "$@"\nprintf "\\n"\nexit "$RESULT"\n',
    { mode: 0o700 }
  )
  const { status, stdout } = spawnSync("/bin/bash", [script], {
    cwd,
    encoding: "utf8",
    env: { PATH: cwd, RESULT: fail ? "1" : "0" },
  })
  const calls = stdout
    .trim()
    .split("\n")
    .filter(Boolean)
    .map((line) => line.trim().split("\t"))
  return { status, calls }
}

// S3 applies include/exclude filters in order. Later matches take precedence.
function includes(args, path) {
  let included = true
  for (const [index, flag] of args.entries()) {
    if (flag !== "--exclude" && flag !== "--include") continue
    const pattern = args[index + 1]
      .replaceAll(".", "\\.")
      .replaceAll("*", ".*")
      .replaceAll("?", ".")
    if (new RegExp("^" + pattern + "$").test(path))
      included = flag === "--include"
  }
  return included
}

test("deploy keeps old bundles and publishes stable assets before HTML and the worker", (t) => {
  const { status, calls } = runDeploy(t)
  assert.equal(status, 0)
  const [assets, data, html, worker, cleanup] = calls
  assert.equal(calls.length, 5)
  assert.ok(assets.includes("public,max-age=31536000,immutable"))
  for (const call of calls.slice(1))
    assert.ok(call.includes("public,max-age=0,must-revalidate"))
  assert.deepEqual(
    calls.filter((call) => call.includes("--delete")),
    [cleanup]
  )
  for (const path of [
    "app-1234567890abcdef1234.js",
    "styles.1234567890abcdef1234.css",
    "static/a/photo.png",
    "_astro/projects.CUpHwUOw.js",
    "_astro/globals.CJCJ06Ds.css",
  ]) {
    assert.equal(includes(assets, path), true)
    assert.equal(includes(cleanup, path), false)
    assert.equal(includes(data, path), false)
  }
  for (const path of [
    "index.html",
    "projects/index.html",
    "404.html",
    "sitemap.xml",
    "__og-image/projects.png",
    "__og-image/home.png",
    "sw.js",
    "rss.xml",
    "media/projects/earbrief-film.mp4",
  ]) {
    assert.equal(includes(assets, path), false)
    assert.equal(
      includes(data, path),
      !path.endsWith(".html") && path !== "sw.js"
    )
    assert.equal(includes(html, path), path.endsWith(".html"))
  }
  assert.equal(worker[2], "public/sw.js")
})

test("cleanup preserves Gatsby data for readers with old tabs", (t) => {
  const { calls } = runDeploy(t)
  const cleanup = calls.at(-1)
  for (const path of [
    "page-data/app-data.json",
    "page-data/index/page-data.json",
    "page-data/sq/d/123.json",
    "_gatsby/slices/_gatsby-scripts-1.html",
    "~partytown/partytown.js",
    "chunk-map.json",
    "webpack.stats.json",
    "app-1234567890abcdef1234.js.map",
    "framework-1234567890abcdef1234.js.LICENSE.txt",
  ]) {
    assert.equal(includes(cleanup, path), false, path)
  }
  assert.equal(includes(cleanup, "removed-post/index.html"), true)
  assert.equal(includes(cleanup, "media/removed.mp4"), true)
})

test("partial builds and failed uploads cannot publish new HTML", (t) => {
  const partial = runDeploy(t, { incomplete: true })
  assert.notEqual(partial.status, 0)
  assert.equal(partial.calls.length, 0)
  const failure = runDeploy(t, { fail: true })
  assert.notEqual(failure.status, 0)
  assert.equal(failure.calls.length, 1)
})
