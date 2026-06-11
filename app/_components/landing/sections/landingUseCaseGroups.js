export const USE_CASE_GROUPS = [
  {
    id: "commerce",
    label: "Commerce",
    subline: "Orders, carts, delivery",
    icon: "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17M17 17a2 2 0 100 4 2 2 0 000-4zM9 17a2 2 0 100 4 2 2 0 000-4z",
    useCases: [
      "cart-abandonment",
      "order-confirmation",
      "order-status",
      "delivery-ndr",
      "ecommerce",
      "cod",
    ],
  },
  {
    id: "growth",
    label: "Sales & Growth",
    subline: "Leads, bookings, feedback",
    icon: "M13 10V3L4 14h7v7l9-11h-7z",
    useCases: ["telesales", "real-estate", "event-reminders", "feedback-csat"],
  },
  {
    id: "support",
    label: "Support",
    subline: "Inbound help at scale",
    icon: "M18 10a6 6 0 00-12 0v3a4 4 0 004 4h1l2 3 2-3h1a4 4 0 004-4v-3zM9 10h.01M12 10h.01M15 10h.01",
    useCases: ["support", "healthcare"],
  },
  {
    id: "bfsi",
    label: "BFSI",
    subline: "Collections, renewals, KYC",
    icon: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7H14.5a3.5 3.5 0 010 7H6",
    useCases: ["collections", "insurance-renewals", "kyc-onboarding"],
  },
  {
    id: "hiring",
    label: "Hiring",
    subline: "Candidate screening",
    icon: "M16 21v-2a4 4 0 00-8 0v2M12 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6",
    useCases: ["recruitment"],
  },
];

export const USE_CASE_ICONS = {
  "cart-abandonment":
    "M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M9 17h.01M17 17h.01",
  support: "M18 10a6 6 0 00-12 0v3a4 4 0 004 4h1l2 3 2-3h1a4 4 0 004-4v-3z",
  "order-confirmation": "M9 12l2 2 4-4M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
  "order-status": "M21 21l-6-6M17 10a7 7 0 11-14 0 7 7 0 0114 0z",
  telesales:
    "M3 5a2 2 0 012-2h3l2 5-2 1a11 11 0 005 5l1-2 5 2v3a2 2 0 01-2 2h-1C9 21 3 15 3 7V5z",
  collections: "M12 1v22M17 5H9.5a3.5 3.5 0 000 7H14.5a3.5 3.5 0 010 7H6",
  "insurance-renewals": "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z",
  "real-estate": "M3 11l9-8 9 8M5 10v10h14V10M9 20v-6h6v6",
  recruitment:
    "M16 21v-2a4 4 0 00-8 0v2M12 11a4 4 0 100-8 4 4 0 000 8zM20 8v6M23 11h-6",
  "kyc-onboarding":
    "M9 12l2 2 4-4M7 3h10a2 2 0 012 2v14a2 2 0 01-2 2H7a2 2 0 01-2-2V5a2 2 0 012-2z",
  "delivery-ndr":
    "M21 16V8a2 2 0 00-1-1.73L13 2.27a2 2 0 00-2 0L4 6.27A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16zM3.3 7L12 12l8.7-5M12 22V12",
  healthcare:
    "M20.8 4.6a5.5 5.5 0 00-7.8 0L12 5.6l-1-1a5.5 5.5 0 00-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 000-7.8z",
  "feedback-csat":
    "M12 17.3L18.2 21l-1.6-7L22 9.3l-7.2-.6L12 2 9.2 8.7 2 9.3 7.4 14 5.8 21 12 17.3z",
  "event-reminders":
    "M8 7V3M16 7V3M5 11h14M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z",
  ecommerce: "M6 2l1 4h10l1-4M3 6h18l-2 15H5L3 6zM9 10h6",
  cod: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2M9 19h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2z",
};
