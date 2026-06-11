import { PRICING_TIERS } from "../../../pricing/pricingData";

export const DEFAULT_PRICING_MINUTES = 2000;
export const SLIDER_STEP_MINUTES = 100;
export const TIER_ANIMATION_MS = 560;

export const SLIDER_MIN_MINUTES = PRICING_TIERS[0]?.minMinutes ?? 300;
export const SLIDER_MAX_MINUTES =
  PRICING_TIERS[PRICING_TIERS.length - 1]?.minMinutes ?? 10000;

export function formatNumber(value) {
  return Math.round(value).toLocaleString("en-IN");
}

export function clampMinutes(value) {
  return Math.min(Math.max(value, SLIDER_MIN_MINUTES), SLIDER_MAX_MINUTES);
}

export function snapToSliderStep(value) {
  return clampMinutes(
    Math.round(value / SLIDER_STEP_MINUTES) * SLIDER_STEP_MINUTES,
  );
}

export function easeOutCubic(progress) {
  return 1 - Math.pow(1 - progress, 3);
}

export function getTierTargetMinutes(tier) {
  if (Number.isFinite(tier.minMinutes) && tier.minMinutes > 0) {
    return clampMinutes(tier.minMinutes);
  }

  return SLIDER_MIN_MINUTES;
}

export function getTierUsageLabel(tier) {
  if (Number.isFinite(tier.included) && tier.included > 0) {
    return `${formatNumber(tier.included)} mins included`;
  }

  return "High-volume usage";
}

export function getTierRateLabel(tier) {
  if (Number.isFinite(tier.included) && tier.included > 0) {
    return `₹${tier.rate}/min overage`;
  }

  return `₹${tier.rate}/min`;
}

export function getNextPricingTier(activeTierName) {
  const activeIndex = PRICING_TIERS.findIndex(
    (tier) => tier.name === activeTierName,
  );

  return PRICING_TIERS[activeIndex + 1] ?? null;
}

export function getSliderPercent(minutes) {
  const clampedMinutes = clampMinutes(minutes);

  return (
    ((clampedMinutes - SLIDER_MIN_MINUTES) /
      (SLIDER_MAX_MINUTES - SLIDER_MIN_MINUTES)) *
    100
  );
}

export function prefersReducedMotion() {
  if (typeof window === "undefined") return false;

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
