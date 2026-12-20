import React from "react"
import { GithubIcon, LinkedInIcon, XIcon } from "../icons"

const profiles = [
  { label: "GitHub", href: "https://github.com/jrusso1020", Icon: GithubIcon },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/james-russo-56026897/",
    Icon: LinkedInIcon,
  },
  { label: "X (@Rames_Jusso)", href: "https://x.com/Rames_Jusso", Icon: XIcon },
]

const SocialLinks = () => (
  <div className="flex flex-wrap items-center gap-2 mt-2 lg:mt-0 lg:justify-center lg:gap-4">
    {profiles.map(({ label, href, Icon }) => (
      <a
        key={href}
        href={href}
        aria-label={label}
        title={label}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-8 min-w-8 items-center justify-center gap-2 rounded-sm text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"
      >
        <Icon aria-hidden="true" className="size-4 lg:size-5" />
        {Icon !== XIcon && <span className="hidden lg:inline">{label}</span>}
      </a>
    ))}
  </div>
)

export default SocialLinks
