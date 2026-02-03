import SiteShell from "../components/SiteShell";

export default function StandardsPage() {
  return (
    <SiteShell
      eyebrow="Brand protection"
      title="Non-negotiables that protect quality."
    >
      <p className="mt-6 max-w-2xl text-lg opacity-80">
        These standards keep delivery controlled, credible, and consistent
        across every engagement.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Written scope required</h2>
          <p className="mt-3 text-sm opacity-80">
            Work begins only after scope, deliverables, and pricing are
            confirmed in writing.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Deposit before execution</h2>
          <p className="mt-3 text-sm opacity-80">
            A deposit is required prior to production or marketing execution.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Controlled communication</h2>
          <p className="mt-3 text-sm opacity-80">
            Client communication and delivery remain centralized through Velris
            for accountability.
          </p>
        </div>
        <div className="card p-6">
          <h2 className="text-lg font-semibold">Quality control mandatory</h2>
          <p className="mt-3 text-sm opacity-80">
            All deliverables are reviewed internally before final handoff.
          </p>
        </div>
      </div>
    </SiteShell>
  );
}
