import type { ReactNode } from "react"
import "./globals.css"
import Navigation from "@/components/navigation"

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ru" className="dark">
      <body>
        <Navigation />
        {children}
      </body>
    </html>
  )
}


