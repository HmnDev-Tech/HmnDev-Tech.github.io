export const socials = [
  { label: "GitHub", href: "https://github.com/HmnDev-Tech" },
  { label: "Telegram", href: "https://t.me/hmndevtech" },
  { label: "Reddit", href: "https://www.reddit.com/u/HamonTech_official" },
  { label: "X", href: "https://x.com/hamon73507" },
]

export const projects = [
  { name: "Chronics", mark: "◷", group: "Apps", description: "A local Android notification archive with full-text search, filters and export." },
  { name: "folio-reader", mark: "▤", group: "Apps", description: "An Android reader for Markdown files." },
  { name: "Obtainmond", mark: "↓", group: "Tools", description: "Get Android app updates directly from their sources." },
  { name: "BLE-Droid", mark: "ᛒ", group: "Tools", description: "Explore Bluetooth Low Energy devices from Android." },
  { name: "ShizuConfigs", mark: "⌘", group: "Tools", description: "A Shevery module for monitoring and creating configuration files." },
  { name: "Shevery-API", mark: "{}", group: "Tools", description: "The public API repository for Shevery." },
]

export const techStack = [
  {
    language: "Kotlin",
    description: "My primary language for Android development. I use Jetpack Compose for the Shevery manager, the Chronics notification journal, and the BLE-Droid interface.",
    sources: [
      { label: "Shevery", path: "shevery/tree/main/manager" },
      { label: "Chronics", path: "chronics/tree/main/app" },
      { label: "BLE-Droid", path: "BLE-Droid/tree/main/app" },
    ],
  },
  {
    language: "Java",
    description: "I use Java in Shevery-API for the client library that Android apps use to connect to the Shevery service.",
    sources: [{ label: "Shevery-API", path: "Shevery-API/tree/main/api" }],
  },
  {
    language: "Rust",
    description: "In Folio Reader, a Rust parser extracts headings and equations from Markdown. The Android app calls the parser through JNI.",
    sources: [{ label: "Folio Reader", path: "folio-reader/tree/main/rust-core" }],
  },
  {
    language: "TypeScript",
    description: "The profile and Shevery websites use TypeScript with React and Next.js.",
    sources: [{ label: "Website source", path: "HmnDev-Tech.github.io" }],
  },
  {
    language: "JavaScript",
    description: "I use JavaScript for the browser interfaces shipped with the ShizuConfigs and How-App-Coded modules.",
    sources: [
      { label: "ShizuConfigs", path: "ShizuConfigs/tree/main/webui" },
      { label: "How-App-Coded", path: "How-App-Coded/tree/main/webui" },
    ],
  },
  {
    language: "Shell",
    description: "ShizuConfigs and How-App-Coded use shell scripts for actions launched from the Shevery module manager.",
    sources: [
      { label: "ShizuConfigs action", path: "ShizuConfigs/blob/main/action.sh" },
      { label: "How-App-Coded action", path: "How-App-Coded/blob/main/action.sh" },
    ],
  },
  {
    language: "Go",
    description: "Shevery uses Go to automate issue triage on GitHub.",
    sources: [{ label: "Shevery triage tool", path: "shevery/tree/main/.github/actions/ai-triage-bot" }],
  },
]
