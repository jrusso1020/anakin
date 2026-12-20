# Bored Hacking

James Russo’s [blog and personal website](https://boredhacking.com). Astro and Bun build the static site. See the [comparison and release checklist](docs/plans/2026-12-20-astro-bun.md).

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

The build writes to `public/` and uses Puppeteer with Chrome for social images. Run verification after building. The historical Gatsby comparison predates the new metadata, typography and sharing images. To reproduce it, use the Astro checkout at `19b3665a` and build Gatsby at `67dbe550` in another checkout using `pnpm install --frozen-lockfile` and `pnpm build`. From that historical Astro checkout, run `bun run compare /absolute/path/to/gatsby/public`. Use the same browser and fonts for both builds because the comparison checks the generated images byte for byte.

## Releases

CircleCI restricts deployment to main. The deployment script uploads versioned assets before HTML and retains prior bundles for open tabs. Keep the removal worker at `/sw.js` for returning visitors. Compare HTML, scripts and response headers at the origin and CloudFront when investigating stale releases. Check the response body because missing scripts can return an HTML fallback with a successful status.

## Production checks

The main workflow compares the deployed homepage, Projects, sitemap and feed with the exact build in the CircleCI workspace. It also checks asset types, video ranges, redirects, worker retirement and real HTTP 404 responses for missing pages and scripts. Run `bun run check:live` with the deployed build in `public/`. A different build can produce different asset hashes. If the check fails, compare the affected URL at S3 and CloudFront before invalidating any paths. The check retries briefly and never writes to AWS.

CloudFront sends origin 403 and 404 errors to `/404.html` with status 404. The website origin can return access denied for absent keys. An unexpected 404 on a known URL warrants checking object permissions as well as existence. Keep the public status code intact when changing CDN settings.
