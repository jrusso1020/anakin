import React, { useRef } from "react"
import { ArrowUpRight, ArrowUp, Star } from "lucide-react"

import { EarBriefSample, ProjectVideo } from "@/components/projectMedia"

import { archive, projectId } from "@/lib/projects"

const studio = "https://hyperframes.studio/"
const source = "https://github.com/heygen-com/hyperframes"

function ProjectLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  return (
    <a className="project-link" href={href}>
      {children}
      <ArrowUpRight className="size-[1.15em]" aria-hidden="true" />
    </a>
  )
}

function Projects() {
  const activePlayer = useRef<HTMLMediaElement | null>(null)

  function handlePlay(event: React.SyntheticEvent) {
    const player = event.target
    if (!(player instanceof HTMLMediaElement)) return
    if (activePlayer.current !== player) activePlayer.current?.pause()
    activePlayer.current = player
  }

  return (
    <div className="projects">
      <h1>Projects</h1>
      <p className="project-intro">
        What I build at HeyGen and what I hack on after hours.
      </p>

      <section
        aria-label="Featured projects"
        onPlayCapture={handlePlay}
        className="featured"
      >
        <article id="hyperframes" className="feature">
          <div>
            <h2 className="feature-name">
              HyperFrames <span className="at-company">at HeyGen</span>
            </h2>
            <p className="feature-note">
              I lead the team building HyperFrames, an open-source code-to-video
              framework. You can write a scene in HTML, fine-tune it in the
              visual editor, and use the renderer to export an MP4.
            </p>
            <p className="milestone">
              <Star aria-hidden="true" size={18} />
              100k+ GitHub stars
            </p>
            <div className="feature-actions">
              <ProjectLink href={studio}>Try Studio</ProjectLink>
              <ProjectLink href={source}>See the code</ProjectLink>
            </div>
          </div>
          <ProjectVideo project="hyperframes" />
        </article>
        <article id="earbrief" className="feature">
          <div>
            <h2 className="feature-name">EarBrief</h2>
            <p className="feature-note">
              My newsletters kept piling up. I built a way to listen to them on
              my morning walk. I made the launch film with{" "}
              <a href="#hyperframes">HyperFrames</a>.
            </p>
            <div className="feature-actions">
              <EarBriefSample className="project-link" />
              <ProjectLink href="https://earbrief.com/">
                Visit EarBrief
              </ProjectLink>
            </div>
          </div>
          <ProjectVideo project="earbrief" />
        </article>
      </section>

      <section className="history" aria-labelledby="all-projects">
        <h2 id="all-projects" className="section-title">
          All projects
        </h2>
        {archive.map(({ year, projects }) => (
          <div key={year} className="mt-5">
            <h3 className="year">{year}</h3>
            <ul className="releases">
              {projects.map(({ name, description, href, action }) => {
                const Icon = href.startsWith("#") ? ArrowUp : ArrowUpRight
                return (
                  <li key={name} id={projectId(name)}>
                    <a
                      href={href}
                      className="group grid items-baseline gap-x-6 gap-y-1 py-3 md:grid-cols-[1fr_2fr_9rem] lg:grid-cols-[1fr_1.6fr_8rem] xl:grid-cols-[1fr_2.6fr_9rem]"
                    >
                      <span className="font-semibold 2xl:text-lg">{name}</span>
                      <span className="release-note">{description}</span>
                      <span className="project-link">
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
  )
}

export default Projects
