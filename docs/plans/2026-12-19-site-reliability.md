# Reliable site loads and toolchain maintenance

## Evidence and goals

Tier 3 work begins in a clean worktree at 64637af6. The existing build, lint, types and tests passed on Node 22.13.1 and pnpm 11.22.0. Production returned August HTML for the homepage after the December deployment. The requested index chunk returned HTML. The browser reported a chunk load error and rendered a blank document. The S3 homepage contains the new links but carries a one-year immutable cache header. The offline worker can also return an empty shell on repeat visits. Theme storage is unguarded.

The goal is readable HTML on first and subsequent visits, working navigation across deploys and a reproducible current toolchain. Release the loading fix separately from dependency upgrades. No content redesign, framework rewrite, new service, credential changes or bucket policy changes.

## Reviewed plan

1. Retire the offline worker at its existing URL, stop forced reloads, and tolerate unavailable or invalid theme storage. Preserve server HTML and the theme choice when storage works.
2. Replace the broad S3 copy with explicitly quoted AWS CLI commands. Upload dependencies before the files that reference them. Keep old fingerprinted scripts and styles available to cached readers. Force the metadata on mutable pages, Gatsby data and worker even when file sizes match. Keep the existing redirect. Verify upload ordering and failure behavior with a fake transport and build output checks.
3. Verify the production preview with fresh and returning browser visits. Release only with approval after CI. Confirm origin and CDN separately. Existing caches need a one-time CloudFront refresh by an authenticated operator. Never assume a successful deploy clears cached responses.
4. Update direct packages, compatible overrides, the lockfile, local Node and pnpm pins, and CI together. Use the latest supported Node LTS line within Gatsby's declared range. Keep one package manager and the existing patched hoisted install unless evidence supports a change. Check frozen installs, audit, lint, formatting, tests, type checking, production build and representative pages. Record exceptions.

## Risk review and recovery

Old tabs may request prior bundles at any point, so deleting those in the same deployment is unsafe. Avoid caching stable names as immutable. Existing client caches cannot be cleared by changing S3 metadata alone. A failed dependency upload must stop before any new HTML goes live. Check production for script MIME type, content, range requests and cache headers. Retaining versioned assets uses storage, so prune them only after the relevant cache lifetime. Avoid widening IAM permissions or putting credentials in source. Separate code changes from deployment authority. Roll back a broken upgrade independently. For a broken release restore the last working build using the corrected cache policy and verify the public homepage and a post before closing.

References include [Gatsby caching](https://www.gatsbyjs.com/docs/how-to/previews-deploys-hosting/caching/), [worker removal](https://www.gatsbyjs.com/plugins/gatsby-plugin-remove-serviceworker/), [S3 sync filters](https://docs.aws.amazon.com/cli/latest/reference/s3/sync.html), [CloudFront cache lifetimes](https://docs.aws.amazon.com/AmazonCloudFront/latest/DeveloperGuide/Expiration.html), the [Node release schedule](https://nodejs.org/en/about/previous-releases) and [pnpm updates](https://pnpm.io/cli/update).

## Evidence log

- Baseline reviewed. The Projects page works directly, while the cached root points to a missing chunk. The deployment role previously lacked CloudFront listing permissions. Keep invalidation separate from upload.

- Reviewed and validated the loading fix. The frozen install, four tests, format check, lint, type check, build, YAML parse and shell syntax passed. The stubbed deployment confirmed that a missing page or failed first sync prevents publishing, stable routes revalidate and old bundles are excluded from deletion. The generated worker matches the removal plugin. Local browser checks covered theme persistence, Projects navigation, two repeat visits after switching the preview from the old build and an injected HTML response for a missing script. In the failure case the browser logged a chunk error but the server-rendered post list stayed readable.

- PR #3648 passed all nine checks and merged as bb072048. The main workflow deployed successfully. Verified S3 HTML, page data and sw.js have max-age=0 and must-revalidate. The new app bundle has a one-year immutable cache header. The edge still returned older immutable homepage and worker objects at this check. Existing entries need a one-time refresh.

- Toolchain review. Gatsby 5.16.1 declares Node below 26, so Node 24.24.0 and matching type definitions are pinned with pnpm 12.30.1. Kept the patched, hoisted setup. TypeScript 7 uses explicit paths for both existing aliases. Parcel's JSON parser failed with the latest Lezer version, so the override targets just that consumer. Two tests exercise Gatsby's CommonJS query parser with the newer decoder. The frozen install in a fresh directory, six tests, lint, type checks, formatting, development server and production build passed. The browser showed the homepage, posts, mobile menu and inline films. Reviewed the diff, including lockfile changes. The audit fell from 86 findings to one moderate glob advisory. Gatsby's older callback consumers prevent a direct major-version swap. The only older direct package reported by pnpm outdated is the intentionally matched Node type package. Three legacy Gatsby peer warnings remain.
