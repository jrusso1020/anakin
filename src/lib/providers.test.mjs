import { Transpiler } from "bun"
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import test from "node:test"
import { runInNewContext } from "node:vm"

const source = readFileSync(new URL("./providers.ts", import.meta.url), "utf8")
const script = new Transpiler({ loader: "ts" }).transformSync(source)
const analytics = "https://www.googletagmanager.com/gtag/js?id=G-SE7LV5LTWD"

function visit({
  host = "boredhacking.com",
  dnt,
  ready = "loading",
  idle = true,
  post = false,
} = {}) {
  const scripts = []
  const callbacks = {}
  const window = {
    addEventListener(event, fn) {
      callbacks[event] = fn
    },
    setTimeout(fn, delay) {
      assert.equal(delay, 2000)
      callbacks.timeout = fn
      return 1
    },
    clearTimeout() {
      delete callbacks.timeout
    },
    requestIdleCallback: idle
      ? (fn) => {
          callbacks.idle = fn
        }
      : undefined,
  }
  const document = {
    readyState: ready,
    getElementById: () => (post ? {} : null),
    createElement: () => ({}),
    head: { append: (element) => scripts.push(element.src) },
  }
  runInNewContext(script, {
    window,
    document,
    location: { hostname: host },
    navigator: { doNotTrack: dnt },
  })
  return { window, scripts, callbacks }
}

test("queue one pageview immediately but request Analytics only after load and idle", () => {
  const { window, scripts, callbacks } = visit({ post: true })
  assert.equal(window.dataLayer.length, 2)
  const [, config] = window.dataLayer
  assert.equal(config[0], "config")
  assert.equal(config[1], "G-SE7LV5LTWD")
  assert.deepEqual(
    { ...config[2] },
    { anonymize_ip: true, cookie_expires: 0, send_page_view: true }
  )
  assert.deepEqual(scripts, ["https://boredhacking.disqus.com/embed.js"])
  assert.equal(callbacks.idle, undefined)
  callbacks.load()
  assert.equal(scripts.length, 1)
  callbacks.idle()
  assert.equal(callbacks.timeout, undefined)
  assert.equal(scripts[1], analytics)
})

test("slow load and slow idle cannot suppress or duplicate Analytics", () => {
  for (const ready of ["interactive", "complete"]) {
    const { callbacks, scripts } = visit({ ready })
    callbacks.timeout()
    callbacks.load?.()
    callbacks.idle?.()
    assert.deepEqual(scripts, [analytics])
  }
})

test("without an idle API, load suffices on both production hosts", () => {
  const { callbacks, scripts } = visit({
    idle: false,
    host: "www.boredhacking.com",
  })
  assert.deepEqual(scripts, [])
  callbacks.load()
  assert.deepEqual(scripts, [analytics])
  assert.deepEqual(visit({ idle: false, ready: "complete" }).scripts, [
    analytics,
  ])
})

test("previews and Do Not Track never initialize or schedule Analytics", () => {
  for (const options of [
    { host: "localhost" },
    { host: "boredhacking.com.example.org" },
    { dnt: "1" },
    { dnt: "yes" },
  ]) {
    const { window, scripts, callbacks } = visit(options)
    assert.equal(window.dataLayer, undefined)
    assert.deepEqual(scripts, [])
    assert.deepEqual(callbacks, {})
  }
})
