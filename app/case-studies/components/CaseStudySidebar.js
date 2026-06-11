export default function CaseStudySidebar({ study }) {
  return (
    <aside className="cs-detail-sidebar">
      <div className="cs-sidebar-block">
        <span className="cs-sidebar-block-label">deployment info</span>
        <div className="cs-sidebar-kv">
          {Object.entries(study.sidebar).map(([key, value]) => (
            <div key={key} className="cs-sidebar-row">
              <span className="cs-sidebar-key">
                {key.charAt(0).toUpperCase() + key.slice(1)}
              </span>
              <span className="cs-sidebar-val">{value}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="cs-sidebar-block">
        <span className="cs-sidebar-block-label">want this for your team?</span>
        <p className="cs-sidebar-cta-copy">
          Deploy Agni in your business. Start free, live in &lt; 7 days.
        </p>
        <div className="cs-sidebar-cta-buttons">
          <a
            href="https://app.ravan.ai/"
            className="btn-primary cs-sidebar-cta-link"
          >
            start free
          </a>
          <a
            href="https://ravan.ai/book"
            className="btn-ghost cs-sidebar-cta-link"
          >
            talk to sales
          </a>
        </div>
      </div>
    </aside>
  );
}
