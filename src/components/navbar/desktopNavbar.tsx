import React from "react"
import { Card, CardContent } from "@/components/ui/card"
import { ThemeToggle } from "../theme-toggle"
import NavLinks from "./navLinks"

interface Props {
  location: Location
}

const DesktopNavbar = ({ location }: Props) => {
  return (
    <Card className="border-border bg-card">
      <CardContent className="p-4">
        <nav>
          <NavLinks pathname={location.pathname} />

          <div className="mt-4 pt-4 border-t border-border flex justify-center">
            <ThemeToggle />
          </div>
        </nav>
      </CardContent>
    </Card>
  )
}

export default DesktopNavbar
