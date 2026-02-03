import SiteShell from "../components/SiteShell";

export default function ContactPage() {
  return (
    <SiteShell
      eyebrow="Engagement"
      title="Start with a scoped alignment call."
    >
      <p className="mt-6 max-w-2xl text-lg opacity-80">
        We confirm objectives, deadlines, budget range, and scope before any
        execution begins.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-[1.2fr_0.8fr]">
        <div className="card p-6">
          <h2 className="text-lg font-semibold">What we need to qualify</h2>
          <ul className="mt-4 space-y-2 text-sm opacity-80">
            <li>Client objective and required outcomes</li>
            <li>Deadline and urgency</li>
            <li>Budget range</li>
            <li>Expected deliverables and scope</li>
          </ul>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Request availability</h2>
          <p className="mt-3 text-sm opacity-80">
            Response within two business days. No obligation.
          </p>
          <a className="btn btn-primary focus-ring mt-6" href="mailto:hello@velris.com">
            Email hello@velris.com
          </a>
          <a className="btn btn-secondary focus-ring mt-3" href="/services">
            Review services
          </a>
        </div>
      </div>
    </SiteShell>
  );
}
