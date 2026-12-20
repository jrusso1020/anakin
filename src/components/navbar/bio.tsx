import { LocationIcon } from "../icons"
import SocialLinks from "./socialLinks"
import { Avatar } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"

const Bio = () => {
  const author = "James Russo"
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-6">
        <div className="flex flex-col items-center text-center space-y-5">
          {/* Avatar */}
          <Avatar className="h-24 w-24 ring-2 ring-border transition-all hover:ring-primary/50 overflow-hidden">
            <div className="w-full h-full flex items-center justify-center">
              <img
                src="/images/profile-pic.png"
                sizes="96px"
                srcSet="/images/profile-96.webp 96w, /images/profile-192.webp 192w"
                loading="lazy"
                alt="James Russo"
                width={96}
                height={96}
                className="h-full w-full object-cover object-center"
              />
            </div>
          </Avatar>

          {/* Bio Info */}
          <div className="space-y-2">
            <h3 className="text-xl font-semibold text-foreground">{author}</h3>
            <p className="text-base font-medium text-muted-foreground">
              Engineering Lead at HeyGen
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Building tools for programmable video creation.
              <br />
              <a
                className="text-primary font-medium"
                href="https://github.com/heygen-com/hyperframes"
                target="_blank"
                rel="noopener noreferrer"
              >
                Focused on HyperFrames.
              </a>
            </p>
          </div>

          {/* Social Links */}
          <div className="grid grid-cols-1 gap-3 w-full">
            <div className="flex items-center justify-center text-sm text-muted-foreground">
              <LocationIcon />
              <span>San Francisco, CA</span>
            </div>

            <SocialLinks />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default Bio
