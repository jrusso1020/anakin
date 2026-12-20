# Projects release

## Scope and baseline

This release adds Projects and the X profile link to the public Gatsby site. The two launch films, their captions and their posters ship with the site. The audio sample streams from EarBrief on demand. The release preserves existing posts, URLs, dependencies and deployment configuration.

The starting point is main at 5cb67f9d. All 21 working changes belong to the approved feature. The local production build, formatting, lint, type checks and tests passed. [Playback and layout checks](../../design-qa.md) cover the featured players and archive. Before deployment, the production Projects URL returned HTTP 200 with the blog index title. A status code alone cannot confirm the release.

## Preflight review

- Treat this as a tier 3 production release. Keep the validated working changes together, then verify the release commit in an isolated checkout. Remove local session references from the review notes. Check the complete diff and public asset list for unrelated files.
- The public branch exposes the videos before deployment. Publication was authorized for these specific cuts. The framework license does not establish rights to other media. Keep the originals, source attribution and [media notes](../projects.md) together.
- Use the existing [CircleCI workflow](../../.circleci/config.yml). No direct bucket writes. Verify the PR head and base before merging to prevent races. Check the current remote state before retrying any interrupted operation.

## Rollout and acceptance

1. Push the feature branch, open a PR against main and require a passing build, format, lint and type check for the reviewed revision. Record the result in the PR checks.
2. Squash merge and track the main workflow through deployment. The deploy syncs the generated site to S3. Check the merge commit's statuses if the site still serves old content.
3. On the public domain, verify the Projects title, navigation from the blog, X profile, archive, and both playable videos. Check range responses, caption files and sample playback. Verify existing blog routes remain available. Record the production result with the release evidence.

If a check fails, address the cause and repeat the affected checks before proceeding. For a confirmed production regression, revert the squash commit in a follow-up PR, run the same checks and verify the restored routes after deployment. A revert does not remove published files from Git history.
