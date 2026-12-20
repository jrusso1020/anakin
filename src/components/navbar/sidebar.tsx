import Bio from "./bio"
import DesktopNavbar from "./desktopNavbar"

interface Props {
  pathname: string
}

const Sidebar = ({ pathname }: Props) => (
  <div className="hidden lg:block fixed top-8 left-8 w-80 z-50 max-h-[calc(100dvh-2.5rem)] overflow-y-auto">
    <div className="space-y-6">
      <Bio />
      <DesktopNavbar pathname={pathname} />
    </div>
  </div>
)

export default Sidebar
