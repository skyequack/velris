export default function Home() {
  return (
    <div className="hide-scrollbar h-screen snap-y snap-mandatory overflow-y-scroll">
      <header className="fixed top-0 z-10 w-full border-b border-foreground/10 bg-background/95 py-4 backdrop-blur-sm">
        <div className="container flex items-center justify-between gap-6">
          <div className="text-lg font-semibold tracking-tight">Velris</div>
          <nav className="hidden items-center gap-8 text-sm md:flex">
            <a className="focus-ring" href="/services">
              Services
            </a>
            <a className="focus-ring" href="/process">
              Operating model
            </a>
            <a className="focus-ring" href="/standards">
              Professional standards
            </a>
            <a className="focus-ring" href="/contact">
              Engagement
            </a>
          </nav>
          <a className="btn btn-primary focus-ring text-sm" href="/contact">
            Start an engagement
          </a>
        </div>
      </header>

      <main>
        <section className="flex min-h-screen snap-start items-center">
          <div className="container">
            <div className="mx-auto max-w-4xl text-center">
              <p className="eyebrow">No chaos. No surprises. No excuses.</p>
              <h1 className="mt-6 text-5xl font-semibold leading-[1.1] tracking-tight md:text-6xl">
                Creative execution that doesn't fall apart halfway through.
              </h1>
              <p className="mx-auto mt-8 max-w-2xl text-lg opacity-80">
                Velris delivers production, marketing, and digital work the way it
                should be: scoped, scheduled, and delivered without drama.
              </p>
              <div className="mt-10 flex flex-wrap justify-center gap-4">
                <a className="btn btn-primary focus-ring" href="/contact">
                  Request a scope call
                </a>
                <a className="btn btn-secondary focus-ring" href="/services">
                  View what we do
                </a>
              </div>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen snap-start items-center">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <h2 className="text-2xl font-semibold">
                Built for teams tired of unreliable execution.
              </h2>
              <p className="mt-4 opacity-80">
                Every project follows a controlled workflow. Written scope.
                Quality checkpoints. Predictable delivery. No surprises.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <div className="card p-6 text-center">
                <h3 className="text-lg font-semibold">Clear scope upfront</h3>
                <p className="mt-3 text-sm opacity-80">
                  Work begins only after deliverables, timelines, and pricing are
                  confirmed in writing.
                </p>
              </div>
              <div className="card p-6 text-center">
                <h3 className="text-lg font-semibold">Controlled execution</h3>
                <p className="mt-3 text-sm opacity-80">
                  Six-step process from inquiry to final handoff. No scope creep.
                  No missed deadlines.
                </p>
              </div>
              <div className="card p-6 text-center">
                <h3 className="text-lg font-semibold">Professional consistency</h3>
                <p className="mt-3 text-sm opacity-80">
                  Quality control on every deliverable. Communication stays
                  centralized and accountable.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen snap-start items-center">
          <div className="container">
            <div className="mx-auto max-w-3xl text-center">
              <p className="eyebrow">Three service areas</p>
              <h2 className="mt-4 text-3xl font-semibold">
                Production, marketing, and digital delivery.
              </h2>
              <p className="mt-4 opacity-80">
                We only offer services we can execute with clear ownership and
                quality control.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-3">
              <a className="card p-6 focus-ring transition-all hover:border-accent" href="/services">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Creative production
                </p>
                <h3 className="mt-3 text-lg font-semibold">Photography & video</h3>
                <p className="mt-3 text-sm opacity-80">
                  Brand, product, corporate photography. Commercials, reels, and
                  event coverage.
                </p>
              </a>
              <a className="card p-6 focus-ring transition-all hover:border-accent" href="/services">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Marketing & growth
                </p>
                <h3 className="mt-3 text-lg font-semibold">Strategy & content</h3>
                <p className="mt-3 text-sm opacity-80">
                  Social media strategy, content calendars, brand direction, and
                  ongoing management.
                </p>
              </a>
              <a className="card p-6 focus-ring transition-all hover:border-accent" href="/services">
                <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
                  Digital services
                </p>
                <h3 className="mt-3 text-lg font-semibold">Web & automation</h3>
                <p className="mt-3 text-sm opacity-80">
                  Websites, landing pages, portfolios, basic SEO, and simple
                  systems.
                </p>
              </a>
            </div>

            <div className="mt-10 text-center">
              <a className="btn btn-secondary focus-ring" href="/services">
                View full service details
              </a>
            </div>
          </div>
        </section>

        <section className="flex min-h-screen snap-start items-center">
          <div className="container">
            <div className="card p-10 md:p-12">
              <div className="mx-auto max-w-3xl text-center">
                <h2 className="text-3xl font-semibold">
                  Ready to work with a team that delivers what they promise?
                </h2>
                <p className="mt-4 opacity-80">
                  Start with a scoped alignment call. We'll confirm objectives,
                  timelines, and budget before any work begins.
                </p>
                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <a className="btn btn-primary focus-ring" href="/contact">
                    Request availability
                  </a>
                  <a className="btn btn-secondary focus-ring" href="/process">
                    View our process
                  </a>
                </div>
                <p className="mt-6 text-xs opacity-70">
                  Response within two business days. No obligation.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
