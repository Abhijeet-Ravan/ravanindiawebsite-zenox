import {
  formatPricingNumber,
  formatTierPeriod,
  formatTierPrice,
  formatTierRate,
  getPricingTier,
} from "./pricingData";

const RAW_PLANS = [
  {
    name: "Starter",
    desc: "Perfect for founders testing voice AI for the first time.",
    cta: "Start free",
    ctaHref: "https://app.ravan.ai/",
    ctaStyle: "ghost",
    secondaryCta: "Compare features",
    secondaryCtaHref: "#full-comparison",
    highlightFeatures: [
      "1 AI agent",
      "5 concurrent calls",
      "Hindi + English",
      "Basic analytics dashboard",
      "Email support",
    ],
    features: {
      "AI agents": "1",
      "Included minutes": "300 mins",
      "Concurrent calls": "5",
      "Knowledge bases": "2 included",
      Languages: "Hindi + English",
      Voices: "28 (Thunder Emotion)",
      "Voicemail detection": "✓",
      "Post-call summary": "✓",
      "Post-call sentiment": "✓",
      "Webhook notifications": "✓",
      "Analytics dashboard": "Basic",
      "Campaigns (outbound)": "✗",
      "Call transfer": "✗",
      "IVR / press-digit": "✗",
      "Custom functions": "✗",
      "Calendar integration": "✗",
      "Call recording": "✗",
      "Agent memory": "✗",
      "REST API access": "✗",
      "Inbound routing": "✗",
      "SLA guarantee": "✗",
      Support: "Email",
    },
  },
  {
    name: "Growth",
    desc: "For teams scaling outbound calls across India.",
    cta: "Start free",
    ctaHref: "https://app.ravan.ai/",
    ctaStyle: "primary",
    badge: "Most popular",
    secondaryCta: "Compare features",
    secondaryCtaHref: "#full-comparison",
    highlightFeatures: [
      "10 AI agents",
      "15 concurrent calls",
      "All 10+ Indian languages",
      "Call transfer",
      "Custom functions API",
      "GoHighLevel + Cal.com calendars",
    ],
    features: {
      "AI agents": "10",
      "Included minutes": "1,000 mins",
      "Concurrent calls": "15",
      "Knowledge bases": "5 included",
      Languages: "All 10+ Indian languages",
      Voices: "28 (Thunder Emotion)",
      "Voicemail detection": "✓",
      "Post-call summary": "✓",
      "Post-call sentiment": "✓",
      "Webhook notifications": "✓",
      "Analytics dashboard": "Advanced + recordings",
      "Campaigns (outbound)": "✓",
      "Call transfer": "Static + Dynamic",
      "IVR / press-digit": "✓",
      "Custom functions": "✓ (webhook/API)",
      "Calendar integration": "GoHighLevel + Cal.com",
      "Call recording": "✓",
      "Agent memory": "✗",
      "REST API access": "✗",
      "Inbound routing": "✗",
      "SLA guarantee": "✗",
      Support: "Priority",
    },
  },
  {
    name: "Scale",
    desc: "Full API access + integrations. Built for production.",
    cta: "Start free",
    ctaHref: "https://app.ravan.ai/",
    ctaStyle: "ghost",
    highlight: "API access starts here",
    secondaryCta: "Compare features",
    secondaryCtaHref: "#full-comparison",
    highlightFeatures: [
      "100 AI agents",
      "25 concurrent calls",
      "REST API access",
      "Inbound routing",
      "Agent memory",
      "Dedicated AM support",
    ],
    features: {
      "AI agents": "100",
      "Included minutes": "2,500 mins",
      "Concurrent calls": "25",
      "Knowledge bases": "15 included",
      Languages: "All + 50+ accents",
      Voices: "28 (Thunder Emotion)",
      "Voicemail detection": "✓",
      "Post-call summary": "✓",
      "Post-call sentiment": "✓",
      "Webhook notifications": "✓",
      "Analytics dashboard": "Full",
      "Campaigns (outbound)": "✓",
      "Call transfer": "Static + Dynamic",
      "IVR / press-digit": "✓",
      "Custom functions": "✓ (webhook/API)",
      "Calendar integration": "GoHighLevel + Cal.com",
      "Call recording": "✓",
      "Agent memory": "✓",
      "REST API access": "✓",
      "Inbound routing": "✓",
      "SLA guarantee": "✗",
      Support: "Dedicated AM",
    },
  },
  {
    name: "Enterprise",
    desc: "Custom deployments for BFSI, NBFCs & large contact centres.",
    cta: "Contact sales",
    ctaHref: "mailto:info@ravan.ai",
    ctaStyle: "accent",
    secondaryCta: "Talk to sales",
    secondaryCtaHref: "mailto:info@ravan.ai",
    highlightFeatures: [
      "1,000+ AI agents",
      "10,000+ concurrent calls",
      "SLA guarantee",
      "Custom CRM + CBS integrations",
      "Private cloud / on-prem options",
      "24/7 dedicated support",
    ],
    features: {
      "AI agents": "1,000+",
      "Included minutes": "Custom",
      "Concurrent calls": "10,000+",
      "Knowledge bases": "Unlimited",
      Languages: "All + custom training",
      Voices: "28 + custom voices",
      "Voicemail detection": "✓",
      "Post-call summary": "✓",
      "Post-call sentiment": "✓",
      "Webhook notifications": "✓",
      "Analytics dashboard": "Full + custom reports",
      "Campaigns (outbound)": "✓",
      "Call transfer": "Static + Dynamic",
      "IVR / press-digit": "✓",
      "Custom functions": "✓ (webhook/API)",
      "Calendar integration": "GoHighLevel + Cal.com + custom",
      "Call recording": "2-year retention",
      "Agent memory": "✓",
      "REST API access": "✓ + unlimited rate",
      "Inbound routing": "✓",
      "SLA guarantee": "✓",
      Support: "24/7 dedicated",
    },
  },
];

export const PLANS = RAW_PLANS.map((plan) => {
  const tier = getPricingTier(plan.name);

  const includedMinutesFeature =
    tier.included == null
      ? "Custom included minutes"
      : `${formatPricingNumber(tier.included)} mins included`;

  return {
    ...plan,
    price: formatTierPrice(tier.base),
    period: formatTierPeriod(tier),
    rate: formatTierRate(tier),
    highlightFeatures: [includedMinutesFeature, ...plan.highlightFeatures],
  };
});

export const PLAN_NAMES = PLANS.map((plan) => plan.name);

export const CAPABILITY_CTAS = PLANS.map((plan) => ({
  href: plan.ctaHref,
  label: plan.cta.toLowerCase(),
}));

export const FEATURE_ROWS = [
  { label: "AI agents", category: "Core" },
  { label: "Included minutes", category: "Core" },
  { label: "Concurrent calls", category: "Core" },
  { label: "Knowledge bases", category: "Core" },
  { label: "Languages", category: "Core" },
  { label: "Voices", category: "Core" },
  { label: "Voicemail detection", category: "Call settings" },
  { label: "Post-call summary", category: "Call settings" },
  { label: "Post-call sentiment", category: "Call settings" },
  { label: "Webhook notifications", category: "Call settings" },
  { label: "Analytics dashboard", category: "Call settings" },
  { label: "Campaigns (outbound)", category: "Functions" },
  { label: "Call transfer", category: "Functions" },
  { label: "IVR / press-digit", category: "Functions" },
  { label: "Custom functions", category: "Functions" },
  { label: "Calendar integration", category: "Functions" },
  { label: "Call recording", category: "Compliance" },
  { label: "Agent memory", category: "Compliance" },
  { label: "REST API access", category: "Developer" },
  { label: "Inbound routing", category: "Developer" },
  { label: "SLA guarantee", category: "Enterprise" },
  { label: "Support", category: "Enterprise" },
];

export const CAPABILITIES = [
  {
    cat: "Limits & capacity",
    rows: [
      { label: "AI agents", vals: ["1", "10", "10", "Custom"] },
      { label: "Concurrent calls", vals: ["5", "25", "30", "10,000+"] },
      { label: "Knowledge bases", vals: ["2", "5", "Up to 15", "Custom"] },
    ],
  },
  {
    cat: "Voice & language",
    rows: [
      {
        label: "Languages",
        vals: ["Hindi + English", "10+ Indian", "10+ Indian", "10+ Indian"],
      },
      {
        label: "Hinglish + dialect fine-tuning",
        vals: [null, true, true, true],
      },
      { label: "28 voices (Thunder Emotion)", vals: [true, true, true, true] },
    ],
  },
  {
    cat: "Calls & workflows",
    rows: [
      { label: "Voicemail detection", vals: [true, true, true, true] },
      {
        label: "Post-call summary & sentiment",
        vals: [true, true, true, true],
      },
      { label: "Webhook notifications", vals: [true, true, true, true] },
      {
        label: "Call transfer (static + dynamic)",
        vals: [null, true, true, true],
      },
      { label: "IVR / press-digit flows", vals: [null, true, true, true] },
      {
        label: "Custom functions (webhook API)",
        vals: [null, true, true, true],
      },
      { label: "Campaigns (outbound calling)", vals: [null, true, true, true] },
      {
        label: "Contact management (CSV import)",
        vals: [null, true, true, true],
      },
      { label: "Inbound call routing", vals: [null, null, true, true] },
      {
        label: "Agent memory (cross-call context)",
        vals: [null, null, true, true],
      },
    ],
  },
  {
    cat: "Integrations & API",
    rows: [
      {
        label: "GoHighLevel + Cal.com calendars",
        vals: [null, true, true, true],
      },
      { label: "Full REST API access", vals: [null, null, true, true] },
      { label: "API key management", vals: [null, null, true, true] },
      {
        label: "Twilio + custom phone providers",
        vals: [null, null, true, true],
      },
      {
        label: "Custom CRM + CBS integrations",
        vals: [null, null, null, true],
      },
    ],
  },
  {
    cat: "Analytics & compliance",
    rows: [
      {
        label: "Analytics & call recordings",
        vals: [
          "Basic dashboard",
          "Advanced + recordings",
          "Advanced + recordings",
          "Advanced + recordings",
        ],
      },
      {
        label: "Call recording (2-year retention)",
        vals: [null, null, null, true],
      },
      { label: "SOC 2 / HIPAA ready", vals: [null, null, null, true] },
      { label: "On-prem / private cloud", vals: [null, null, null, true] },
      { label: "Unlimited API rate limits", vals: [null, null, null, true] },
    ],
  },
  {
    cat: "Support",
    rows: [
      { label: "Email support", vals: [true, true, true, true] },
      { label: "Priority support", vals: [null, true, true, true] },
      { label: "Dedicated account manager", vals: [null, null, true, true] },
      { label: "Dedicated compliance team", vals: [null, null, null, true] },
      { label: "Multi-org user management", vals: [null, null, null, true] },
      { label: "24/7 dedicated support", vals: [null, null, null, true] },
      { label: "SLA guarantee", vals: [null, null, null, true] },
    ],
  },
];

export const TWILIO_COSTS = [
  {
    type: "Outbound call (India PSTN)",
    agni: "Not included",
    twilio: "~₹1.08 /min",
    note: "$0.013/min at current INR",
  },
  {
    type: "Inbound call (India PSTN)",
    agni: "Not included",
    twilio: "~₹0.71 /min",
    note: "$0.0085/min at current INR",
  },
  {
    type: "Indian phone number (DID)",
    agni: "Not included",
    twilio: "~₹96 /mo",
    note: "$1.15/mo per number",
  },
  {
    type: "International calls (US/UK)",
    agni: "Not included",
    twilio: "~₹0.54 /min",
    note: "$0.0065/min outbound",
  },
  {
    type: "SIP trunking",
    agni: "Not included",
    twilio: "Custom",
    note: "Enterprise plans negotiate directly",
  },
];

const RAW_COST_EXAMPLES = [
  {
    scenario: "NBFC collections — 10,000 calls/mo",
    plan: "Growth",
    agniMinutes: "39,000 min overage",
    agniUsage: "₹3,41,250",
    twilioMinutes: "40,000 min",
    twilioRate: "₹1.08/min",
    twilioUsage: "₹43,200",
    totalMonthly: "~₹3,90,449",
    perCall: "~₹39/call",
  },
  {
    scenario: "EdTech telesales — 5,000 calls/mo",
    plan: "Growth",
    agniMinutes: "14,000 min overage",
    agniUsage: "₹1,22,500",
    twilioMinutes: "15,000 min",
    twilioRate: "₹1.08/min",
    twilioUsage: "₹16,200",
    totalMonthly: "~₹1,44,699",
    perCall: "~₹28.9/call",
  },
  {
    scenario: "Enterprise contact centre — 1,00,000 calls/mo",
    plan: "Enterprise",
    agniMinutes: "3,00,000 min",
    agniUsage: "₹21,00,000",
    twilioMinutes: "3,00,000 min",
    twilioRate: "~₹1.08/min",
    twilioUsage: "₹3,24,000",
    totalMonthly: "Custom quote",
    perCall: "~₹24.2/call",
  },
];

export const COST_EXAMPLES = RAW_COST_EXAMPLES.map((example) => {
  const tier = getPricingTier(example.plan);

  return {
    ...example,
    planCost: formatTierPrice(tier.base),
    agniRate: `₹${tier.rate}/min`,
  };
});

export const ADD_ONS = [
  {
    name: "Extra knowledge base",
    free: "2 on Starter · 5 on Growth · 15 on Scale",
    price: "₹799 / KB / month",
    note: "Each additional KB beyond your plan allowance",
  },
  {
    name: "KB live retrieval",
    free: "No free tier — charged per use",
    price: "₹1 / min",
    note: "When agent queries a KB during a live call — stacks on top of base per-min rate",
  },
  {
    name: "Agent Memory",
    free: "Available on Scale + Enterprise",
    price: "₹2 / min",
    note: "While Memory is active during a call — stacks on top of base per-min rate",
  },
];
