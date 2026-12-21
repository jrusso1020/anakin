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
  pathname = "/",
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
  const listeners = {}
  class Element {
    closest() {
      return this
    }
  }
  class HTMLMediaElement extends Element {}
  const document = {
    addEventListener(type, fn) {
      listeners[type] = fn
    },
    readyState: ready,
    getElementById: () => (post ? {} : null),
    createElement: () => ({}),
    head: { append: (element) => scripts.push(element.src) },
  }
  runInNewContext(script, {
    window,
    document,
    Element,
    HTMLMediaElement,
    location: { hostname: host, pathname, origin: "https://" + host },
    navigator: { doNotTrack: dnt },
  })
  return { window, scripts, callbacks, listeners, Element, HTMLMediaElement }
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
    const { window, scripts, callbacks, listeners } = visit(options)
    assert.deepEqual(listeners, {})
    assert.equal(window.dataLayer, undefined)
    assert.deepEqual(scripts, [])
    assert.deepEqual(callbacks, {})
  }
})

function events(window) {
  return Array.from(window.dataLayer.slice(2), (call) => Array.from(call))
}

test("Projects counts internal navigation including deep links, not inline plays or same-page links", () => {
  const { window, listeners, Element } = visit()
  const link = Object.assign(new Element(), {
    origin: "https://boredhacking.com",
    pathname: "/projects/",
    hash: "#earbrief",
  })
  listeners.click({ target: link, defaultPrevented: true })
  listeners.click({ target: {} })
  listeners.click({
    target: Object.assign(new Element(), {
      ...link,
      origin: "https://example.com",
    }),
  })
  listeners.click({
    target: Object.assign(new Element(), { ...link, pathname: "/about/" }),
  })
  assert.deepEqual(events(window), [])
  listeners.click({ target: link })
  listeners.auxclick({ target: link, button: 2 })
  listeners.auxclick({ target: link, button: 1 })
  assert.deepEqual(events(window), [
    ["event", "projects_click"],
    ["event", "projects_click"],
  ])
  const projects = visit({ pathname: "/projects/" })
  projects.listeners.click?.({
    target: Object.assign(new projects.Element(), link),
  })
  assert.deepEqual(events(projects.window), [])
})

test("count distinct coverage once per marked demo even after seeking, buffering or replay", () => {
  const { window, listeners, HTMLMediaElement } = visit()
  const send = (type, target) => listeners[type]({ type, target })
  const media = (name) =>
    Object.assign(new HTMLMediaElement(), {
      dataset: { projectMedia: name },
      duration: 100,
    })
  const ranges = (...list) => ({
    length: list.length,
    start: (i) => list[i][0],
    end: (i) => list[i][1],
  })
  const player = media("hyperframes")
  player.played = ranges([0, 3], [98, 100])
  send("ended", player)
  for (const name of [undefined, "untrusted-text", "toString"])
    send("playing", media(name))
  assert.deepEqual(events(window), [])
  send("playing", player)
  send("playing", player)
  send("timeupdate", player)
  send("ended", player)
  assert.deepEqual(events(window), [["event", "demo_hyperframes_start"]])
  player.played = ranges([0, 24], [74, 100])
  send("timeupdate", player)
  send("ended", player)
  assert.equal(events(window).length, 2)
  player.played = ranges([0, 90])
  send("ended", player)
  send("playing", player)
  send("ended", player)
  const second = media("earbrief")
  second.played = ranges([0, 100])
  send("playing", second)
  send("ended", second)
  send("playing", media("sample"))
  assert.deepEqual(events(window), [
    ["event", "demo_hyperframes_start"],
    ["event", "demo_hyperframes_half"],
    ["event", "demo_hyperframes_complete"],
    ["event", "demo_earbrief_start"],
    ["event", "demo_earbrief_half"],
    ["event", "demo_earbrief_complete"],
    ["event", "sample_earbrief_start"],
  ])
})
