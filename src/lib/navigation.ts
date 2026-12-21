const root = document.documentElement
const toggle = document.querySelector<HTMLButtonElement>("[data-theme-toggle]")
if (toggle) {
  const updateLabel = () => {
    const mode = root.classList.contains("dark") ? "light" : "dark"
    const theme = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]'
    )
    if (theme)
      theme.content = getComputedStyle(root).getPropertyValue("--paper").trim()
    toggle.setAttribute("aria-label", `Switch to ${mode} mode`)
  }
  updateLabel()
  toggle.hidden = false
  toggle.addEventListener("click", () => {
    const dark = root.classList.toggle("dark")
    updateLabel()
    try {
      localStorage.setItem("blog-theme", dark ? "dark" : "light")
    } catch {
      // Allow theme changes even when the browser blocks storage.
    }
  })
}
