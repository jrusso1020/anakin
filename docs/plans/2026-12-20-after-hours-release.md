# After Hours website release

Tier 3, authorized PR and merge with the existing automated production rollout. The approved direction and the previous research carry forward. This plan supersedes the local-only preview plans.

## Baseline and boundary

The isolated codex/after-hours-lab worktree is based on 25ed5d27, matching remote main at preflight. The task's uncommitted preview includes the shared layout, project films, animated Bay, profile links, three or four recent posts, search, decision matrix and share cards. The preview passed 20 tests, build, lint, formatting and types. Preserve alternate concepts in the other worktrees and omit unused studies and private working notes from publication. The main checkout has untracked design concept files. Do not overwrite them.

## Reviewed scope and acceptance

1. Finish the approved writing-first design across About, Projects, tags, articles, errors and share previews. Use the same type, colors, labeled profiles and navigation. Describe HyperFrames consistently as an open-source code-to-video framework with an editor and renderer. Check generated metadata and search as well as visible text.
2. Keep native links, media fallback, reduced motion, keyboard focus, no-script content, responsive layouts and existing URLs. Verify the CSS breakpoint and expandable archive. Address the outdated browser theme color, fallback share art, inconsistent About profile alignment and project controls observed in the preview. Use only local assets. Leave article sources, provider configuration, dependencies and infrastructure alone.
3. Review the complete staged diff and test the exact candidate. Compare route coverage, RSS, sitemap, media, comment IDs, search targets and share cards. Run Bun tests, formatting, lint, types, build, verification and real browser checks on narrow and wide layouts and in both themes.
4. Push only the reviewed branch. Open the PR against main and verify all checks on the proposed SHA. Merge only that head. Monitor the main CircleCI deployment and live checks. Read back representative public pages and assets.

## Failure analysis

A static response can hide broken browser JS or stale assets. Keep reading and navigation independent of scripts. Search only includes public records and renders query matches using text nodes. Do not send queries to analytics or depend on the index for the first paint. Preserve prior media, credits and local font licenses. The existing deployment publishes stable assets including JSON before pages, retains hashed assets, and checks CloudFront against its own build. Do not bypass checks or perform manual cloud writes. If a regression appears, isolate it before patching and use a revert PR for the merge through the same workflow if rollback is needed. Capture release evidence on the PR and in the delivery report.

Review reference [Web Interface Guidelines](https://raw.githubusercontent.com/vercel-labs/web-interface-guidelines/main/command.md). Use existing CircleCI config, scripts/deploy-site.sh and scripts/check-live.mjs as the release contract.

## Evidence

- Reused the homepage profile row on About and the shared type and color tokens on Projects, article sections and the tag directory. Replaced outdated editor copy in project data, About and Projects. The homepage and archive now share the framework description, also used by the search index and structured data. Extracted the Bay illustration for static sharing without running the animation. The Projects card uses the two homepage illustrations.
- First build passed 10 unit and 12 output tests, formatting, lint, types and unchanged RSS and sitemap. Inspected Projects, About, tags, article, 404, homepage and generated social previews. Verified project film handoff, theme persistence and framework search. The first 320px sweep caught three articles with long inline code escaping their column. Override the syntax theme’s wrapping on inline code only and repeat the sweep. Confirmed the 680px cutoff and all 38 articles in feed order when the archive opens, including without JS.
- Reviewed staged changes against the baseline, including removed navigation, generated identifiers, media fallback, canonical metadata, provider initialization, share image assembly and cache behavior. The candidate contains no new dependencies, provider changes or alternate study assets. Built an isolated export of the Git index with a frozen install. Its only CSS difference from the design checkout was an unused pause utility left over from a study. The clean build passed formatting, lint, type checking, 10 unit tests and 12 output checks (4,677 assertions). RSS and sitemap matched byte for byte.
- Repeated the browser audit on the isolated candidate. All 153 canonical pages plus the 404 passed at 320px with no horizontal overflow. Verified media handoff, persistent theme and framework search, 11 homepage widths, search-to-passage navigation, SVG export, matrix scores, reduced motion, dialogs and no-script fallback. CI and production evidence follow on the PR.
