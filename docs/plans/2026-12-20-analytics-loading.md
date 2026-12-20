# Defer Google Analytics loading

Tier 3, reviewed before implementation. The existing analytics provider receives traffic data. Work starts locally on codex/defer-analytics from clean main a99cd1dd. The original checkout stays untouched. Follow the workspace lifecycle and existing release gates.

## Baseline and goal

The shared Page module immediately inserts async gtag.js for the two production hosts unless Do Not Track is 1 or yes. Disqus is separate. The last mobile home Lighthouse sample reported 450 ms total blocking time and a 462 ms Google script task. This is a lab sample. Frozen install and six existing unit tests pass. See [Google pageviews](https://developers.google.com/analytics/devguides/collection/ga4/views) and [browser idle callbacks](https://developer.mozilla.org/en-US/docs/Web/API/Window/requestIdleCallback).

Keep the initial render free of Google requests on ordinary loads while preserving one pageview per eligible document, current settings, theme controls, comments and previews. No new data, provider, storage, dependency, visual change or infrastructure. Do not promise lower total script CPU or guaranteed delivery when the browser exits early.

## Plan and pre-implementation review

1. Test the scheduling contract including idle, no idle API, late initialization, stalled load, opt-outs and duplicate callbacks.
2. Keep the original queue and configuration synchronous. Defer only the download until load and idle. Give slow loads or starved callbacks a two-second timer from module setup. Guard against races. Leave Disqus independent.
3. Verify the built pages in Chromium with requests intercepted. Compare initial request timing on both builds and count pageview requests without submitting synthetic events to Google. Exercise blocked script, privacy and navigation paths. Run tests, lint, format, types, production build and output checks.

Idle alone can fire during startup. Waiting exclusively for input loses passive readers. A bounded delay trades some very short visits for less initial work. Timers can be throttled in the background. Avoid retries, duplicate manual events, unload beacons or bypassing blockers. A later remote script can still block the main thread. Measure the behavior rather than targeting a score.

## Release

Review the full diff and tests. Only with release authorization, use the normal PR checks, merge, main deployment and live verification. Confirm timing and a single intercepted pageview on the published site. If delivery or site behavior regresses, revert this change and redeploy through the same workflow. Record release evidence on the PR.

## Evidence log

- Baseline and plan review complete. No pre-existing changes or test failures.
- Three scheduling tests failed on the original code. All four provider tests passed after implementation. Switched to an explicit Bun transpiler import after lint flagged the global. Type checking, lint and production build passed.
- Browser verification used Puppeteer with production hostnames routed to built files, a copy of the real Google script, and interception of all outgoing collection requests. The initial 1.25 s observation missed a repeat visit. With a longer window each repeat generated exactly one pageview, including navigation from home to Projects. The second request appeared about 5.5 s into that page. No claim about ingestion or very short visits.
- A delayed lazy image did not hold load open. Repeated with an eager image held for 2.4 s. Analytics started at 2.19 s before load at 2.59 s and emitted one pageview. The blocked-tag, preview and DNT cases emitted none. Theme switching, the no-idle fallback and independent Disqus insertion passed. The built output also passed 195 mocked provider combinations and two redirect checks.
- Local home comparison after one warmup, five fresh contexts per build with 4x CPU slowdown and 180 ms simulated tag latency. Median script request start moved from 124 to 156 ms and load event start from 543 to 142 ms. First contentful paint went from 160 to 148 ms, within run variation. Every sample produced one pageview. Load no longer waits for the tag in the ordinary case. This does not measure production speed, total CPU or Lighthouse score.
- Reviewed the complete change. A single guard handles late callbacks after the deadline. No changes to hosts, DNT, pageview settings, cookies, comments, navigation or deploy configuration. Tests use isolated browser stubs with no external requests. Bun test and verify passed 16 tests including 942 output assertions. Formatting, lint, types, production build (194 pages and 40 cards) and diff checks passed. Local validation complete.
