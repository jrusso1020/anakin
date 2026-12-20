const root = document.documentElement
const toggles = document.querySelectorAll("button[data-theme-toggle]")
function updateLabels() {
  const mode = root.classList.contains("dark") ? "light" : "dark"
  toggles.forEach((button) =>
    button.setAttribute("aria-label", `Switch to ${mode} mode`)
  )
}
updateLabels()
toggles.forEach((button) =>
  button.addEventListener("click", () => {
    const dark = root.classList.toggle("dark")
    updateLabels()
    try {
      localStorage.setItem("blog-theme", dark ? "dark" : "light")
    } catch {
      // Browsers can deny storage. The current document still changes theme.
    }
  })
)

const menu = document.getElementById("mobile-menu")!
const trigger = document.querySelector<HTMLButtonElement>(
  '[aria-controls="mobile-menu"]'
)!
const mobileTheme = document.querySelector<HTMLElement>("[data-mobile-theme]")!
function setOpen(open: boolean) {
  menu.hidden = !open
  trigger.setAttribute("aria-expanded", String(open))
  document.body.style.overflow = open ? "hidden" : ""
}
trigger.addEventListener("click", () => setOpen(!!menu.hidden))
menu.addEventListener("click", (event) => {
  if (
    event.target instanceof Element &&
    event.target.closest("[data-backdrop], a")
  )
    setOpen(false)
})
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !menu.hidden) {
    setOpen(false)
    trigger.focus()
  }
})
window.addEventListener("pageshow", () => setOpen(false))
matchMedia("(min-width: 64rem)").addEventListener("change", () =>
  setOpen(false)
)
function showTheme() {
  mobileTheme.classList.toggle("opacity-0", scrollY >= 50)
  mobileTheme.classList.toggle("pointer-events-none", scrollY >= 50)
}
showTheme()
window.addEventListener("scroll", showTheme, { passive: true })
