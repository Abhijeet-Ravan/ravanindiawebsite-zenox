/* ─── Language data ───────────────────────────────────────────── */
export const LANGUAGES = [
  {
    code: "hi-IN",
    id: "hindi",
    name: "Hindi",
    native: "हिंदी",
    speakers: "340M+",
    region: "North India",
    sample: "नमस्ते! मैं अग्नि हूँ। आज मैं आपकी कैसे मदद कर सकता हूँ?",
    roman:
      "Namaste! Main Agni hoon. Aaj main aapki kaise madad kar sakta hoon?",
  },
  {
    code: "en-IN",
    id: "hinglish",
    name: "Hinglish",
    native: "Hinglish",
    speakers: "350M+",
    region: "Urban India",
    tag: "Code-switching",
    sample:
      "Hello ji! Main Agni hoon. Aaj main aapki kaise help kar sakta hoon? Bilkul tension mat lo!",
    roman: "Signature code-switching — the way urban India actually talks.",
  },
  {
    code: "ta-IN",
    id: "tamil",
    name: "Tamil",
    native: "தமிழ்",
    speakers: "80M+",
    region: "Tamil Nadu",
    sample: "வணக்கம்! நான் அக்னி. உங்களுக்கு எப்படி உதவலாம்?",
    roman: "Vanakkam! Naan Agni. Ungalukku eppadi uthavalaam?",
  },
  {
    code: "te-IN",
    id: "telugu",
    name: "Telugu",
    native: "తెలుగు",
    speakers: "85M+",
    region: "Telangana & AP",
    sample: "నమస్తే! నేను అగ్ని. మీకు ఎలా సహాయం చేయగలను?",
    roman: "Namaste! Nenu Agni. Meeku ela sahayam cheyagalanu?",
  },
  {
    code: "kn-IN",
    id: "kannada",
    name: "Kannada",
    native: "ಕನ್ನಡ",
    speakers: "50M+",
    region: "Karnataka",
    sample: "ನಮಸ್ಕಾರ! ನಾನು ಅಗ್ನಿ. ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
    roman: "Namaskara! Naanu Agni. Nimage hege sahaya madali?",
  },
  {
    code: "mr-IN",
    id: "marathi",
    name: "Marathi",
    native: "मराठी",
    speakers: "80M+",
    region: "Maharashtra",
    sample: "नमस्कार! मी अग्नि आहे. मी तुम्हाला कशी मदत करू?",
    roman: "Namaskar! Mi Agni aahe. Mi tumhala kashi madat karu?",
  },
  {
    code: "bn-IN",
    id: "bengali",
    name: "Bengali",
    native: "বাংলা",
    speakers: "100M+",
    region: "West Bengal",
    sample: "নমস্কার! আমি অগ্নি। আমি কীভাবে আপনাকে সাহায্য করতে পারি?",
    roman: "Namaskar! Ami Agni. Ami kibhabe apnake sahajya korte pari?",
  },
  {
    code: "gu-IN",
    id: "gujarati",
    name: "Gujarati",
    native: "ગુજરાતી",
    speakers: "55M+",
    region: "Gujarat",
    sample: "નમસ્તે! હું અગ્નિ છું. હું તમને કેવી રીતે મદદ કરી શકું?",
    roman:
      "Namaste! Hoon Agni chhoon. Hoon tamne kevi rite madad kari shakoon?",
  },
  {
    code: "pa-IN",
    id: "punjabi",
    name: "Punjabi",
    native: "ਪੰਜਾਬੀ",
    speakers: "130M+",
    region: "Punjab",
    sample: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ! ਮੈਂ ਅਗਨੀ ਹਾਂ। ਮੈਂ ਤੁਹਾਡੀ ਕਿਵੇਂ ਮਦਦ ਕਰ ਸਕਦਾ ਹਾਂ?",
    roman:
      "Sat Sri Akal! Main Agni haan. Main tuhadi kivein madad kar sakda haan?",
  },
  {
    code: "ml-IN",
    id: "malayalam",
    name: "Malayalam",
    native: "മലയാളം",
    speakers: "35M+",
    region: "Kerala",
    sample: "നമസ്കാരം! ഞാൻ അഗ്നി. ഞാൻ നിങ്ങളെ എങ്ങനെ സഹായിക്കണം?",
    roman: "Namaskaram! Njaan Agni. Njaan ningale engane sahayikkanam?",
  },
  {
    code: "en-IN",
    id: "english",
    name: "English",
    native: "English",
    speakers: "200M+",
    region: "Pan India",
    tag: "Indian accent",
    sample:
      "Hello! I am Agni, your AI voice assistant. How can I help you today?",
    roman: "Native Indian English accent — warm, familiar, professional.",
  },
];

/* ─── Per-language agent config ── */
export const LANG_AGENTS = {
  hindi: {
    agent_code: "6b0f1ee8-6573-4fe7-9f65-602b9dd27974",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  hinglish: {
    agent_code: "677a783d-36c9-4caa-8932-d8bfd6f31392",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  tamil: {
    agent_code: "97243464-3347-4837-bc36-2c2cb602c45f",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  telugu: {
    agent_code: "337998ce-2419-4faa-b675-05e9aa486ed7",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  kannada: {
    agent_code: "8d761549-6a28-4f87-9fb4-3632ece5ca5f",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  marathi: {
    agent_code: "97d6cb4c-950b-4a12-bb09-2456345e9a8e",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  bengali: {
    agent_code: "de1f7944-9741-42d7-a977-6b86a6dc4e6d",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  gujarati: {
    agent_code: "4c0ae6b5-8a80-4e0c-bebf-c219520ff403",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  punjabi: {
    agent_code: "071b8532-5f5c-484d-a1f7-3229800988b6",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  malayalam: {
    agent_code: "7bd00595-c058-47de-96ce-d59ccfcb5cb7",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  english: {
    agent_code: "20b46f4d-5c3f-4313-a6bc-df9982358b36",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
};

export const LIVEKIT_API = "/api/livekit/create-room";

/* ─── Use-case agent configs ── */
export const UC_AGENTS = {
  "cart-abandonment": {
    agent_code: "c442d429-5f4d-47dc-a38c-3171924689ad",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  support: {
    agent_code: "2d41fc42-8ba4-4302-8964-02229fb6c08d",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "order-confirmation": {
    agent_code: "473577ab-141d-4c1f-b6f8-e980bc54904e",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "order-status": {
    agent_code: "535d58c3-0186-42a5-9540-a94f8035ab47",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  telesales: {
    agent_code: "c0a5fb1e-5bad-4a5a-959c-7fc5332a2448",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  collections: {
    agent_code: "cac0a507-5792-41aa-8782-2270d1327bba",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "insurance-renewals": {
    agent_code: "497f3745-4f71-45b3-bdd7-0a279a00c401",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "real-estate": {
    agent_code: "52d48724-e560-4be5-903d-8ba26303fd4f",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  recruitment: {
    agent_code: "fd808623-e212-4513-94e4-439c0e662a3a",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "kyc-onboarding": {
    agent_code: "6160ef1c-9a09-49a5-8528-bc2082e3e590",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "delivery-ndr": {
    agent_code: "b73112f8-0639-4cb9-adbe-3604c48f683f",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  healthcare: {
    agent_code: "65e69a90-58d7-4cb6-965a-1224ca25835d",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "feedback-csat": {
    agent_code: "d803260f-deaa-4058-92d2-616543a01a6a",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  "event-reminders": {
    agent_code: "eb3d2ee2-4f20-44b8-a564-b303909d3ebc",
    schema_name: "09483b13-47ac-47b2-95cf-4ca89b3debfa",
  },
  ecommerce: {
    agent_code: "4de34814-2439-4b63-8492-8322c776eba2",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  cod: {
    agent_code: "3639be10-6f85-4737-94ee-ab64f17655b1",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
};

/* ─── Use Cases data ──────────────────────────────────────────── */
export const USE_CASES = [
  {
    id: "cart-abandonment",
    label: "Cart Abandonment",
    industry: "E-commerce · D2C · Retail",
    metric: "3.2×",
    metricLabel: "revenue recovered vs email-only",
    quote: '"43% of abandoned carts recovered — from leads we\'d given up on."',
    caseStudyHref: "/case-studies/ecommerce-cart-recovery",
    desc: "Agni calls abandoned cart customers within 5 minutes — while intent is still live. Handles price objections, offers alternatives, and closes the sale on the call. In Hinglish, Hindi, or English.",
    vs: [
      { val: "43%", label: "cart\nrecovery rate", accent: true },
      { val: "₹60", label: "cost per\nrecovered order" },
    ],
    features: [
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Instant Callback",
        desc: "Calls within 5 minutes of abandon — when intent is still hot.",
      },
      {
        icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z",
        title: "Live Discount Offers",
        desc: "Authorised to offer tiered discounts mid-call based on cart value.",
      },
      {
        icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        title: "Objection Handling",
        desc: "Handles price, delivery, and trust objections in Hinglish naturally.",
      },
      {
        icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        title: "Multi-step Cadence",
        desc: "Day 1 call → Day 2 SMS → Day 3 final call — fully automated.",
      },
    ],
  },
  {
    id: "support",
    label: "Customer Support",
    industry: "Telecom · D2C · Healthcare",
    metric: "70%",
    metricLabel: "queries automated",
    quote: '"15 agents now handle what 50 couldn\'t. CSAT went from 68 to 91."',
    caseStudyHref: "/case-studies/telecom-customer-support",
    desc: "Handle thousands of inbound calls simultaneously in any Indian language. Zero hold time. 24/7. Your team focuses on what actually needs a human.",
    vs: [
      { val: "₹5L", label: "saved per month\n(50-agent team)", accent: true },
      { val: "24/7", label: "availability\nno shifts" },
    ],
    features: [
      {
        icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
        title: "Multilingual IVR",
        desc: "Caller speaks in their language. Agni detects and responds in kind.",
      },
      {
        icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
        title: "Smart Escalation",
        desc: "Knows when to hand off. Transfers with full context — no repeat.",
      },
      {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "Live Dashboards",
        desc: "Real-time sentiment, CSAT, resolution rates. All in one place.",
      },
      {
        icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "90%+ CSAT",
        desc: "Customers can't tell it's AI — or they don't care because it actually helps.",
      },
    ],
  },
  {
    id: "order-confirmation",
    label: "Order Confirmation",
    industry: "E-commerce · D2C · Logistics",
    metric: "94%",
    metricLabel: "COD confirmation rate",
    quote:
      '"RTO dropped from 28% to 9%. Every order verified in under 2 minutes."',
    caseStudyHref: "/case-studies/logistics-delivery-support",
    desc: "Call every COD order before dispatch. Confirm intent, address, and delivery slot — automatically. Cuts return rate, prevents fake orders, protects margin.",
    vs: [
      { val: "9%", label: "RTO after Agni\n(was 28%)", accent: true },
      { val: "₹5", label: "cost per\nconfirmation call" },
    ],
    features: [
      {
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "COD Verification",
        desc: "Confirms intent, payment readiness, and address before dispatch.",
      },
      {
        icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
        title: "Address Confirmation",
        desc: "Reads back address, corrects mistakes, saves re-dispatch cost.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Slot Booking",
        desc: "Books delivery windows based on customer availability — automated.",
      },
      {
        icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
        title: "Fraud Detection",
        desc: "Flags unusual patterns — repeated fake orders by phone number.",
      },
    ],
  },
  {
    id: "order-status",
    label: "Order Status",
    industry: "E-commerce · D2C · 3PL",
    metric: "Instant",
    metricLabel: "response — zero hold time",
    quote:
      '"8-minute queue wait is now zero. Customers check status in 30 seconds."',
    caseStudyHref: "/case-studies/logistics-delivery-support",
    desc: 'Handle all "Where is my order?" calls automatically. Agni pulls live tracking, explains delays, and reschedules if needed — without a human agent.',
    vs: [
      { val: "0 sec", label: "hold time\n(was 8+ min)", accent: true },
      { val: "80%", label: "WISMO calls\nautomated" },
    ],
    features: [
      {
        icon: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z",
        title: "Live Tracking Pull",
        desc: "Pulls real-time status from your OMS mid-call.",
      },
      {
        icon: "M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Delay Explanation",
        desc: "Explains delays in plain language — no scripted dead ends.",
      },
      {
        icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        title: "Rescheduling",
        desc: "Books the next delivery slot without agent handoff.",
      },
      {
        icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
        title: "Proactive Alerts",
        desc: "Outbound calls before customers call you — handles exceptions early.",
      },
    ],
  },
  {
    id: "telesales",
    label: "Telesales",
    industry: "EdTech · Real Estate · Insurance",
    metric: "3×",
    metricLabel: "lead conversion vs manual team",
    quote:
      '"Agni qualified more leads in a week than 45 callers did in a month."',
    caseStudyHref: "/case-studies/edtech-telesales",
    desc: "Agni qualifies leads, handles objections, and books appointments — across 10+ Indian languages, 24/7. At a fraction of the cost.",
    vs: [
      { val: "₹400", label: "cost per SQL\nwith Agni", accent: true },
      { val: "₹1,600", label: "cost per SQL\nwith humans" },
    ],
    features: [
      {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "Lead Qualification",
        desc: "Filters hot leads. Asks qualifying questions in any language.",
      },
      {
        icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        title: "Objection Handling",
        desc: "Trained on real Indian sales calls. Handles price, timing, competitor objections.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Appointment Booking",
        desc: "Integrates with your CRM. Books, reschedules, confirms — automatically.",
      },
      {
        icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
        title: "Hinglish-first",
        desc: "Switches between Hindi, English, and regional languages mid-call naturally.",
      },
    ],
  },
  {
    id: "collections",
    label: "EMI Collections",
    industry: "NBFC · Banks · Fintech",
    metric: "40%",
    metricLabel: "higher recovery rate",
    quote:
      '"From 55% recovery to 77% — automated, compliant, in three languages."',
    caseStudyHref: "/case-studies/nbfc-emi-collections",
    desc: "RBI-compliant EMI reminders and collections calls at scale. Enforces call windows, records every call, and handles consent automatically.",
    vs: [
      { val: "₹400", label: "cost per\nrecovery", accent: true },
      { val: "₹1,600", label: "manual\ncollections" },
    ],
    features: [
      {
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        title: "RBI Compliant",
        desc: "8AM–7PM call windows enforced. Max 2 calls/day. Consent-first, always.",
      },
      {
        icon: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
        title: "2-Year Recording",
        desc: "Every call recorded and stored securely in India for RBI compliance.",
      },
      {
        icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
        title: "UPI Payment Links",
        desc: "Sends payment link during call. Tracks payment status in real time.",
      },
      {
        icon: "M13 10V3L4 14h7v7l9-11h-7z",
        title: "Emotion-Aware",
        desc: "Detects frustration, adapts tone. Firm but empathetic — like your best collector.",
      },
    ],
  },
  {
    id: "insurance-renewals",
    label: "Insurance Renewals",
    industry: "Insurance · BFSI · IRDAI",
    metric: "2.8×",
    metricLabel: "renewal conversion vs broker team",
    quote:
      '"Outperforming the entire broker team at ₹6 per call — IRDAI compliant."',
    caseStudyHref: "/case-studies/insurance-renewal-outbound",
    desc: "Reach every policy holder before renewal — in their language. IRDAI-compliant scripts, enforced call windows, automatic retry cadence. Motor, health, life.",
    vs: [
      { val: "₹6", label: "cost per call\nfully loaded", accent: true },
      { val: "50K+", label: "policies\ncontacted/month" },
    ],
    features: [
      {
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        title: "IRDAI Compliant",
        desc: "Pre-approved scripts. 8AM–7PM window. Consent-first approach.",
      },
      {
        icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        title: "Renewal Reminders",
        desc: "30, 15, 7, 1-day cadence. Automated retry on no-answer.",
      },
      {
        icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
        title: "Payment Link on Call",
        desc: "Sends renewal payment link during conversation. Tracks completion.",
      },
      {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "Lapsed Policy Win-back",
        desc: "Separate winback flow for lapsed policies with higher-intent scripts.",
      },
    ],
  },
  {
    id: "real-estate",
    label: "Real Estate",
    industry: "Real Estate · PropTech · Developers",
    metric: "5×",
    metricLabel: "site visits from same lead pool",
    quote:
      '"Called every portal lead within 4 minutes. Qualified before humans ever picked up."',
    caseStudyHref: "/case-studies/realestate-site-visits",
    desc: "Call every portal lead in under 4 minutes. Qualify budget, location, timeline — and book a site visit. Your sales team only meets pre-qualified, motivated buyers.",
    vs: [
      { val: "<4 min", label: "lead response\ntime", accent: true },
      { val: "₹700", label: "cost per site\nvisit booked" },
    ],
    features: [
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Instant Lead Response",
        desc: "Calls portal leads within 4 minutes — before the competition does.",
      },
      {
        icon: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
        title: "Budget Qualification",
        desc: "Asks budget, location, timeline, family size — natural conversation.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Site Visit Booking",
        desc: "Books, confirms, and reminds — CRM-integrated with your calendar.",
      },
      {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "Lead Scoring",
        desc: "Hot/warm/cold classification delivered directly to your sales team.",
      },
    ],
  },
  {
    id: "recruitment",
    label: "Recruitment",
    industry: "HR · Staffing · Enterprises",
    metric: "10×",
    metricLabel: "screening speed vs manual calls",
    quote:
      '"Screened 800 applicants in 4 hours. Team only spoke to the top 60."',
    caseStudyHref: "/case-studies",
    desc: "Screen hundreds of job applicants simultaneously. Agni checks shift availability, location, experience, and salary expectations — routing the best candidates to your HR team.",
    vs: [
      { val: "₹12", label: "cost per applicant\nscreened", accent: true },
      { val: "800+", label: "screenings\nin one session" },
    ],
    features: [
      {
        icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
        title: "Availability Check",
        desc: "Confirms shift, location, salary expectation, joining date.",
      },
      {
        icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
        title: "Language-matched",
        desc: "Speaks to each applicant in their preferred language automatically.",
      },
      {
        icon: "M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z",
        title: "Auto-disqualify",
        desc: "Filters out candidates who miss mandatory requirements instantly.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Interview Scheduling",
        desc: "Books interview slots for qualified candidates on the spot.",
      },
    ],
  },
  {
    id: "kyc-onboarding",
    label: "KYC & Onboarding",
    industry: "Fintech · NBFC · Digital Lending",
    metric: "60%",
    metricLabel: "reduction in KYC drop-off",
    quote: '"Onboarding time cut from 22 minutes to 11. Drop-off down 60%."',
    caseStudyHref: "/case-studies/fintech-kyc-verification",
    desc: "Guide customers through video KYC, document upload, and consent — in their language, any hour. Converts applications that would otherwise be abandoned.",
    vs: [
      { val: "11 min", label: "avg onboarding\ntime (was 22)", accent: true },
      { val: "4 langs", label: "supported\nout of the box" },
    ],
    features: [
      {
        icon: "M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c0 1.306.835 2.417 2 2.83V17h2v-1",
        title: "Video KYC Guidance",
        desc: "Walks customers through each step — in Hindi, Tamil, Bengali.",
      },
      {
        icon: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
        title: "Document Upload",
        desc: "Explains requirements and confirms each upload step by step.",
      },
      {
        icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
        title: "DPDP Consent",
        desc: "Collects and logs explicit digital consent per DPDP Act 2023.",
      },
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "24/7 Availability",
        desc: "KYC happens when the customer is ready — no shift dependency.",
      },
    ],
  },
  {
    id: "delivery-ndr",
    label: "Delivery & NDR",
    industry: "Logistics · D2C · 3PL",
    metric: "71%",
    metricLabel: "NDR resolution rate (was 34%)",
    quote: '"₹3 per call. NDR resolution went from 34% to 71% in two weeks."',
    caseStudyHref: "/case-studies/logistics-delivery-support",
    desc: "Automate delivery rescheduling, address correction, and NDR follow-up calls in 8 languages. Cuts return rate, improves last-mile margin, reduces ops overhead.",
    vs: [
      { val: "₹3", label: "cost per call\nfully loaded", accent: true },
      { val: "8 langs", label: "supported for\ndelivery comms" },
    ],
    features: [
      {
        icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
        title: "Address Correction",
        desc: "Confirms or corrects delivery address before re-attempt.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Slot Rescheduling",
        desc: "Books next delivery slot synced with logistics partner.",
      },
      {
        icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
        title: "8-Language Support",
        desc: "Speaks the local language of every last-mile delivery zone.",
      },
      {
        icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
        title: "NDR Analytics",
        desc: "Tracks failure reason, reattempt rate, and resolution speed.",
      },
    ],
  },
  {
    id: "healthcare",
    label: "Healthcare",
    industry: "Hospitals · Pharma · Diagnostics",
    metric: "38%",
    metricLabel: "improvement in prescription adherence",
    quote:
      '"Catching complications before they become emergencies. 1.2L patients/month."',
    caseStudyHref: "/case-studies/pharma-prescription-followup",
    desc: "Post-discharge follow-up, medication reminders, and appointment confirmations — in Tamil, Telugu, Hindi. Reduces readmissions, improves adherence, scales care.",
    vs: [
      { val: "22%", label: "readmission\nreduction", accent: true },
      { val: "1.2L", label: "patients\nper month" },
    ],
    features: [
      {
        icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
        title: "Post-discharge Follow-up",
        desc: "Checks symptoms and medication adherence within 48h of discharge.",
      },
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Prescription Reminders",
        desc: "Daily reminders for chronic condition patients — in local language.",
      },
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "Appointment Reminders",
        desc: "Confirms OPD appointments, reduces no-show rate by 40%.",
      },
      {
        icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
        title: "Complication Screening",
        desc: "Flags concerning symptoms for urgent human escalation.",
      },
    ],
  },
  {
    id: "feedback-csat",
    label: "Feedback & CSAT",
    industry: "All Industries · Post-sale",
    metric: "4×",
    metricLabel: "higher response rate vs SMS surveys",
    quote:
      '"68% survey response rate. In the customer\'s own language, right after the experience."',
    caseStudyHref: "/case-studies",
    desc: "Collect CSAT, NPS, and product feedback via outbound voice. Response rate far exceeds SMS or email. Customers actually talk — and tell you what's wrong.",
    vs: [
      { val: "68%", label: "survey response\nrate (vs 12% SMS)", accent: true },
      { val: "4 min", label: "avg call\nduration" },
    ],
    features: [
      {
        icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
        title: "CSAT & NPS",
        desc: "Collects rating, reason, and verbatim feedback — structured output.",
      },
      {
        icon: "M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z",
        title: "Verbatim Capture",
        desc: "Records and transcribes open-ended feedback for qualitative analysis.",
      },
      {
        icon: "M13 10V3L4 14h7v7l9-11h-7z",
        title: "Auto-escalation",
        desc: "Scores below 3 trigger immediate escalation to retention team.",
      },
      {
        icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        title: "Triggered Surveys",
        desc: "Fires automatically post-delivery, post-service, post-payment.",
      },
    ],
  },
  {
    id: "event-reminders",
    label: "Event Reminders",
    industry: "EdTech · SaaS · Events · Clinics",
    metric: "85%",
    metricLabel: "show rate (was 52%)",
    quote:
      '"Show rate jumped from 52% to 85%. No manual calling — fully automated."',
    caseStudyHref: "/case-studies",
    desc: "Automate event reminders, demo confirmations, and appointment follow-ups. Multi-step cadence: 48h → 24h → 2h before. Cuts no-shows dramatically.",
    vs: [
      { val: "85%", label: "show rate\n(was 52%)", accent: true },
      { val: "₹4", label: "cost per\nreminder call" },
    ],
    features: [
      {
        icon: "M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z",
        title: "3-Step Cadence",
        desc: "48h, 24h, and 2h reminders — automated, no human needed.",
      },
      {
        icon: "M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9",
        title: "Webinar Confirmation",
        desc: "Confirms attendance, sends link, answers basic questions.",
      },
      {
        icon: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
        title: "Clinic Follow-up",
        desc: "Appointment confirmations in the patient's own language.",
      },
      {
        icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15",
        title: "Rescheduling",
        desc: "If the customer can't attend, books the next available slot.",
      },
    ],
  },
  {
    id: "ecommerce",
    label: "E-commerce",
    industry: "Shopify · D2C · Retail",
    metric: "4.1×",
    metricLabel: "revenue per customer vs email-only",
    quote:
      '"Shopify orders confirmed, carts recovered, reviews collected — all in Hinglish. Zero manual effort."',
    caseStudyHref: "/case-studies/ecommerce-cart-recovery",
    desc: "Agni connects directly to your Shopify store: calls abandoned carts, confirms COD orders, handles WISMO queries, and collects post-delivery reviews — in Hinglish, Hindi, or English.",
    vs: [
      { val: "43%", label: "cart recovery\nrate", accent: true },
      { val: "₹50", label: "avg cost per\nconversion" },
    ],
    features: [
      {
        icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z",
        title: "Shopify Integration",
        desc: "Syncs orders, cart events, and customer data from Shopify in real time.",
      },
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Instant Cart Recovery",
        desc: "Calls within 5 minutes of abandon — while purchase intent is still live.",
      },
      {
        icon: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "COD Verification",
        desc: "Confirms every COD order before dispatch. Cuts RTO from day one.",
      },
      {
        icon: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
        title: "Review Collection",
        desc: "Automated post-delivery calls for product ratings and feedback.",
      },
    ],
  },
  {
    id: "cod",
    label: "COD",
    industry: "E-commerce · D2C · Quick Commerce",
    metric: "68%",
    metricLabel: "reduction in COD returns",
    quote:
      '"RTO dropped from 31% to 10%. Every COD order verified before dispatch — at ₹5 per call."',
    caseStudyHref: "/case-studies/logistics-delivery-support",
    desc: "Call every Cash on Delivery order the moment it hits your system. Confirm intent, verify address, and offer a prepaid conversion — before it ever reaches the warehouse.",
    vs: [
      { val: "10%", label: "RTO after Agni\n(was 31%)", accent: true },
      { val: "₹5", label: "cost per\nverification call" },
    ],
    features: [
      {
        icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
        title: "Instant Verification",
        desc: "Calls within minutes of COD order placement — while intent is fresh.",
      },
      {
        icon: "M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0zM15 11a3 3 0 11-6 0 3 3 0 016 0z",
        title: "Address Confirmation",
        desc: "Reads back delivery address. Catches wrong pin codes before dispatch.",
      },
      {
        icon: "M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z",
        title: "Prepaid Conversion",
        desc: "Offers UPI/card mid-call. Converts COD to prepaid — zero human touch.",
      },
      {
        icon: "M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z",
        title: "Fraud Detection",
        desc: "Flags repeat fake-COD patterns by phone number and pin code.",
      },
    ],
  },
];

/* ─── Benchmark Data ────────────────────────────────────────── */
export const BENCHMARK_CONFIG = {
  COLORS: {
    agni: "#e8572a",
    bolna: "#5cd9a4",
    squadstack: "#67c7eb",
    retell: "#c084fc",
    sarvam: "#f5a623",
  },
  NAMES: {
    agni: "agni",
    bolna: "Bolna AI",
    squadstack: "SquadStack",
    retell: "Retell AI",
    sarvam: "Sarvam AI",
  },
};

export const BENCHMARK_STATS = {
  SPEED: [
    {
      id: "agni",
      x: 280,
      y: 96,
      r: 18,
      tip: {
        Latency: "<300ms",
        Quality: "96%",
        Architecture: "India-first voice orchestration",
      },
    },
    {
      id: "bolna",
      x: 500,
      y: 84,
      r: 15,
      tip: {
        Latency: "~500ms",
        Quality: "84%",
        Architecture: "India voice infrastructure",
      },
    },
    {
      id: "squadstack",
      x: 800,
      y: 88,
      r: 14,
      tip: {
        Latency: "~800ms",
        Quality: "88%",
        Architecture: "600M real Indian calls trained",
      },
    },
    {
      id: "retell",
      x: 700,
      y: 84,
      r: 13,
      tip: {
        Latency: "~700ms",
        Quality: "84%",
        Architecture: "Global multi-vendor stack",
      },
    },
    {
      id: "sarvam",
      x: 900,
      y: 82,
      r: 13,
      tip: {
        Latency: "~900ms",
        Quality: "82%",
        Architecture: "Full-stack LLM + Speech (slow)",
      },
    },
  ],
  EMOTION: [
    {
      id: "agni",
      x: 92,
      y: 95,
      r: 20,
      tip: {
        Emotion: "Orchestrated. Adapts mid-call.",
        Dialects: "50+ incl. Hinglish, Gulf Arabic",
        "India langs": "10+ natively",
      },
    },
    {
      id: "bolna",
      x: 75,
      y: 60,
      r: 15,
      tip: {
        Emotion: "Model-level only",
        Dialects: "10 languages",
        "India langs": "10 (basic)",
      },
    },
    {
      id: "squadstack",
      x: 80,
      y: 85,
      r: 14,
      tip: {
        Emotion: "Trained on 600M calls",
        Dialects: "India-specific",
        "India langs": "10+",
      },
    },
    {
      id: "sarvam",
      x: 95,
      y: 40,
      r: 15,
      tip: {
        Emotion: "Limited emotion",
        Dialects: "22 Indian languages",
        "India langs": "22 (best coverage)",
      },
    },
    {
      id: "retell",
      x: 30,
      y: 65,
      r: 12,
      tip: {
        Emotion: "Text-cue based",
        Dialects: "Limited Indian",
        "India langs": "~3",
      },
    },
  ],
  COST: [
    {
      id: "agni",
      x: 4,
      y: 94,
      r: 18,
      tip: {
        "Cost/min": "₹8 all-in",
        Features: "94%",
        Includes: "TTS+LLM+emotion+telephony",
      },
    },
    {
      id: "bolna",
      x: 7,
      y: 78,
      r: 15,
      tip: {
        "Cost/min": "₹7–12/min",
        Features: "78%",
        Includes: "Platform+usage. Separate billing.",
      },
    },
    {
      id: "squadstack",
      x: 15,
      y: 86,
      r: 13,
      tip: {
        "Cost/min": "₹12–20 custom",
        Features: "86%",
        Includes: "Enterprise only. All-in.",
      },
    },
    {
      id: "retell",
      x: 22,
      y: 70,
      r: 12,
      tip: {
        "Cost/min": "₹13–25 real",
        Features: "70%",
        Includes: "Base $0.08 → 3× with stacking",
      },
    },
    {
      id: "sarvam",
      x: 10,
      y: 75,
      r: 12,
      tip: {
        "Cost/min": "₹8–15/min",
        Features: "75%",
        Includes: "Enterprise mostly. Limited SMB.",
      },
    },
  ],
};

export const CLIENT_LOGOS = [
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe8fdae4086e455f86e089.svg",
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe8fda6ca44fd334ae0016.png",
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe8fda114de79afe18dd53.png",
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe8fdabc1f77cc3518db93.webp",
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69fe8fda3449086cc1d163c3.png",
  "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69feffd7054a6c3d904f99cd.png",
  // "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69feffd77285562721e6fe0a.png",
  // "https://assets.cdn.filesafe.space/LK2LrQP5tkIZ3ahmumnr/media/69feffd7a7b9e0385a225baa.png",
  "https://assets.cdn.filesafe.space/3Mh94ewIWZaOQuAxTDt4/media/6a0850b3ea36308bcf800fa1.png",
  "https://assets.cdn.filesafe.space/3Mh94ewIWZaOQuAxTDt4/media/6a0850b3c56db4013f8559fd.png",
  // emperium
  "https://assets.cdn.filesafe.space/3Mh94ewIWZaOQuAxTDt4/media/6a0850b3c56db4013f8559ff.png",
  "https://assets.cdn.filesafe.space/3Mh94ewIWZaOQuAxTDt4/media/6a0850b3c56db4013f8559fe.png",
  "https://assets.cdn.filesafe.space/3Mh94ewIWZaOQuAxTDt4/media/6a0850b3ea36308bcf800fa2.png",
];

export const STATS_MARQUEE_ITEMS = [
  ["<300", "ms latency"],
  ["10+", "Indian languages"],
  ["50+", "accents"],
  ["₹8", "per minute"],
  ["100k+", "daily calls"],
  ["Hinglish", "native"],
  ["India-only", "servers"],
  ["28", "voices"],
];

export const DEMO_WIDGET_CONFIG = {
  API_URL: "/api/livekit/create-room",
  PAYLOAD: {
    agent_code: "8b44f4dc-19ce-4dcc-9f5b-1d639dc45ef6",
    provider: "thunderemotionlite",
    schema_name: "6af30ad4-a50c-4acc-8996-d5f562b6987f",
  },
  VIDEO_URL:
    "https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/6989285267d749bf9ff413c4.mp4",
  DAILY_LIMIT: 5,
  LS_COUNT: "agni_demo_count",
  LS_DATE: "agni_demo_date",
};

export const BENCHMARK_CHART_OPTIONS = {
  speed: {
    xMin: 0,
    xMax: 1200,
    invertX: true,
    yMin: 78,
    yMax: 100,
    xTicks: 6,
    yTicks: 5,
    xFmt: (v) => Math.round(v) + "ms",
    yFmt: (v) => v + "%",
    xLabel: "Response Time (faster →)",
    yLabel: "Conversational Quality",
  },
  emotion: {
    xMin: 20,
    xMax: 100,
    invertX: false,
    yMin: 30,
    yMax: 100,
    xTicks: 4,
    yTicks: 4,
    xFmt: (v) => Math.round(v),
    yFmt: (v) => Math.round(v),
    xLabel: "Language & Dialect Coverage →",
    yLabel: "Emotion Depth",
  },
  cost: {
    xMin: 0,
    xMax: 30,
    invertX: true,
    yMin: 60,
    yMax: 100,
    xTicks: 6,
    yTicks: 5,
    xFmt: (v) => "₹" + Math.round(v),
    yFmt: (v) => v + "%",
    xLabel: "Cost per Minute, INR (cheaper →)",
    yLabel: "Feature Completeness",
  },
};
