const C = /** @type {const} */ ({ kind: 'check' });
const D = /** @type {const} */ ({ kind: 'dash' });
/** @param {string} value */
const T = (value) => /** @type {const} */ ({ kind: 'text', value });

/**
 * Tier order must match each matrix row's `cells` array order.
 * @type {ReadonlyArray<{
 *   id: string;
 *   name: string;
 *   description: string;
 *   priceType: 'numeric' | 'custom';
 *   monthlyAmount?: string;
 *   customPriceLabel?: string;
 *   periodLabel: string;
 *   rateLabel: string;
 *   badge?: string;
 *   highlight: boolean;
 *   apiNote?: string;
 *   moreCallsNote?: boolean;
 *   cta: { href: string; label: string; variant: 'ghost' | 'primary' | 'enterprise' };
 * }>}
 */
export const PRICING_TIERS = [
  {
    id: 'starter',
    name: 'starter',
    description: 'for founders testing voice AI for the first time.',
    priceType: 'numeric',
    monthlyAmount: '1,999',
    periodLabel: '/month + usage',
    rateLabel: '₹6 per minute',
    highlight: false,
    cta: { href: 'https://app.ravan.ai/', label: 'start free', variant: 'ghost' },
  },
  {
    id: 'growth',
    name: 'growth',
    description: 'for teams scaling outbound calls across India.',
    priceType: 'numeric',
    monthlyAmount: '3,999',
    periodLabel: '/month + usage',
    rateLabel: '₹5 per minute',
    badge: 'most popular',
    highlight: true,
    cta: { href: 'https://app.ravan.ai/', label: 'start free', variant: 'primary' },
  },
  {
    id: 'scale',
    name: 'scale',
    description: 'full API access + integrations. built for production teams.',
    priceType: 'numeric',
    monthlyAmount: '9,999',
    periodLabel: '/month + usage',
    rateLabel: '₹4.5 per minute · lowest rate',
    highlight: false,
    apiNote: 'API & integrations available from this plan only',
    moreCallsNote: true,
    cta: { href: 'https://app.ravan.ai/', label: 'start free', variant: 'ghost' },
  },
  {
    id: 'enterprise',
    name: 'enterprise',
    description: 'custom deployments for BFSI, NBFCs, and large contact centres.',
    priceType: 'custom',
    customPriceLabel: 'custom',
    periodLabel: '\u00a0',
    rateLabel: 'volume pricing ₹4–₹4.5/min',
    highlight: false,
    cta: { href: 'mailto:info@ravan.ai', label: 'contact sales', variant: 'enterprise' },
  },
];

/**
 * @type {ReadonlyArray<{
 *   id: string;
 *   title: string;
 *   rows: ReadonlyArray<{ label: string; cells: ReadonlyArray<{ kind: 'check' } | { kind: 'dash' } | { kind: 'text'; value: string }> }>;
 * }>}
 */
export const PRICING_MATRIX = [
  {
    id: 'limits',
    title: 'Limits & capacity',
    rows: [
      {
        label: 'AI agents',
        cells: [T('1'), T('10'), T('10'), T('Custom')],
      },
      {
        label: 'Concurrent calls',
        cells: [T('5'), T('25'), T('30'), T('10,000+')],
      },
      {
        label: 'Knowledge bases',
        cells: [T('2'), T('5'), T('Up to 15'), T('Custom')],
      },
    ],
  },
  {
    id: 'voice',
    title: 'Voice & language',
    rows: [
      {
        label: 'Languages',
        cells: [T('Hindi + English'), T('10+ Indian'), T('10+ Indian'), T('10+ Indian')],
      },
      {
        label: 'Hinglish + dialect fine-tuning',
        cells: [D, C, C, C],
      },
      {
        label: '28 voices (Thunder Emotion)',
        cells: [C, C, C, C],
      },
    ],
  },
  {
    id: 'calls',
    title: 'Calls & workflows',
    rows: [
      { label: 'Voicemail detection', cells: [C, C, C, C] },
      { label: 'Post-call summary & sentiment', cells: [C, C, C, C] },
      { label: 'Webhook notifications', cells: [C, C, C, C] },
      { label: 'Call transfer (static + dynamic)', cells: [D, C, C, C] },
      { label: 'IVR / press-digit flows', cells: [D, C, C, C] },
      { label: 'Custom functions (webhook API)', cells: [D, C, C, C] },
      { label: 'Campaigns (outbound calling)', cells: [D, C, C, C] },
      { label: 'Contact management (CSV import)', cells: [D, C, C, C] },
      { label: 'Inbound call routing', cells: [D, D, C, C] },
      { label: 'Agent memory (cross-call context)', cells: [D, D, C, C] },
    ],
  },
  {
    id: 'integrations',
    title: 'Integrations & API',
    rows: [
      { label: 'GoHighLevel + Cal.com calendars', cells: [D, C, C, C] },
      { label: 'Full REST API access', cells: [D, D, C, C] },
      { label: 'API key management', cells: [D, D, C, C] },
      { label: 'Twilio + custom phone providers', cells: [D, D, C, C] },
      { label: 'Custom CRM + CBS integrations', cells: [D, D, D, C] },
    ],
  },
  {
    id: 'analytics',
    title: 'Analytics & compliance',
    rows: [
      {
        label: 'Analytics & call recordings',
        cells: [T('Basic dashboard'), T('Advanced + recordings'), T('Advanced + recordings'), T('Advanced + recordings')],
      },
      { label: 'DPDP compliance suite', cells: [D, D, C, C] },
      { label: 'Call recording (2-year retention)', cells: [D, D, D, C] },
      { label: 'SOC 2 / HIPAA ready', cells: [D, D, D, C] },
      { label: 'On-prem / private cloud', cells: [D, D, D, C] },
      { label: 'Unlimited API rate limits', cells: [D, D, D, C] },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    rows: [
      { label: 'Email support', cells: [C, C, C, C] },
      { label: 'Priority support', cells: [D, C, C, C] },
      { label: 'Dedicated account manager', cells: [D, D, C, C] },
      { label: 'Dedicated compliance team', cells: [D, D, D, C] },
      { label: 'Multi-org user management', cells: [D, D, D, C] },
      { label: '24/7 dedicated support', cells: [D, D, D, C] },
      { label: 'SLA guarantee', cells: [D, D, D, C] },
    ],
  },
];

export const PRICING_MATRIX_FOOTNOTE =
  'Higher tiers include everything in lower tiers unless noted. Feature set subject to product updates.';
