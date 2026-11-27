import { Screenshots } from "../components/shevery-interactive"
import { guides, release, repository, setup } from "../lib/shevery-data"

export default function SheveryHomePage() {
  const basePath = process.env.BASE_PATH || ""

  return (
    <div className="shell" id="top">
      <a href="#content" className="skip">Skip to content</a>
      <header className="topbar">
        <a href="#top" className="brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={`${basePath}/shevery-icon.webp`} width="36" height="36" alt="" />
          Shevery
        </a>
        <nav aria-label="Main navigation">
          <a href="#features">Features</a>
          <a href="#setup">Setup</a>
          <a href="#docs">Docs</a>
        </nav>
        <a href={repository} className="github">GitHub</a>
      </header>
      <main id="content">
        <section className="hero" aria-labelledby="hero">
          <div className="intro">
            <p className="label">A Shizuku fork for Android</p>
            <h1 id="hero">Shevery<span>.</span></h1>
            <p className="summary">Manage which apps can use Shizuku, install ADB modules, and run shell commands from a single Android app.</p>
            <div className="actions">
              <a href={`${repository}/releases/latest`} className="button primary">Download on GitHub</a>
              <a href="#setup" className="button outline">Setup guide</a>
            </div>
            <p className="release"><a href={release.href}>{release.version}</a><span aria-hidden="true">·</span><time dateTime={release.date}>Nov 27, 2026</time></p>
          </div>
          <Screenshots basePath={basePath} />
        </section>

        <section className="section" id="features">
          <h2>What you can do</h2>
          <div className="features">
            <article className="permissions">
              <span aria-hidden="true" className="mark">◇</span>
              <h3>Manage app access</h3>
              <p>Review app authorizations and control which apps can use Shizuku.</p>
            </article>
            <article className="modules">
              <span aria-hidden="true" className="mark">▤</span>
              <h3>Run ADB modules</h3>
              <p>Install modules from ZIP files or the catalog, then manage their actions and review run logs.</p>
            </article>
            <article className="comput">
              <span aria-hidden="true" className="mark">›_</span>
              <h3>Work in Comput</h3>
              <p>Run shell commands and reuse macros in the built-in console.</p>
            </article>
          </div>
          <div className="feature-notes">
            <p><strong>Device Owner.</strong> Delegate selected device-management permissions to apps and transfer ownership from the manager.</p>
            <p><strong>Device lock.</strong> Require biometrics or your device PIN, pattern, or password for selected actions.</p>
          </div>
        </section>

        <section className="section service" aria-labelledby="service">
          <div>
            <h2 id="service">How the service works</h2>
            <p>Shevery starts a Shizuku service through ADB or root. An app that supports Shizuku requests access from the manager. Once approved, it can make supported Android system calls through that service.</p>
          </div>
          <ol className="service-flow">
            <li><strong>Start the service</strong><span>Use wireless debugging, USB ADB, or root.</span></li>
            <li><strong>Approve an app</strong><span>Review its request in Shevery. You can revoke access from the manager.</span></li>
            <li><strong>Use it in the app</strong><span>Return to the app and use the feature that requested Shizuku.</span></li>
          </ol>
        </section>

        <section className="section workflows" aria-labelledby="workflows">
          <h2 id="workflows">Modules and shell</h2>
          <div className="workflow-grid">
            <article>
              <h3>ADB modules</h3>
              <p>A module is a ZIP with metadata and scripts. You can trigger its action from the manager and read the output in the run log. Background services depend on the module’s access policy and the background-actions setting.</p>
              <a href={`${repository}/blob/main/docs/adb-modules-guide.md`}>Read the module guide</a>
            </article>
            <article>
              <h3>Comput</h3>
              <p>Use the console for one-off shell commands or save repeated commands as macros. The optional Comput agent can plan shell and module steps. Its Secure mode asks for approval before each step.</p>
              <a href={`${repository}/blob/main/docs/comput-agent.md`}>Read the Comput guide</a>
            </article>
          </div>
        </section>

        <section className="section setup" id="setup">
          <div>
            <h2>Get started</h2>
            <p>Install the APK from GitHub, then choose how to start the service on your device.</p>
            <p>Shevery can coexist with Shizuku. For apps that need the legacy provider, remove Shizuku before enabling compatibility stubs.</p>
          </div>
          <div className="accordions">
            {setup.map(({ title, text }, index) => (
              <details key={title} open={index === 0}>
                <summary>{title}</summary>
                <p>{text}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section faq" aria-labelledby="faq">
          <h2 id="faq">Common questions</h2>
          <div className="accordions">
            <details><summary>Do I need root?</summary><p>You can start the service through ADB. Features that require root depend on how the service was started.</p></details>
            <details><summary>Can I install Magisk modules?</summary><p>Shevery’s module runner is for ADB modules. It runs scripts through the active service and has no Magisk or KernelSU mount hooks.</p></details>
            <details><summary>Where are the development builds?</summary><p>Build artifacts are on <a href={`${repository}/actions/workflows/apk-build.yml`}>GitHub Actions</a>. For the regular download, use the Releases page.</p></details>
          </div>
        </section>

        <section className="section docs" id="docs">
          <h2>Documentation</h2>
          <div className="doc-links">
            {guides.map(({ label, file }) => (
              <a key={file} className="button outline" href={`${repository}/blob/main/docs/${file}`}>{label}</a>
            ))}
            <a className="button outline" href={`${repository}/wiki`}>Wiki</a>
          </div>
        </section>
      </main>
      <footer>
        <a href="/">HmnDev-Tech</a>
        <div><a href="https://github.com/RikkaApps/Shizuku">Upstream Shizuku</a><a href={`${repository}/issues`}>Report an issue</a></div>
      </footer>
    </div>
  )
}
