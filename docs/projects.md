# Projects for Bored Hacking

## Confirmed brief

Keep [Bored Hacking](https://boredhacking.com/) centered on writing. Give curious engineers who land on an article a place to try something James built and learn how it came together. Today the bio points to HyperFrames, but discovering the rest takes a search through GitHub, old posts and product sites.

Add **Projects** between Blog and About on desktop and mobile. Keep the current wordmark, profile, Inter, JetBrains Mono, teal accents and light and dark themes. The page should feel personal, curious and a little playful. Avoid résumé language, marketing slogans and an automatic feed of repositories. Include public projects and past experiments with a public post, demo or other artifact. Credit collaborators and distinguish team work at HeyGen from personal work.

Use **Featured** for editorial picks and **All projects** for the history. Give the first two projects enough space for real screenshots or examples and direct links. Make trying the work the primary action and reading the story or source the secondary action. Keep assets local when cleared for reuse. Link to original posts when hosting rights are uncertain. No paid dependencies.

## Selected design and upkeep

James chose **Project notes** (option 2). The [page](../src/pages/projects.tsx) pairs a short first-person story with an image for each feature. The desktop page uses the wider canvas from the mockup and retains the blog’s real profile, X link, menus and theme switch. The regular wordmark header remains on the other routes. On phones the notes come before the images. “Featured projects” names the section for assistive technology. The visual hierarchy identifies the two picks without adding another heading above them.

Edit the year groups in `archive` when adding a public project. Within a year, place the newest release first. To feature one, add a story and point its archive entry to the story’s ID. Use an article or demo link when retiring a feature. Check both themes and the links after a change. Keep milestones manually verified and avoid automatic repository feeds.

## Inline media

The [players](../src/components/projectMedia.tsx) use local poster images and MP4s with native controls. Both videos request no preloading. Starting a video or the audio sample pauses the previous player. The sample streams from EarBrief only after the reader selects **Play sample**. Keep direct links to the products available even if media playback fails.

- **HyperFrames.** The [Studio screenshot](https://github.com/heygen-com/hyperframes/blob/7ad2be96ea1cdf6c1c5d3da7f3be20584c3a9f25/docs/public/images/studio/editor-overview-v2.jpg) comes with the [project license](../static/media/projects/hyperframes-LICENSE.txt). The 1080p film is the unchanged download from [HeyGen’s April 16 launch](https://x.com/HeyGen/status/2044827454460871072) with a separate English caption track. The published cut includes the Lottie scene missing at 0:20 in the [source composition](https://github.com/heygen-com/hyperframes-launches/tree/d7ac35069d74a3a437780579b3b7fe2f3eeace5f/hyperframes-launch). Confirm permission to self-host the film before publishing.
- **EarBrief.** The 20-second “Keep up. Head out.” film is James’s `earbrief-head-out-v2.mp4`. The poster comes from 4.9 seconds. English captions include the spoken sample and sound cues. X serves as a fallback if the film fails. Before publishing, check soundtrack rights for self-hosting.

## Featured stories

Pin two projects. They share a story that neither project page tells on its own.

- **[HyperFrames](https://hyperframes.studio/) · At HeyGen.** “I lead the team at HeyGen building an open-source video editor you can control with code.” Show Studio, then link to [the source](https://github.com/heygen-com/hyperframes) and, for readers who want specifics, [how I worked on scrubbing through full-quality video](https://github.com/heygen-com/hyperframes/pull/7379). The project passed 100,000 GitHub stars. Use a milestone instead of a live counter.
- **[EarBrief](https://earbrief.com/#sample) · Side project.** “I wanted to catch up on my newsletters while I walked. I started with a script that turned them into a podcast. Now I make a weekday tech and AI briefing.” Play the public sample here. The [20-second film James made with HyperFrames](https://x.com/rames_jusso/status/2099890991025004654) is the bridge between the two projects.

### Project archive

Group by year, newest first, using the first documented public release or post. Show only the precision supported by evidence. Keep each pin in the archive as a single line linking back to its feature. A maintenance commit should never change the order. For a retired app, link to a recording or write-up and make its status clear.

| Year | Project                                                                          | What the reader can do                                                                                                                                                                |
| ---- | -------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 2026 | [Rattle Pack](https://github.com/jrusso1020/rattle-pack)                         | Run an example from six experimental libraries for Rattle. Label it a research preview.                                                                                               |
| 2026 | [TokSlop](https://tokslop.app/)                                                  | See a feed of AI videos generated as people watch. Check playback before featuring it as live.                                                                                        |
| 2026 | EarBrief                                                                         | Jump to the sample above.                                                                                                                                                             |
| 2026 | [HyperFrames Stories](https://llm-stories-hyperframes.vercel.app/)               | Explore an experiment turning prompts into animated chapters. Prefer an existing example until the public generation flow and credits are confirmed.                                  |
| 2026 | HyperFrames                                                                      | Jump to the Studio demo above.                                                                                                                                                        |
| 2026 | [Video Understand Skills](https://github.com/jrusso1020/video-understand-skills) | See how a coding agent can analyze or transcribe video.                                                                                                                               |
| 2022 | [us-taxes](https://github.com/jrusso1020/us-taxes)                               | Read [the 2023 post](https://boredhacking.com/calculating-progressive-income-taxes/) on how an ISO calculator led to a reusable algorithm. Treat the original brackets as historical. |
| 2020 | [Quick API](https://hex.pm/packages/quick_api)                                   | Inspect a small Elixir library for building REST clients.                                                                                                                             |
| 2020 | [alpaca_elixir](https://hex.pm/packages/alpaca_elixir)                           | Read [the original Elixir setup notes](https://boredhacking.com/starting-a-new-elixir-project/). The package passed 300,000 downloads across versions.                                |
| 2019 | [Bored Hacking](https://github.com/jrusso1020/anakin)                            | End with [Hello World](https://boredhacking.com/hello-world/), where James explained why he wanted to write about projects.                                                           |

The order within 2026 is provisional where a launch date needs verification. Exclude unpublished experiments, unmodified forks, coursework and repositories without a useful public destination. The [side-projects essay](https://boredhacking.com/software-engineering-side-projects/) provides background on the motivation.

## References and alternatives

The second direction was selected. The others are retained as references.

- **Paired covers.** Two equally prominent previews above concise first-person descriptions. Borrow the editorial choice of [GitHub pins](https://docs.github.com/en/account-and-profile/how-tos/profile-customization/pinning-items-to-your-profile) and the clear action links on [Tania Rascia’s Projects](https://www.taniarascia.com/projects/). Skip repository statistics on every row. Stack the features when the editor gets too small to read.
- **Project notes.** Give each project a horizontal spread with a personal engineering story beside the image. [Brittany Chiang](https://brittanychiang.com/) pairs screenshots with context and separates selected work from a larger archive. [Amelia Wattenberger](https://wattenberger.com/) makes experiments feel like an ongoing conversation. Keep that specificity, skip career history, and limit each note to two or three sentences so the archive stays close.
- **One film, two projects.** Put the EarBrief film first with a caption explaining how it was made. Let readers open either project beneath it. Take the immediate invitation to play from [EarBrief’s public sample](https://earbrief.com/#sample), leaving out signup prompts. The film can obscure what the editor does, so include a separate Studio screenshot and link.

Before shipping, check the destinations and role descriptions, use real media in place of concept images, provide text alternatives and captions, and require an explicit play action. Keep links usable without hovering or playing media. Check focus, contrast, reduced motion, responsive stacking and the mobile menu. Verify that only Projects appears active on its route.
