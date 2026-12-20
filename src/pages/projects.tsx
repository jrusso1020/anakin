import React, { useRef } from "react"
import { ArrowUpRight, ArrowUp, Star } from "lucide-react"

import Layout from "@/components/layout"
import { EarBriefSample, ProjectVideo } from "@/components/projectMedia"
import SEO from "@/components/seo"

const studio = "https://hyperframes.studio/"
const source = "https://github.com/heygen-com/hyperframes"

// Newest public releases first. A pin stays in its original year.
const archive = [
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
        description: "An open-source video editor we built at HeyGen.",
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

const linkStyle =
  "inline-flex cursor-pointer min-h-10 items-center gap-1 font-semibold text-teal-700 dark:text-primary hover:underline underline-offset-4"
const headingStyle =
  "text-3xl sm:text-4xl lg:text-3xl xl:text-[clamp(2.25rem,3vw,3.125rem)] font-bold tracking-tight leading-tight"
const featureStyle =
  "grid items-start gap-4 py-7 md:grid-cols-[0.9fr_1.1fr] md:gap-7 lg:grid-cols-[1fr_1fr] xl:grid-cols-[0.9fr_1.1fr] 2xl:gap-12 scroll-mt-24 lg:scroll-mt-0"
const noteStyle =
  "mt-3 text-base leading-relaxed text-foreground/75 xl:text-lg 2xl:text-xl 2xl:leading-normal"
const actionsStyle =
  "mt-3 flex flex-wrap gap-x-5 gap-y-1 xl:text-lg 2xl:gap-x-10 2xl:text-xl"

function ProjectLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className={linkStyle} href={href}>
      {children}
      <ArrowUpRight className="size-[1.15em]" aria-hidden="true" />
    </a>
  )
}

function Projects({ location }: { location: Location }) {
  const activePlayer = useRef<HTMLMediaElement | null>(null)

  function handlePlay(event: React.SyntheticEvent) {
    const player = event.target
    if (!(player instanceof HTMLMediaElement)) return
    if (activePlayer.current !== player) activePlayer.current?.pause()
    activePlayer.current = player
  }

  return (
    <Layout location={location} wide>
      <div className="[&_a:focus-visible]:outline-2 [&_a:focus-visible]:outline-offset-4 [&_a:focus-visible]:outline-current">
        <h1 className="text-3xl font-bold tracking-tight md:text-4xl 2xl:text-[2.5rem]">
          Project notes
        </h1>
        <p className="mt-2 mb-1 text-lg md:mb-4 text-foreground/70 2xl:text-xl">
          Things I’m building, exploring, and learning from along the way.
        </p>

        <section
          aria-label="Featured projects"
          onPlayCapture={handlePlay}
          className="divide-y divide-border border-b border-border"
        >
          <article id="hyperframes" className={featureStyle}>
            <div>
              <h2 className={headingStyle}>
                HyperFrames{" "}
                <span className="inline-block text-lg font-medium tracking-normal text-foreground/65 2xl:text-2xl">
                  at HeyGen
                </span>
              </h2>
              <p className={noteStyle}>
                I lead the team behind this open-source video editor. One thing
                I worked on was{" "}
                <a
                  href={source + "/pull/7379"}
                  className="underline decoration-foreground/40 underline-offset-4 hover:decoration-current"
                >
                  keeping the preview sharp
                </a>{" "}
                as you scrub through a video.
              </p>
              <p className="mt-4 flex items-center gap-3 font-semibold sm:text-lg 2xl:text-xl">
                <Star aria-hidden="true" strokeWidth={1.7} />
                100k+ GitHub stars
              </p>
              <div className={actionsStyle}>
                <ProjectLink href={studio}>Try Studio</ProjectLink>
                <ProjectLink href={source}>See the code</ProjectLink>
              </div>
            </div>
            <ProjectVideo project="hyperframes" />
          </article>
          <article id="earbrief" className={featureStyle}>
            <div>
              <h2 className={headingStyle}>EarBrief</h2>
              <p className={noteStyle}>
                My newsletters kept piling up. I built a way to listen to them
                on my morning walk. I made the launch film with HyperFrames.
              </p>
              <div className={actionsStyle}>
                <EarBriefSample className={linkStyle} />
                <ProjectLink href="https://earbrief.com/">
                  Visit EarBrief
                </ProjectLink>
              </div>
            </div>
            <ProjectVideo project="earbrief" />
          </article>
        </section>

        <section className="pt-6" aria-labelledby="all-projects">
          <h2
            id="all-projects"
            className="text-2xl font-bold tracking-tight 2xl:text-[1.625rem]"
          >
            All projects
          </h2>
          {archive.map(({ year, projects }) => (
            <div key={year} className="mt-5">
              <h3 className="mb-1 font-mono text-sm font-medium text-foreground/65">
                {year}
              </h3>
              <ul className="divide-y divide-border">
                {projects.map(({ name, description, href, action }) => {
                  const Icon = href.startsWith("#") ? ArrowUp : ArrowUpRight
                  return (
                    <li key={name}>
                      <a
                        href={href}
                        className="group grid items-baseline gap-x-6 gap-y-1 py-3 md:grid-cols-[1fr_2fr_9rem] lg:grid-cols-[1fr_1.6fr_8rem] xl:grid-cols-[1fr_2.6fr_9rem]"
                      >
                        <span className="font-semibold 2xl:text-lg">
                          {name}
                        </span>
                        <span className="text-foreground/75">
                          {description}
                        </span>
                        <span className="inline-flex items-center gap-1 font-semibold text-teal-700 dark:text-primary group-hover:underline underline-offset-4 md:justify-self-end">
                          {action}
                          <Icon aria-hidden="true" className="size-4" />
                        </span>
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </section>
      </div>
    </Layout>
  )
}

export const Head = () => (
  <SEO
    title="Projects"
    pathname="/projects/"
    description="Explore James Russo’s work on HyperFrames at HeyGen, EarBrief, open-source tools, and side projects going back to 2019."
  />
)

export default Projects
