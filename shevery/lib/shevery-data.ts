export const repository = "https://github.com/HmnDev-Tech/shevery"
export const release = {
  version: "15.0.r1102",
  date: "2026-11-27",
  href: `${repository}/releases/tag/15.0.r1102`,
}

export const screenshots = [
  { id: "main", label: "Overview", alt: "Shevery dashboard with server status and app authorization" },
  { id: "comput", label: "Comput", alt: "Comput console in Shevery" },
  { id: "modules", label: "Modules", alt: "Installed ADB modules and their controls in Shevery" },
  { id: "settings", label: "Settings", alt: "Shevery settings screen" },
]

export const guides = [
  { label: "ADB modules", file: "adb-modules-guide.md" },
  { label: "Comput", file: "comput-agent.md" },
  { label: "Device Owner", file: "device-owner.md" },
  { label: "Compatibility stubs", file: "stealth-and-stubs.md" },
]

export const setup = [
  { title: "Wireless debugging", text: "On Android 11 or later, enable Wireless debugging in Developer options and follow the pairing instructions in Shevery." },
  { title: "ADB from a computer", text: "For older Android versions or devices without Wireless debugging, connect by USB and follow the ADB startup instructions shown in the app." },
  { title: "Root", text: "If your device already has root access, start the service from the app and approve the root request." },
]
