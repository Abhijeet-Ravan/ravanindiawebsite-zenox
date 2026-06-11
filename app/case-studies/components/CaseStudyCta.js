export function CaseStudiesBottomCta() {
  return (
    <div className="cs-bottom-cta">
      <div className="cs-bottom-cta-left">
        <h2>
          Build your own
          <br />
          <em>success story.</em>
        </h2>
        <p>
          Agni deploys in days, not months. No dev team required. Start free.
        </p>
        <div className="cs-cta-buttons">
          <a href="https://app.ravan.ai/" className="btn-primary">
            start free — no credit card
          </a>
          <a href="mailto:info@ravan.ai" className="btn-ghost">
            talk to sales
          </a>
        </div>
      </div>
      <div className="cs-bottom-cta-right">
        {[
          { val: "< 7 days", label: "average time to first live call" },
          { val: "₹2,999/mo", label: "starting price" },
          { val: "100%", label: "India-compliant from day one" },
        ].map((stat) => (
          <div key={stat.label} className="cs-cta-stat">
            <span className="cs-cta-stat-val">{stat.val}</span>
            <span className="cs-cta-stat-lbl">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function CaseStudyDetailCta() {
  return (
    <div className="cs-detail-cta">
      <div className="cs-detail-cta-card">
        <h3>
          Ready to see results like <em>these?</em>
        </h3>
        <p>
          Agni deploys in under a week. No dev team needed. Start free — no
          credit card required.
        </p>
        <div className="cs-cta-buttons">
          <a href="https://app.ravan.ai/" className="btn-primary">
            start free
          </a>
          <a href="https://ravan.ai/book" className="btn-ghost">
            talk to us
          </a>
        </div>
      </div>
      <div className="cs-detail-cta-card cs-detail-cta-card-api">
        <h3>
          Explore the <em>API.</em>
        </h3>
        <p>
          Build voice AI into your product. Full REST API, webhooks, and
          India-language SDKs.
        </p>
        <div className="cs-cta-buttons">
          <a
            href="https://docs.ravan.ai/"
            target="_blank"
            rel="noopener"
            className="btn-primary"
          >
            view api docs
          </a>
        </div>
      </div>
    </div>
  );
}
