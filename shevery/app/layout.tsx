import type { Metadata, Viewport } from "next"
import "./globals.css"

export const metadata: Metadata = {
  icons: { icon: `${process.env.BASE_PATH || ""}/shevery-icon.webp` },
  title: "Shevery · A Shizuku fork for Android",
  description: "Manage Shizuku app access, install ADB modules, and run shell commands with Shevery.",
}

export const viewport: Viewport = { themeColor: "#171720" }

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body id="top">{children}</body></html>
}
