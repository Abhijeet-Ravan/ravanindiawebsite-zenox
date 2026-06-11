import { PRICING_TIERS } from "../../../pricing/pricingData";
import {
  formatNumber,
  getTierRateLabel,
  getTierTargetMinutes,
  getTierUsageLabel,
} from "./pricing-slider-utils";

export default function PlanLadder({ activePlan, onSelectTier }) {
  return (
    <div className="vol-plan-ladder-wrap">
      <div className="vol-plan-ladder-title">Rate tiers</div>

      <div className="vol-plan-ladder">
        {PRICING_TIERS.map((tier) => {
          const isActive = tier.name === activePlan;
          const targetMinutes = getTierTargetMinutes(tier);

          return (
            <button
              type="button"
              key={tier.name}
              className={`vol-ladder-item${isActive ? " is-active" : ""}`}
              onClick={() => onSelectTier(tier)}
              aria-pressed={isActive}
              title={`Show pricing at ${formatNumber(targetMinutes)} mins/month`}
            >
              <span className="vol-ladder-name">{tier.name}</span>
              <span className="vol-ladder-usage">
                {getTierUsageLabel(tier)}
              </span>
              <strong>{getTierRateLabel(tier)}</strong>
            </button>
          );
        })}
      </div>
    </div>
  );
}
