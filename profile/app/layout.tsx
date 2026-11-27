import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "hamondev · HmnDev-Tech",
  description: "Android developer from Kazakhstan. Explore Shevery, Chronics, and other public projects.",
}

export const viewport: Viewport = { themeColor: "#f7f6ef" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>
}
