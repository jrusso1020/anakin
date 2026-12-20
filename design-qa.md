# Project notes visual review

final result: passed

## Findings

- **P2, resolved.** At 1672 × 941 the original editor and square poster pushed the archive below the first screen. The editor now fits a 320px-high area without cropping the timeline. The original still was capped at 216px. The inline player uses up to 288px to keep the square film legible.
- **P2, resolved.** The first layout switched from two columns to one at laptop widths when the sidebar appeared. The revised layout keeps both columns at 1024px with a 288px-wide editor preview. Both actions fit and focus is visible. At 390px the text and image stack with room above for the menu.

## Comparison evidence

- Compared the selected Project notes concept with the local production page at 1672 × 941 pixels, light theme at page top and 1× scale.
- Full view showed both personal notes, the two previews, and the start of the chronological list. The existing profile cards, site links and X account replace the mockup’s abbreviated sidebar. The year headings and real projects replace the mockup’s sample entries.
- A 550 × 303 comparison from (359, 142) showed the same heading hierarchy, inline HeyGen credit, three lines of body copy, star and paired actions. Inter with system fallback uses a 50px bold heading and 20px body on this viewport. JetBrains Mono distinguishes years. The pull request link adds an underline. Darker teal improves contrast in light mode. The original images retain their proportions and have more space on the sides than the generated examples.

## Verification

- Compared layouts from 320px to 1672px, including 390, 430, 768, 1024, 1280 and 1440. No horizontal overflow was found. Verified dark mode, keyboard focus, both feature jumps and mobile navigation between Blog and Projects.
- Confirmed only Projects is marked current. The original link audit returned HTTP 200 for all 13 destinations. Two additional fragment links resolve on the page.
- Verified both MP4s and EarBrief audio play in place and starting another pauses the previous player. Checked keyboard focus, pause, seek and replay. The audio sample opens native controls and reports a duration of 11:29. All three players fit at 320px and 1440px. Checked the EarBrief poster and inline controls at 390px.
- Confirmed the production preview serves MP4 and WebVTT byte ranges with HTTP 206 and the expected media types. None of the players loaded media data before interaction.
- The production build passed. The offline plugin rejected the numeric loopback host. The localhost preview had no console errors. Formatting, lint, tests and type checks passed.

## Release checklist

- [x] Preserve the blog home, real profile and shared navigation.
- [x] Compare the selected mockup to the working page and retest layout fixes.
- [x] Check both themes, controls, archive and destinations.
- [ ] Recheck third-party experiments and the 2026 ordering when publishing.
