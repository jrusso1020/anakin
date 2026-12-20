import Sidebar from "./sidebar"
import MobileNavbar from "./mobileNavbar"

interface Props {
  pathname: string
}

const Navbar = ({ pathname }: Props) => (
  <div>
    <Sidebar pathname={pathname} />
    <MobileNavbar pathname={pathname} />
  </div>
)

export default Navbar
