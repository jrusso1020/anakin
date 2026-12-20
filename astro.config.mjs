import { defineConfig } from "astro/config"
import react from "@astrojs/react"

export default defineConfig({
  site: "https://boredhacking.com",
  publicDir: "./static",
  outDir: "./public",
  trailingSlash: "always",
  integrations: [react()],
  devToolbar: { enabled: false },
  redirects: {
    "/setup-deployment-on-eks/": "/setup-and-deployment-on-eks/",
    "/barely-look-at-code-engineering-judgment/":
      "/coding-with-ai-agents-2026/",
  },
})
