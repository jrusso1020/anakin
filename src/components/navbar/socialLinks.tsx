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
  <div className="profiles">
    {profiles.map(({ label, href, Icon }) => (
      <a
        key={href}
        href={href}
        aria-label={label}
        title={label}
        target="_blank"
        rel="noopener noreferrer"
      >
        <Icon aria-hidden="true" className="size-4 lg:size-5" />
        <span>{Icon === XIcon ? "@Rames_Jusso" : label}</span>
      </a>
    ))}
  </div>
)

export default SocialLinks
