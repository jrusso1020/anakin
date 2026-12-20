import React from "react"
import { Link } from "gatsby"
import { cn } from "@/lib/utils"

const sections = [
  { to: "/", label: "Blog" },
  { to: "/projects/", label: "Projects" },
  { to: "/about/", label: "About" },
  { to: "/tags/", label: "Tags" },
]

interface Props {
  pathname: string
  onNavigate?: () => void
}

const NavLinks = ({ pathname, onNavigate }: Props) => {
  const section = pathname.split("/")[1]
  const current =
    sections.find(({ to }) => to === `/${section}/`) ?? sections[0]

  return (
    <ul className="space-y-1">
      {sections.map(({ to, label }) => (
        <li key={to}>
          <Link
            to={to}
            onClick={onNavigate}
            className={cn(
              "block rounded-md px-4 py-2.5 text-sm font-medium transition-colors",
              "hover:bg-accent hover:text-accent-foreground",
              "focus-visible:outline-2 focus-visible:outline-offset-2",
              current.to === to
                ? "border-l-2 border-primary bg-primary/10 text-teal-800 dark:text-primary"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {label}
          </Link>
        </li>
      ))}
    </ul>
  )
}

export default NavLinks
