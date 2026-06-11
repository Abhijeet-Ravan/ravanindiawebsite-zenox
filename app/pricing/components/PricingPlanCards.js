import { PLANS } from "../pricingPageContent";

export default function PricingPlanCards() {
  return (
    <div className="pr-cards">
      {PLANS.map((plan) => (
        <div
          key={plan.name}
          className={`pr-card pr-card--${plan.name.toLowerCase()}${plan.badge ? " pr-card-pop" : ""}`}
        >
          {plan.badge && <span className="pr-badge">{plan.badge}</span>}
          {plan.highlight && (
            <span className="pr-highlight">{plan.highlight}</span>
          )}

          <div className="pr-card-name">{plan.name}</div>
          <div className="pr-card-desc">{plan.desc}</div>

          <div className="pr-card-price">
            <span className="pr-amount">{plan.price}</span>
            <span className="pr-period">{plan.period}</span>
          </div>

          <div className="pr-card-rate">{plan.rate}</div>

          <ul className="pr-card-highlights">
            {plan.highlightFeatures.map((feature) => (
              <li key={feature} className="pr-card-highlight-item">
                {feature}
              </li>
            ))}
          </ul>

          <div className="pr-card-actions">
            <a
              href={plan.ctaHref}
              className={`pr-card-cta pr-cta-${plan.ctaStyle}`}
              target={plan.ctaHref.startsWith("http") ? "_blank" : undefined}
              rel={plan.ctaHref.startsWith("http") ? "noopener" : undefined}
            >
              {plan.cta}
            </a>
            <a href={plan.secondaryCtaHref} className="pr-card-cta-secondary">
              {plan.secondaryCta}
            </a>
          </div>
        </div>
      ))}
    </div>
  );
}
