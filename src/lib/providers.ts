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
