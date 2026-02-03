import Link from "next/link";

type SiteShellProps = {
  title?: string;
  eyebrow?: string;
  children: React.ReactNode;
};

export default function SiteShell({ title, eyebrow, children }: SiteShellProps) {
  return (
    <div>
      <header className="border-b border-foreground/10 bg-foreground/2 py-4">
        <div className="container flex items-center justify-between gap-6">
          <Link className="text-lg font-semibold tracking-tight" href="/">
            Velris
          </Link>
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

      <main className="section">
        <div className="container">
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          {title ? <h1 className="mt-4 text-4xl font-semibold">{title}</h1> : null}
          {children}
        </div>
      </main>
    </div>
  );
}
