import { Palette, Projects } from "../components/interactive"
import { socials, techStack } from "../lib/profile"

export default function Home() {
  return (
    <div className="shell" id="top">
      <a href="#content" className="skip">Skip to content</a>
      <header className="topbar">
        <a href="#top" className="wordmark"><span aria-hidden="true">✳</span> HmnDev-Tech</a>
        <nav aria-label="Main navigation">
          <a href="#development">Development</a>
          <a href="#tech-stack">Tech stack</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
        <Palette />
      </header>

      <main id="content">
        <section className="hero" aria-labelledby="intro">
          <div className="intro">
            <p className="label">Android developer</p>
            <h1 id="intro">hamondev<span>.</span></h1>
            <p className="summary">I build Android apps and tools, from a Markdown reader to a Shizuku fork.</p>
            <a className="button primary" href="#projects">Explore projects</a>
          </div>
          <div className="portrait">
            <svg viewBox="0 0 400 400" aria-hidden="true" className="portrait-shape">
              <path d="M200 17C248 17 251 65 282 75C313 86 355 61 378 104C402 146 360 170 360 200C360 230 401 254 378 296C355 339 313 314 282 325C251 335 248 383 200 383C152 383 149 335 118 325C87 314 45 339 22 296C-2 254 40 230 40 200C40 170-1 146 22 104C45 61 87 86 118 75C149 65 152 17 200 17Z" />
            </svg>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/avatar.webp" alt="hamondev’s GitHub avatar" width="480" height="480" fetchPriority="high" />
            <span className="sparkle" aria-hidden="true">✦</span>
          </div>
        </section>

        <div className="highlights">
          <section className="featured" aria-labelledby="featured">
            <div>
              <p className="label">Featured project</p>
              <h2 id="featured">Shevery</h2>
              <p>A Shizuku fork for managing app permissions and running ADB modules on Android.</p>
              <a className="button dark" href="/shevery/">Visit Shevery</a>
            </div>
            <svg viewBox="0 0 160 160" aria-hidden="true" className="feature-shape">
              <rect x="28" y="28" width="104" height="104" rx="29" transform="rotate(-13 80 80)" />
              <path d="m57 62 19 18-19 18m29 0h20" />
            </svg>
          </section>
          <figure className="location">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/kazakhstan.svg" width="320" height="180" alt="" />
            <figcaption><span className="label">Based in</span><strong>Kazakhstan</strong></figcaption>
          </figure>
        </div>

        <section className="development" aria-labelledby="development">
          <h2 id="development">What I develop</h2>
          <div>
            <p>I build Android apps in Kotlin and Jetpack Compose. On Shevery I work on the manager and the screens people use to authorize apps, run ADB modules, and work in the shell.</p>
            <p>I also build apps for everyday jobs on a phone, like finding a dismissed notification or reading a Markdown document with equations.</p>
          </div>
        </section>

        <section className="stack-section" id="tech-stack" aria-labelledby="stack-heading">
          <h2 id="stack-heading">Tech stack</h2>
          <div className="stack-list">
            {techStack.map(({ language, description, sources }) => (
              <article className="stack-row" key={language}>
                <h3>{language}</h3>
                <div>
                  <p>{description}</p>
                  <ul className="stack-sources">
                    {sources.map(({ label, path }) => (
                      <li key={path}><a href={`https://github.com/HmnDev-Tech/${path}`}>{label}</a></li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="project-stories" aria-labelledby="apps-in-depth">
          <h2 id="apps-in-depth">Two apps, up close</h2>
          <article className="story">
            <span className="story-symbol" aria-hidden="true">◷</span>
            <div>
              <h3>Chronics</h3>
              <p>Android notifications disappear from the shade. Chronics keeps a separate, searchable journal on your phone. You can filter by app or keyword, pin entries, and export the archive as text or JSON.</p>
              <p>Capture, search, and export work offline. The app can also mask common sensitive patterns, including one-time codes.</p>
              <a href="https://github.com/HmnDev-Tech/chronics">Chronics source and releases</a>
            </div>
          </article>
          <article className="story">
            <span className="story-symbol" aria-hidden="true">▤</span>
            <div>
              <h3>Folio Reader</h3>
              <p>Open Markdown from Android’s file picker and read by page or by scrolling. A Rust parser builds the table of contents and indexes equations. KaTeX handles the math rendering.</p>
              <p>The reader lets you adjust type size and line spacing, jump between headings, and copy the LaTeX source of an equation.</p>
              <a href="https://github.com/HmnDev-Tech/folio-reader">Folio Reader source</a>
            </div>
          </article>
        </section>

        <section className="work" id="projects">
          <h2>Projects</h2>
          <Projects />
        </section>
      </main>

      <footer id="contact">
        <div><h2>Contact</h2><p>For a bug or feature request, open an issue in the relevant project.</p></div>
        <nav aria-label="Social profiles">{socials.map((social) => <a key={social.label} className="button" href={social.href}>{social.label}</a>)}</nav>
      </footer>
    </div>
  )
}
