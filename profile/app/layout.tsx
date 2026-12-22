import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "hamondev · HmnDev-Tech",
  description: "Android developer from Kazakhstan. Explore Shevery, Chronics, and other public projects.",
}

export const viewport: Viewport = { themeColor: "#fffaf1" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body id="top">{children}</body></html>
}
