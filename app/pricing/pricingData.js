export const MAX_PUBLIC_RATE = 9.99;
export const MIN_PUBLIC_RATE = 7;

export const PRICING_TIERS = [
  { name: "Starter", base: 2999, included: 300, rate: 9.5, minMinutes: 300 },
  { name: "Growth", base: 5999, included: 1000, rate: 8.75, minMinutes: 1000 },
  { name: "Scale", base: 12999, included: 2500, rate: 8, minMinutes: 2500 },
  {
    name: "Enterprise",
    base: null,
    included: null,
    rate: 7,
    minMinutes: 10000,
  },
];

export const PRICING_TIER_BY_NAME = Object.fromEntries(
  PRICING_TIERS.map((tier) => [tier.name, tier]),
);

export function formatPricingNumber(value) {
  return Number(value || 0).toLocaleString("en-IN");
}

export function getPricingTier(name) {
  const tier = PRICING_TIER_BY_NAME[name];

  if (!tier) {
    throw new Error(`Unknown pricing tier: ${name}`);
  }

  return tier;
}

export function formatTierPrice(base) {
  if (base == null) return "Custom";
  return `₹${formatPricingNumber(base)}`;
}

export function formatTierAmount(base) {
  if (base == null) return "Custom";
  return formatPricingNumber(base);
}

export function formatTierPeriod(tier) {
  return tier.base == null ? "" : "/mo";
}

export function formatTierRate(tier) {
  if (tier.name === "Enterprise") return `₹${tier.rate}/min`;
  return `${formatPricingNumber(tier.included)} mins · ₹${tier.rate}/min overage`;
}

export function formatHomeTierRate(tier) {
  if (tier.name === "Enterprise") return "contact us for a quote";
  return `${formatPricingNumber(tier.included)} mins included · ₹${tier.rate}/min after`;
}

export function getPricingSummary(minutes) {
  const tier =
    [...PRICING_TIERS].reverse().find((entry) => minutes >= entry.minMinutes) ||
    PRICING_TIERS[0];

  const isEnterprise = tier.name === "Enterprise";
  const overage = isEnterprise ? 0 : Math.max(0, minutes - tier.included);
  const overageCost = isEnterprise ? 0 : overage * tier.rate;
  const total = isEnterprise ? minutes * tier.rate : tier.base + overageCost;
  const savings = Math.max(
    0,
    Math.round((1 - tier.rate / MAX_PUBLIC_RATE) * 100),
  );
  const barPct = Math.round(
    Math.max(
      5,
      Math.min(
        100,
        (1 -
          (tier.rate - MIN_PUBLIC_RATE) / (MAX_PUBLIC_RATE - MIN_PUBLIC_RATE)) *
          100,
      ),
    ),
  );

  return {
    tier,
    isEnterprise,
    minutes,
    overage,
    overageCost,
    total,
    displayRate: tier.rate,
    savings,
    barPct,
  };
}
