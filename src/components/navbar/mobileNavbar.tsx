import { HamburgerIcon } from "../icons"
import SocialLinks from "./socialLinks"
import NavLinks from "./navLinks"
import { Card, CardContent } from "@/components/ui/card"
import { Avatar } from "@/components/ui/avatar"
import { ThemeToggle } from "../theme-toggle"

interface Props {
  pathname: string
}

const MobileNavbar = ({ pathname }: Props) => {
  return (
    <div className="block lg:hidden">
      {/* Mobile Header */}
      <div className="fixed top-4 right-4 z-50 flex items-center space-x-2">
        <Card
          data-mobile-theme
          className="border-border bg-card transition-all duration-300"
        >
          <CardContent className="p-3">
            <ThemeToggle />
          </CardContent>
        </Card>

        <Card className="border-border bg-card">
          <CardContent className="p-3">
            <button
              aria-controls="mobile-menu"
              className="p-2 rounded-lg hover:bg-accent transition-colors"
              aria-label="Toggle navigation"
              aria-expanded="false"
            >
              <HamburgerIcon className="h-6 w-6" />
            </button>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Navigation Overlay */}
      <div hidden id="mobile-menu">
        {/* Backdrop */}
        <div
          className="fixed inset-0 bg-background/80 backdrop-blur-xs z-40 animate-fade-in-up-fast"
          data-backdrop
          role="button"
          tabIndex={0}
          aria-label="Close navigation"
        />

        {/* Navigation Panel */}
        <div className="fixed inset-x-4 top-28 bottom-4 z-50 animate-fade-in-up overflow-y-auto">
          <div className="space-y-4">
            {/* Navigation Links */}
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <nav>
                  <NavLinks pathname={pathname} />
                </nav>
              </CardContent>
            </Card>

            {/* Compact Bio */}
            <Card className="border-border bg-card">
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16 ring-2 ring-border shrink-0">
                    <img
                      src="/images/profile-pic.png"
                      sizes="64px"
                      srcSet="/images/profile-64.webp 64w, /images/profile-128.webp 128w"
                      loading="lazy"
                      alt="James Russo"
                      width={64}
                      height={64}
                      className="h-full w-full object-cover object-center"
                    />
                  </Avatar>

                  <div className="min-w-0 flex-1">
                    <h3 className="text-lg font-semibold text-foreground truncate">
                      James Russo
                    </h3>
                    <p className="text-sm text-muted-foreground font-medium">
                      Software Engineer
                    </p>
                    <SocialLinks />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

export default MobileNavbar
