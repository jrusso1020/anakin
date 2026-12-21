function load(url: string) {
  const script = document.createElement("script")
  script.async = true
  script.src = url
  document.head.append(script)
}

// Give the page priority, but don't wait indefinitely for a slow image or idle time.
function deferAnalytics(start: () => void) {
  let started = false
  function runOnce() {
    if (started) return
    started = true
    window.clearTimeout(deadline)
    start()
  }

  const deadline = window.setTimeout(runOnce, 2000)
  function afterLoad() {
    if (started) return
    if (window.requestIdleCallback) window.requestIdleCallback(runOnce)
    else runOnce()
  }

  if (document.readyState === "complete") afterLoad()
  else window.addEventListener("load", afterLoad, { once: true })
}

// Only fixed event names enter the existing queue. GA supplies page context.
function trackProjects(send: (name: string) => void) {
  if (location.pathname !== "/projects/") {
    function onLink(event: MouseEvent) {
      if (event.defaultPrevented || !(event.target instanceof Element)) return
      const link = event.target.closest<HTMLAnchorElement>("a[href]")
      if (link?.origin === location.origin && link.pathname === "/projects/")
        send("projects_click")
    }
    // Bubble after the inline demo handlers have canceled their fallback links.
    document.addEventListener("click", onLink)
    document.addEventListener("auxclick", (event) => {
      if (event.button === 1) onLink(event)
    })
  }

  const names = new Map([
    ["hyperframes", "demo_hyperframes"],
    ["earbrief", "demo_earbrief"],
    ["sample", "sample_earbrief"],
  ])
  const stages = new Map<string, "start" | "half" | "complete">()
  function onMedia(event: Event) {
    const player = event.target
    if (!(player instanceof HTMLMediaElement)) return
    const name = names.get(player.dataset.projectMedia ?? "")
    if (!name) return
    const stage = stages.get(name)
    if (event.type === "playing") {
      if (!stage) {
        stages.set(name, "start")
        send(name + "_start")
      }
      return
    }
    if (
      !stage ||
      stage === "complete" ||
      (stage === "half" && event.type !== "ended")
    )
      return
    if (!Number.isFinite(player.duration) || player.duration <= 0) return
    // played is a union of watched ranges. Seeking past a segment doesn't count it.
    const ranges = player.played
    let seconds = 0
    for (let i = 0; i < ranges.length; i++)
      seconds += ranges.end(i) - ranges.start(i)
    const coverage = seconds / player.duration
    if (coverage >= 0.5 && stage === "start") {
      stages.set(name, "half")
      send(name + "_half")
    }
    if (event.type === "ended" && coverage >= 0.9) {
      stages.set(name, "complete")
      send(name + "_complete")
    }
  }
  // Native media events don't bubble. Capture also covers hydrated players.
  for (const type of ["playing", "timeupdate", "ended"])
    document.addEventListener(type, onMedia, true)
}

// Avoid recording local testing and preview builds in the live site analytics.
if (
  location.hostname === "boredhacking.com" ||
  location.hostname === "www.boredhacking.com"
) {
  if (navigator.doNotTrack !== "1" && navigator.doNotTrack !== "yes") {
    const id = "G-SE7LV5LTWD"
    const dataLayer: IArguments[] = []
    function gtag(..._args: unknown[]) {
      dataLayer.push(arguments)
    }
    Object.assign(window, { dataLayer, gtag })
    gtag("js", new Date())
    gtag("config", id, {
      anonymize_ip: true,
      cookie_expires: 0,
      send_page_view: true,
    })
    trackProjects((name) => gtag("event", name))
    deferAnalytics(() =>
      load("https://www.googletagmanager.com/gtag/js?id=" + id)
    )
  }
  const thread = document.getElementById("disqus_thread")
  if (thread) {
    Object.assign(window, {
      disqus_config(this: { page: Record<string, unknown> }) {
        this.page.identifier = thread.dataset.identifier
        this.page.title = thread.dataset.title
        this.page.url = location.origin + location.pathname
      },
    })
    load("https://boredhacking.disqus.com/embed.js")
  }
}
