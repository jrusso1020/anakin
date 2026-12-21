# Bored Hacking · After Hours

James chose the first of three directions. Keep writing central and invite curious engineers to try things James has made. The tone is personal, playful and direct. The homepage uses an interactive Bay scene and timeline.

## References and translation

- [Julia Evans](https://jvns.ca/) makes a large body of engineering writing easy to scan. Keep the compact index. Use chronological rows and optional search here, with topic pages for deeper exploration.
- [Mitchell Hashimoto](https://mitchellh.com/) links projects within a brief introduction. Keep James’s personal voice and give the projects their own demos below the writing.
- [Josh Comeau](https://www.joshwcomeau.com/animation/css-transitions/) lets readers try a concept directly. Use the article’s own numbers for an interactive decision matrix. Keep the surrounding paragraphs stationary.

## Design decisions

Use Inter for writing and JetBrains Mono for the wordmark, section labels and metadata. The small pixel pointer, mint caret and dark paper tie the header to the illustration. Refer to src/styles/site.css for the shared palettes, including the light theme. Mint marks actions, amber marks focus and the timeline needle. Use quiet dividers, a 44rem reading column and simple previous and next links. Keep author, social profiles and theme controls easy to reach. Place article tags after the text.

James found the title-only list too thin and social profiles too hard to find. Put GitHub, LinkedIn and the X handle just below the introduction. Lead with the newest essay and add a short editorial takeaway to each of the four newest posts. Show three by default at 680px and below, four on wider screens. Expanding the archive reveals every post in order at either size. In src/components/RecentPost.astro, supply a specific line for each new post. The excerpt is a fallback. Keep the full archive compact, in feed order, with tags available. Projects follow with two captioned films and an optional EarBrief sample. Preserve [project history](projects.md), publication URLs, RSS and comment identifiers.

The original BaySunset SVG plays a 16-second loop. Its timeline lets the reader pause and scrub. Opening Layers pauses it so they can hide scene elements or save a still SVG locally. Defer to reduced motion, hidden tabs and dialogs. No pets, external artwork, animation runtime or new fonts.

Search opens from the header or Command/Control K and fetches the local index only then. Search links to the first matching passage per post or a project. The interactive example reads the decision matrix from the post and retains the original scores in a disclosure. The article and archive remain readable with JavaScript off.
