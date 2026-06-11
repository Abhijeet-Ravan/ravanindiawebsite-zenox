export const HOME_CAPABILITIES = [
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
