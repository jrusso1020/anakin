## Boredhacking

This is the repo behind https://boredhacking.com, the personal website and blog for James Russo. It was developed using Gatsby.js and the blog starter template.

## Development

Use Node 24.24.0 from `.tool-versions` and pnpm 12.30.1 from `package.json`. With the pinned Node release, run `corepack enable pnpm` once. Install with `pnpm install --frozen-lockfile`, then run `pnpm develop`.

Run `pnpm test`, `pnpm format:check`, `pnpm lint:check` and `pnpm type-check` before submitting a change. Use `pnpm build` and `pnpm serve` to check the production site.

Gatsby 5.16.1 requires Node below 26. Keep the local and CircleCI Node versions in sync. The pnpm workspace configuration tracks native dependency permissions, version overrides and patches. Check these against a clean install when changing Gatsby or Parcel.

## Releases

CircleCI publishes from main. The deploy script uploads versioned assets before page data and HTML. It retains older bundles for open tabs. Keep the removal worker at `/sw.js` for returning visitors. If an older release is still cached, compare the HTML and script responses at the origin and CloudFront before invalidating stale paths. A successful HTTP status alone can hide an HTML fallback for a missing script.
