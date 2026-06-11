import { formatNumber } from "./pricing-slider-utils";

export default function ResultCard({ pricing }) {
  const planLine = `${pricing.tier.name} plan · ₹${pricing.tier.rate}/min`;

  return (
    <div className="vol-result-card">
      <span className="vol-label">Estimated monthly cost</span>

      <div className="vol-total-big">
        {"₹"}
        {formatNumber(pricing.total)}
        <span className="vol-rate-unit">/month</span>
      </div>

      <p className="vol-selected-note">{planLine}</p>

      <div className="vol-breakdown">
        {pricing.isEnterprise ? (
          <>
            <div className="vol-breakdown-row">
              <span>Selected minutes</span>
              <strong>{formatNumber(pricing.minutes)} mins</strong>
            </div>

            <div className="vol-breakdown-row">
              <span>Usage rate</span>
              <strong>₹{pricing.tier.rate}/min</strong>
            </div>

            <div className="vol-breakdown-row">
              <span>Usage cost</span>
              <strong>₹{formatNumber(pricing.total)}</strong>
            </div>
          </>
        ) : (
          <>
            <div className="vol-breakdown-row">
              <span>Base plan</span>
              <strong>₹{formatNumber(pricing.tier.base)}</strong>
            </div>

            <div className="vol-breakdown-row">
              <span>Included minutes</span>
              <strong>{formatNumber(pricing.tier.included)} mins</strong>
            </div>

            <div className="vol-breakdown-row">
              <span>Extra minutes</span>
              <strong>{formatNumber(pricing.overage)} mins</strong>
            </div>

            <div className="vol-breakdown-row">
              <span>Extra usage</span>
              <strong>₹{formatNumber(pricing.overageCost)}</strong>
            </div>
          </>
        )}

        <div className="vol-breakdown-total">
          <span>Total</span>
          <strong>₹{formatNumber(pricing.total)}</strong>
        </div>
      </div>
    </div>
  );
}
