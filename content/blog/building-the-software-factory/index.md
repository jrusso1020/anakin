---
title: "Building the software factory"
date: "2026-12-31"
description: How my agentic coding setup evolved from Claude Code to a Slack-based software factory with 12 agent sessions, and what I learned about engineering with agents in 2026.
tags:
  [
    "llms",
    "ai agents",
    "codex",
    "agentic workflows",
    "software engineering",
    "developer productivity",
    "code review",
  ]
---

In 2026, I had 5,039 of my PRs merged across GitHub (both personal and for work) while managing 6+ engineers and overseeing workstreams or projects with tens of engineers. My role and involvement in getting the PRs merged has changed drastically over this year. I started the year still pretty hands-on in the development process. Now pretty much all of my coding tasks at work are handled by a setup of 12 agent sessions that I interact with through Slack.

![5,039 of my PRs merged across GitHub in 2026, with a weekly breakdown showing the steep increase in November and December.](./pr-year-2026-still.png)

Over the last couple of years, I’ve written about how my coding setup has changed in the agentic era.

- [https://boredhacking.com/coding-with-llms-2026](https://boredhacking.com/coding-with-llms-2026/)
- [https://boredhacking.com/coding-with-llms](https://boredhacking.com/coding-with-llms)

My agentic coding setup changed multiple times again in 2026.

## Early 2026: Claude Code

At the beginning of the year, I was mostly using Claude Code through the terminal both locally and on my remote devbox. At the time, Anthropic’s models were still seemingly the best for coding and Claude Code itself was the best harness for coding. I was still pretty hands-on in the development process at this time.

My normal flow looked something like this:

1. I would get a high-level plan on my own
1. I would use Claude Code to work out the technical and implementation details of the plan in a written Markdown document
1. I would review the written plan lightly, just to make sure it was touching the areas of the code I expected it to. I would not read it in detail, though
1. I would then keep this one orchestrator/planning session and have it create prompts for child sessions to do the work for a specific PR or stack of PRs
1. This session would code, test, and ask me to help manually test pieces before opening a PR. It would then ask on Slack for someone to review it and address feedback until it was approved

This process repeated until the plan was essentially complete and the project was done

## April/May: Slack and Codex Desktop

This was my main mode of operation until about April. Around this time, I started exploring two other avenues. The first was a long-lived agent running in my devbox that I could chat with through Slack, using Claude Code as its harness. The second was the Codex Desktop app. Both served different purposes.

At the time, I was still pretty hands-on in my development, so I mostly gave the Slack-based agent small tasks like bugs and small feature requests. I also used it for things like PR reviews and running automation so that my team could move faster. I wasn’t completely sold yet on just giving agents massive scope and was using it as essentially a glorified intern.

It was also around April or May that I started to explore the Codex Desktop app more. I had been chatting with friends both internally and externally who were raving about Codex Desktop, and I wanted to see why. I think the two things that stood out to me immediately were 1) the UX around seeing all my sessions in one place and 2) having a side panel to open a web browser or view documents. That was a big unlock. The other massive piece here was that the plan usage went a lot farther than the Anthropic models at the time. I think the GPT-5.5 series of models seemed very efficient and smart, at least when I was in the loop. I still used Codex much like I used Claude Code, though. I would start a planning session and then either spin off new sessions for each piece or continue in the current session. One thing I initially really enjoyed about Codex Desktop was its ability to create new sessions on its own or communicate between sessions. The agent-to-agent interactions were incredibly powerful for parallelizing more work.

This became my main mode of working for quite some time. However, the recurring issues I seemed to hit were:

- OpenAI models were lazier. They didn’t seem to want to actually do the work but loved to explain what they would do before they would do it and would require me to explicitly okay their work
- The other piece is that they seem to also overcomplicate engineering more often. They love edge cases, and if you leave them unattended they would seemingly add a bunch of unnecessary work

Both of these are not great for a fast-moving startup where you are trying to move as quickly as possible, and it was getting harder and harder for me to manage while also managing a team of engineers because it required so much hand-holding.

## Building my software factory

Over the last 3-5 months at work, I’ve pushed more code than ever while managing a team. In January, 88 of my PRs at HeyGen were merged. In November that number was 1,292, and in December it was 1,531. In the last eight full weeks of the year, I had a median of 364 of my PRs merged per week.

At HeyGen alone, 4,803 of my PRs were merged and I reviewed 20,118 PRs authored by others that ended up merging. My peak across GitHub was 122 of my PRs merged in a day, on November 16. All of these numbers include the work my agents have done through my account, not just the work I’ve done manually.

_PR counts as of 5:14 p.m. Pacific on December 31, 2026._

My current setup has continued to evolve. I would say this changes around every 3-4 months at the current rate.

My Slack-based agent handles pretty much all of my coding tasks. This came through a lot of improvements. For one, the models improved, which allowed me to give them more autonomy. I’ve also put in place more processes and rules to help tune the setup, like using Linear to track work, skills/rules for how to do certain workflows, etc. Over the last year, it went from a single agent/session to a more involved multi-agent/session setup.

At this moment, there are a total of 12 sessions with a few different roles:

- **Home:** the main agent that all messages funnel into. This agent is meant as an orchestrator/manager and should almost never do work.
- **PR reviewers:** a series of reviewers for different domains.
- **Domain experts:** handle work/tasks in different domains.

Home is the main one that interacts with others, but any session can communicate with another session/agent.

One thing I’ve explicitly avoided is having separate agents for planning, coding and testing. Outside of PR reviews, I want one agent to own a workstream end to end. This is how I operate as an engineer and how I think great engineers operate. The agent that planned and wrote the code has all the context to test it, figure out what went wrong and fix it without having to pass that context back and forth between sessions.

The other big piece here is that the agent lives in Slack. I can give it all the context I have and tag it into conversations I’m already having with my team, rather than having to recreate that context in a coding session.

I give them large projects/scopes of work. I tell Home what we need to work on, and it routes the work to the right specialist agent. We talk back and forth to gather context, and it pulls information from the docs I share. It writes up a planning document that I review to make sure it’s aligned with the direction.

Once I confirm the plan, the agent breaks up the work into Linear tickets and gets to work writing code. It tests the code manually via scripts or by running it end to end, pulling me in if it needs me to test something or answer questions. It then asks members of my team or their agents for reviews, gets feedback, iterates and gets the PR merged. It moves on to the next ticket and repeats this until the workstream is complete.

It often finds extra work along the way, but I tell it to add new tickets for that work and get the core work first. I often need to check in multiple times a day, or at least daily, to make sure it’s still on the right track. Work can easily slip off track and needs to be realigned. When the agents run into issues, they bring decisions to me.

Home is responsible for checking in on the work as it gets done and ensuring work is still moving.

Initially, I had an hourly update across all workstreams, but it was eating up tokens, so now I have a document for high-level status updates and periodically ask for it to be updated.

This allows me to spend more time on higher-level thinking and meetings while still getting engineering work done.

![My software factory: Home routes workstreams to domain experts, who plan, code, test, and merge with reviewer feedback.](./software-factory-boredhacking.png)

## My personal setup

I still use Codex Desktop manually and really enjoy using it for personal usage. This is mostly for exploratory work, analysis, writing documents, or things that I need to be more in the loop for. I spend quite a bit of time writing with Codex or talking with Codex to get work done in the desktop app, and the GUI is much better for this work.

My personal workflows have changed over the last year. Initially, I was using Claude Code and my own $200 plan to do side projects/work. Eventually, though, when I moved to Codex Desktop at work, I migrated to Codex Desktop at home as well and canceled my Claude subscription.

Codex and Dot are my two main drivers outside of work now. I have Codex constantly running on my personal computer without it ever sleeping. I initially would use remote sessions to interact with specific sessions while out and about or at work to keep my side projects moving along. I would occasionally use Claude Code via API pricing for specific things like creating videos when Opus 5.5 was brand new.

Instinct came out and I immediately was a big fan, but the more I used it, the less it impressed me. Initially, it answered quickly, and its integration with my email and other things was pretty smooth. It booked me a bunch of reservations on a trip to Europe, but I started to run into a bunch of issues with it recommending places that had been closed for years from old travel blogs. After it led me to three closed restaurants/bars in a week, I gave up on it.

Then, when Dot came out, it became my main way of interacting with Codex, including my local sessions. I now DM or text my dot throughout the day to do work or ask questions as needed. I think the fact that it’s not just a personal assistant but integrated so well into all of OpenAI, especially my Codex sessions, is really powerful and not something Instinct can easily do.

## What I’ve learned

These tools are supercharged by 10x engineers who can control them. However, they often are still “dumb.”

There’s also this recurring issue that agents find it very hard to take a step back and rethink. They are very one-track-minded. Often, on complex projects, I have to prompt them to take a step back and think holistically and be open to changing the design. Coding is still incredibly cheap and changing direction or design based on new facts or information is easier than ever before. You don’t need to lock yourself into so much technical debt because you can easily fix it before launch with agents.

That being said, there is still time associated with developing complex software. Not everything can be done in a day or even a week.

This year has taught me more than ever before that software engineering has not really changed much. It’s just the code writing that’s accelerated. But a lot of the old adages and essays from The Mythical Man-Month by Fred Brooks still apply. A lot of the best practices around software engineering still apply. To me, it’s still an antipattern to write massive PRs or massive stacks of PRs because agents can’t review a large PR well. They lose context much like humans. Similarly, a massive stack will take longer to merge with CI/CD than if you break it up into digestible chunks that merge together and are iterated on together.

## What will 2027 bring?

I think the “software factories” many have talked about in 2026 and I have set up for myself will become more commonplace as managed services. Either the big labs will offer them themselves or startups like Cognition and Factory will eat their lunch. More startups will hire fewer engineers initially, as finding product-market fit is a focus and prioritization game, not a people game.

I feel like I can do more in parallel, which is incredible, but single workstreams are slower than when I was at my peak AI usage. If you aren’t focused on the workstreams that are most important, they can very easily linger or take longer than you expect, and agents can overengineer things. So focus and priorities are still key here, in my opinion.
