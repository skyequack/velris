import SiteShell from "../components/SiteShell";

export default function ProcessPage() {
  return (
    <SiteShell
      eyebrow="Operating model"
      title="A controlled process from inquiry to delivery."
    >
      <p className="mt-6 max-w-2xl text-lg opacity-80">
        Every engagement follows a defined workflow to keep scope, quality, and
        timelines predictable.
      </p>

      <ol className="mt-10 grid gap-4 md:grid-cols-2">
        {[
          {
            title: "Inquiry received",
            detail:
              "Inbound request arrives through WhatsApp, Instagram, email, referral, or direct introduction.",
          },
          {
            title: "Qualification",
            detail:
              "We confirm objectives, urgency, budget range, and expected deliverables before proceeding.",
          },
          {
            title: "Proposal and quotation",
            detail:
              "Written scope, timelines, pricing, and revision limits are issued for approval.",
          },
          {
            title: "Confirmation and deposit",
            detail:
              "Work begins only after written approval and deposit are received.",
          },
          {
            title: "Execution and quality control",
            detail:
              "Delivery matches the approved scope, with quality review before handoff.",
          },
          {
            title: "Delivery and final payment",
            detail:
              "Final deliverables are released once remaining payment is complete.",
          },
        ].map((step, index) => (
          <li key={step.title} className="card p-6">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted">
              Step {index + 1}
            </p>
            <p className="mt-3 text-base font-semibold">{step.title}</p>
            <p className="mt-2 text-sm opacity-80">{step.detail}</p>
          </li>
        ))}
      </ol>
    </SiteShell>
  );
}
