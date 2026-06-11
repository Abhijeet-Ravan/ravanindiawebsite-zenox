import {
  formatNumber,
  getNextPricingTier,
  getTierTargetMinutes,
} from "./pricing-slider-utils";

export default function PricingExplanation({ pricing }) {
  const nextTier = getNextPricingTier(pricing.tier.name);

  if (!nextTier) {
    return (
      <p className="vol-tier-explanation">
        Enterprise tier selected for high-volume usage at ₹{pricing.tier.rate}
        /min.
      </p>
    );
  }

  const nextTargetMinutes = getTierTargetMinutes(nextTier);

  return (
    <p className="vol-tier-explanation">
      {pricing.tier.name} is active. Next: {nextTier.name} at{" "}
      {formatNumber(nextTargetMinutes)} mins/month.
    </p>
  );
}
