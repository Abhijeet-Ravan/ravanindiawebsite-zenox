"use client";

import VolumePricing from "../../VolumePricing";
import { HOME_PRICING_CARDS } from "../../../pricing/pricingHomeContent";

export default function PricingPreviewSection() {
  return (
    <section className="pricing-section blackout" id="pricing">
      <div className="pricing-header">
        <h2 className="reveal">
          simple
          <br />
          <em>pricing.</em>
        </h2>
        <p className="reveal">
          in rupees. no hidden dollar conversions. no credit card to start.
          cancel anytime.
        </p>
      </div>
      <div className="pricing-free-banner reveal">
        <span>✦ free to start</span>
        <span>
          Sign up free — no credit card required. Experience the full product
          before you pay anything.
        </span>
      </div>
      <div className="pricing-hero reveal">
        <p className="pricing-hero-big">
          <span className="aslowas">As low as</span>
          <span>₹7</span>/min
        </p>
        <p className="pricing-hero-sub">
          voice + LLM + emotion. all-in. no stacking.
        </p>
        <p className="pricing-hero-note">
          *Scale plan · all prices excl. 18% GST
        </p>
      </div>
      <div className="pricing-grid">
        {HOME_PRICING_CARDS.map((plan) => {
          const isExternal = plan.ctaHref.startsWith("http");

          return (
            <div
              key={plan.tierName}
              className={`p-card${plan.isPopular ? " p-pop" : ""} reveal`}
            >
              {plan.badge ? (
                <span className="p-badge">{plan.badge}</span>
              ) : null}

              <div className="p-name">{plan.name}</div>
              <div className="p-desc">{plan.desc}</div>

              <div className="p-price-wrap">
                {plan.isEnterprise ? (
                  <span className="p-amount p-amount-enterprise">
                    {plan.amount}
                  </span>
                ) : (
                  <>
                    <span className="p-currency">₹</span>
                    <span
                      className={`p-amount${plan.accentAmount ? " p-amount-accent" : ""}`}
                    >
                      {plan.amount}
                    </span>
                  </>
                )}
              </div>

              <span className="p-period">{plan.period}</span>
              <span className="p-rate">{plan.rate}</span>

              {plan.apiNote ? (
                <p className="p-api-note">{plan.apiNote}</p>
              ) : null}

              <ul className="p-features">
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <svg
                      className="p-check"
                      viewBox="0 0 24 24"
                      fill="none"
                      strokeWidth="2"
                      strokeLinecap="round"
                    >
                      <polyline
                        points="20 6 9 17 4 12"
                        className={plan.checkClass}
                      />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              {plan.moreCallsCta ? (
                <p className="p-more-calls">
                  need more concurrent calls?{" "}
                  <a href="mailto:info@ravan.ai">talk to enterprise →</a>
                </p>
              ) : null}

              <a
                href={plan.ctaHref}
                className={`p-cta p-cta-${plan.ctaStyle}`}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener" : undefined}
              >
                {plan.ctaLabel}
              </a>
            </div>
          );
        })}
      </div>
      <VolumePricing />
      <p className="pricing-note reveal">
        all plans include voice, LLM, and emotion engine · prices excl. 18% GST
      </p>
    </section>
  );
}
