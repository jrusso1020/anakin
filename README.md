# Bored Hacking

James Russo’s [blog and personal website](https://boredhacking.com). This branch trials Astro and Bun against Gatsby. See the [comparison and release checklist](docs/plans/2026-12-20-astro-bun.md).

## Local development

Use Bun 1.5.0 from `package.json` and Node 24.24.0 from `.tool-versions` for the remaining tooling. Run `bun install --frozen-lockfile`, then `bun run dev`.

Astro builds static pages from the existing posts in `content/blog`. The Markdown processor supports trusted HTML in posts. Keep existing slugs and comment identifiers stable. The Projects page loads React in the browser for the interactive demos. Disqus and analytics stay off in local previews.

## Checks

```sh
bun run test
bun run lint:check
bun run format:check
bun run type-check
bun run build
bun run verify
bun run serve
```

The build writes to `public/` and uses Puppeteer with Chrome for social images. Run verification after building. To compare Gatsby with Astro, build Gatsby at `67dbe550` in another checkout using `pnpm install --frozen-lockfile` and `pnpm build`. From this branch, run `bun run compare /absolute/path/to/gatsby/public`. Use the same browser and fonts for both builds because the comparison checks the generated images byte for byte.

## Releases

CircleCI restricts deployment to main. The deployment script uploads versioned assets before HTML and retains prior bundles for open tabs. Keep the removal worker at `/sw.js` for returning visitors. Compare HTML, scripts and response headers at the origin and CloudFront when investigating stale releases. Check the response body because missing scripts can return an HTML fallback with a successful status.
