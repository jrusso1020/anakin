import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "../theme-toggle"
import NavLinks from "./navLinks"

interface Props {
  pathname: string
}

const DesktopNavbar = ({ pathname }: Props) => {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-4">
        <nav>
          <NavLinks pathname={pathname} />

          <div className="mt-4 pt-4 border-t border-border flex justify-center">
            <ThemeToggle />
          </div>
        </nav>
      </CardContent>
    </Card>
  )
}

export default DesktopNavbar
