// Continue retiring the old offline shell for returning readers.
self.addEventListener("install", () => self.skipWaiting())
self.addEventListener("activate", (event) => {
  event.waitUntil(
    self.registration.unregister().then(async () => {
      const tabs = await self.clients.matchAll()
      await Promise.all(tabs.map((tab) => tab.navigate(tab.url)))
    })
  )
})
