import SiteShell from "../components/SiteShell";

export default function ServicesPage() {
  return (
    <SiteShell
      eyebrow="What we deliver"
      title="Three controlled service areas."
    >
      <p className="mt-6 max-w-2xl text-lg opacity-80">
        Velris only offers services that can be delivered with clear ownership,
        quality control, and full accountability.
      </p>

      <div className="mt-12 grid gap-6 md:grid-cols-3">
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Creative production</h2>
          <p className="mt-3 text-sm opacity-80">
            End-to-end production across photography, video, and event coverage
            with defined creative direction and post-production.
          </p>
          <ul className="mt-4 space-y-2 text-sm opacity-70">
            <li>Brand, product, and corporate photography</li>
            <li>Commercials, reels, and interviews</li>
            <li>Event coverage and storytelling</li>
            <li>Editing and post-production</li>
            <li>Creative direction and shot planning</li>
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Marketing and brand growth</h2>
          <p className="mt-3 text-sm opacity-80">
            Strategy, planning, and ongoing content management with clear
            messaging and accountable execution.
          </p>
          <ul className="mt-4 space-y-2 text-sm opacity-70">
            <li>Social media strategy and content planning</li>
            <li>Content calendars and campaign concepts</li>
            <li>Brand direction, tone, and messaging</li>
            <li>Ongoing content management</li>
            <li>Performance improvement and optimization</li>
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Digital services (add-on)</h2>
          <p className="mt-3 text-sm opacity-80">
            Select digital deliverables offered only when scope, ownership, and
            quality control are fully defined.
          </p>
          <ul className="mt-4 space-y-2 text-sm opacity-70">
            <li>Websites, landing pages, and portfolios</li>
            <li>Basic SEO</li>
            <li>Automation and simple systems</li>
          </ul>
        </div>
      </div>

      <div className="mt-12 card p-6">
        <h3 className="text-lg font-semibold">Service selection rule</h3>
        <p className="mt-3 text-sm opacity-80">
          If ownership, scope, or quality control cannot be guaranteed, the
          service is not offered.
        </p>
      </div>
    </SiteShell>
  );
}
