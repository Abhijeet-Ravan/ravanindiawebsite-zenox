import {
  SLIDER_MAX_MINUTES,
  SLIDER_MIN_MINUTES,
  SLIDER_STEP_MINUTES,
  formatNumber,
  getSliderPercent,
} from "./pricing-slider-utils";

export default function UsagePanel({
  minutes,
  onChange,
  onUserInputStart,
  pricing,
}) {
  return (
    <div className="vol-slider-wrap">
      <div className="vol-slider-head">
        <span className="vol-label">Usage</span>
        <div className="vol-usage-value">
          {formatNumber(minutes)} mins / month
        </div>
      </div>

      <input
        type="range"
        min={SLIDER_MIN_MINUTES}
        max={SLIDER_MAX_MINUTES}
        step={SLIDER_STEP_MINUTES}
        value={minutes}
        aria-label="Estimated monthly call minutes"
        aria-valuetext={`${formatNumber(minutes)} minutes per month`}
        onPointerDown={onUserInputStart}
        onKeyDown={onUserInputStart}
        onChange={(event) => onChange(Number(event.target.value))}
        className="vol-slider"
        style={{ "--vol-progress": `${getSliderPercent(minutes)}%` }}
      />

      <div className="vol-slider-labels">
        <span>{formatNumber(SLIDER_MIN_MINUTES)} mins</span>
        <span>{formatNumber(SLIDER_MAX_MINUTES)} mins</span>
      </div>

      <p className="vol-usage-note">
        {pricing.isEnterprise
          ? `Enterprise usage billed at ₹${pricing.tier.rate}/min.`
          : `Includes first ${formatNumber(
              pricing.tier.included,
            )} mins. Extra usage billed at ₹${pricing.tier.rate}/min.`}
      </p>
    </div>
  );
}
