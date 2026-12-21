export const hyperframesDescription =
  "An open-source code-to-video framework with an editor and a renderer."

// Newest public releases first. A pin stays in its original year.
export const archive = [
  {
    year: 2026,
    projects: [
      {
        name: "Rattle Pack",
        description:
          "Six experimental libraries for Rattle, from HTTP to property testing.",
        href: "https://github.com/jrusso1020/rattle-pack",
        action: "See the code",
      },
      {
        name: "TokSlop",
        description: "An experiment in generating a video feed as you watch.",
        href: "https://tokslop.app/",
        action: "Visit site",
      },
      {
        name: "EarBrief",
        description: "A weekday audio briefing on tech and AI.",
        href: "#earbrief",
        action: "Back to feature",
      },
      {
        name: "HyperFrames Stories",
        description:
          "An experiment that turns a question into a series of animated chapters.",
        href: "https://llm-stories-hyperframes.vercel.app/",
        action: "Visit site",
      },
      {
        name: "HyperFrames",
        description: hyperframesDescription,
        href: "#hyperframes",
        action: "Back to feature",
      },
      {
        name: "Video Understand Skills",
        description: "Tools for coding agents to watch and transcribe video.",
        href: "https://github.com/jrusso1020/video-understand-skills",
        action: "See the code",
      },
    ],
  },
  {
    year: 2022,
    projects: [
      {
        name: "us-taxes",
        description:
          "A progressive tax calculator I pulled out of a stock options project.",
        href: "/calculating-progressive-income-taxes/",
        action: "Read the post",
      },
    ],
  },
  {
    year: 2020,
    projects: [
      {
        name: "Quick API",
        description: "An Elixir library for building REST clients.",
        href: "https://hex.pm/packages/quick_api",
        action: "View package",
      },
      {
        name: "alpaca_elixir",
        description:
          "I learned how to ship an Elixir package by writing a client for Alpaca’s trading API.",
        href: "/starting-a-new-elixir-project/",
        action: "Read the post",
      },
    ],
  },
  {
    year: 2019,
    projects: [
      {
        name: "Bored Hacking",
        description:
          "This blog. My first post explains why I wanted to write about what I build.",
        href: "/hello-world/",
        action: "Read Hello World",
      },
    ],
  },
]

export const projectId = (name: string) =>
  "project-" + name.toLowerCase().replace(/[^a-z0-9]+/g, "-")
