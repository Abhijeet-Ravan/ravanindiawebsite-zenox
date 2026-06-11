import { COST_EXAMPLES } from "../pricingPageContent";

export default function PricingCostExamples() {
  return (
    <div className="pr-examples">
      <h2 className="pr-section-h">Total cost estimates</h2>
      <p className="pr-section-sub">
        Platform + Twilio combined, for common Indian deployment scenarios.
      </p>
      <div className="pr-examples-grid">
        {COST_EXAMPLES.map((example) => (
          <div key={example.scenario} className="pr-example-card">
            <div className="pr-ex-scenario">{example.scenario}</div>
            <div className="pr-ex-plan">
              Plan: <strong>{example.plan}</strong>
            </div>
            <div className="pr-ex-rows">
              <div className="pr-ex-row">
                <span>Platform fee</span>
                <span>{example.planCost}</span>
              </div>
              <div className="pr-ex-row">
                <span>
                  Agni usage ({example.agniMinutes} × {example.agniRate})
                </span>
                <span>{example.agniUsage}</span>
              </div>
              <div className="pr-ex-row">
                <span>
                  Twilio ({example.twilioMinutes} × {example.twilioRate})
                </span>
                <span>{example.twilioUsage}</span>
              </div>
              <div className="pr-ex-row pr-ex-total">
                <span>Total / month</span>
                <span>{example.totalMonthly}</span>
              </div>
              <div className="pr-ex-row pr-ex-per-call">
                <span>Effective cost per call</span>
                <span>{example.perCall}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
      <p className="pr-examples-note">
        * Estimates assume ~4 min average call duration. Actual costs vary. All
        figures excl. GST.
      </p>
    </div>
  );
}
