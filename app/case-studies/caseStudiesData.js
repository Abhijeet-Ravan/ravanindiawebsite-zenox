const CASE_STUDY_CARD_DATA = [
  {
    slug: "nbfc-emi-collections",
    industry: "NBFC",
    vertical: "Collections",
    type: "B2B",
    company: "Mid-size NBFC",
    location: "Mumbai",
    state: "Maharashtra",
    headline: "40% higher EMI recovery. Zero RBI violations.",
    tagline:
      "From 55% recovery to 77% — automated, compliant, in three languages.",
    metrics: [
      { val: "40%", label: "higher recovery rate" },
      { val: "₹400", label: "cost per recovery" },
      { val: "2M+", label: "calls/month" },
    ],
    tags: ["RBI Compliant", "Hindi", "Marathi", "Collections"],
    accent: "#e8572a",
  },
  {
    slug: "edtech-telesales",
    industry: "EdTech",
    vertical: "Telesales",
    type: "B2C",
    company: "Online Education Platform",
    location: "Bengaluru",
    state: "Karnataka",
    headline: "3× lead conversion. In the languages students actually speak.",
    tagline:
      "Hinglish, Kannada, Tamil — Agni qualified more leads in a week than 45 callers did in a month.",
    metrics: [
      { val: "3×", label: "lead conversion" },
      { val: "₹400", label: "cost per SQL" },
      { val: "12,000", label: "calls in one day" },
    ],
    tags: ["Telesales", "Hinglish", "Kannada", "Tamil"],
    accent: "#e8572a",
  },
  {
    slug: "telecom-customer-support",
    industry: "Telecom",
    vertical: "Customer Support",
    type: "B2C",
    company: "Regional Telecom Operator",
    location: "Hyderabad",
    state: "Telangana",
    headline: "70% of support queries automated. CSAT went from 68 to 91.",
    tagline:
      "Telugu-first IVR replacement. Zero hold time. 15 agents now handle what 50 couldn't.",
    metrics: [
      { val: "70%", label: "queries automated" },
      { val: "91", label: "CSAT score" },
      { val: "₹5L", label: "saved/month" },
    ],
    tags: ["Support", "Telugu", "Hindi", "IVR"],
    accent: "#e8572a",
  },
  {
    slug: "insurance-renewal-outbound",
    industry: "Insurance",
    vertical: "Renewals",
    type: "B2C",
    company: "General Insurance Distributor",
    location: "Pune",
    state: "Maharashtra",
    headline: "2.8× renewal rate on motor policies. At ₹6 per call.",
    tagline:
      "IRDAI-compliant renewal reminders in Hindi, Marathi, and Hinglish — outperforming the entire broker team.",
    metrics: [
      { val: "2.8×", label: "renewal conversion" },
      { val: "₹6", label: "cost per call" },
      { val: "50K+", label: "policies contacted/mo" },
    ],
    tags: ["Insurance", "IRDAI", "Renewals", "Hindi"],
    accent: "#e8572a",
  },
  {
    slug: "realestate-site-visits",
    industry: "Real Estate",
    vertical: "Site Visit Booking",
    type: "B2C",
    company: "Mid-market Real Estate Developer",
    location: "Gurugram",
    state: "Haryana",
    headline: "5× more site visit bookings from the same lead pool.",
    tagline:
      "Agni called every portal lead within 4 minutes — qualifying budget, location preference, and timeline — before a human ever picked up.",
    metrics: [
      { val: "5×", label: "site visits booked" },
      { val: "<4 min", label: "lead response time" },
      { val: "₹700", label: "cost per visit booked" },
    ],
    tags: ["Real Estate", "Lead Qualification", "Hinglish", "Hindi"],
    accent: "#e8572a",
  },
  {
    slug: "logistics-delivery-support",
    industry: "Logistics",
    vertical: "Delivery Support",
    type: "B2B2C",
    company: "D2C Logistics Platform",
    location: "Delhi NCR",
    state: "Delhi",
    headline: "NDR resolution rate jumped from 34% to 71%.",
    tagline:
      "Automated delivery rescheduling and address confirmation calls — in 8 languages, at ₹3 per call.",
    metrics: [
      { val: "71%", label: "NDR resolution rate" },
      { val: "₹3", label: "cost per call" },
      { val: "8", label: "languages supported" },
    ],
    tags: ["Logistics", "NDR", "D2C", "B2B2C"],
    accent: "#e8572a",
  },
  {
    slug: "pharma-prescription-followup",
    industry: "Pharma",
    vertical: "Patient Followup",
    type: "B2B2C",
    company: "Hospital Chain",
    location: "Chennai",
    state: "Tamil Nadu",
    headline: "Prescription adherence up 38%. Readmissions down 22%.",
    tagline:
      "Post-discharge followup calls in Tamil, Telugu, and Hindi — catching complications before they become emergencies.",
    metrics: [
      { val: "38%", label: "adherence improvement" },
      { val: "22%", label: "readmission reduction" },
      { val: "1.2L", label: "patients/month" },
    ],
    tags: ["Healthcare", "Tamil", "Telugu", "Patient Engagement"],
    accent: "#e8572a",
  },
  {
    slug: "fintech-kyc-verification",
    industry: "Fintech",
    vertical: "KYC & Onboarding",
    type: "B2B",
    company: "Digital Lending Startup",
    location: "Bengaluru",
    state: "Karnataka",
    headline: "KYC drop-off reduced by 60%. Onboarding in 11 minutes.",
    tagline:
      "Agni guides applicants through video KYC, document upload, and consent — in their own language, at any hour.",
    metrics: [
      { val: "60%", label: "lower KYC drop-off" },
      { val: "11 min", label: "avg onboarding time" },
      { val: "4 langs", label: "supported" },
    ],
    tags: ["Fintech", "KYC", "DPDP", "Onboarding"],
    accent: "#e8572a",
  },
  {
    slug: "ecommerce-cart-recovery",
    industry: "E-commerce",
    vertical: "Cart Recovery",
    type: "B2C",
    company: "D2C Fashion Brand",
    location: "Bengaluru",
    state: "Karnataka",
    headline: "3.2× revenue recovered. 43% cart recovery rate.",
    tagline:
      "A D2C brand recovered ₹4.2 Cr in 30 days — by calling abandoned carts within 5 minutes, in Hinglish.",
    metrics: [
      { val: "3.2×", label: "revenue recovered" },
      { val: "43%", label: "cart recovery rate" },
      { val: "₹60", label: "cost per recovered order" },
    ],
    tags: ["E-commerce", "Cart Recovery", "D2C", "Hinglish"],
    accent: "#e8572a",
  },
];

const CASE_STUDY_DETAIL_DATA_BY_SLUG = {
  "nbfc-emi-collections": {
    industry: "NBFC",
    vertical: "Collections",
    type: "B2B",
    company: "Mid-size NBFC",
    location: "Mumbai",
    state: "Maharashtra",
    employees: "200–500",
    usecase: "EMI Recovery Automation",
    headline: "40% higher EMI recovery. Zero RBI violations.",
    tagline:
      "From 55% recovery to 77% — automated, compliant, in three languages.",
    tags: ["RBI Compliant", "Hindi", "Marathi", "Collections", "BFSI"],
    metrics: [
      {
        val: "40%",
        label: "higher recovery rate",
        sub: "vs previous manual process",
      },
      {
        val: "₹400",
        label: "cost per recovery",
        sub: "down from ₹1,600 with humans",
      },
      { val: "2M+", label: "calls per month", sub: "fully automated" },
      { val: "0", label: "RBI violations", sub: "since day one of deployment" },
    ],
    challenge:
      "A Mumbai-based NBFC with a ₹400 crore book was struggling with EMI recovery rates stuck below 55%. Their 120-agent collections floor was expensive — fully loaded cost of ₹1,600 per recovered account — and couldn't scale during peak cycle weeks without quality dropping. Calls happened almost entirely in Hindi, leaving a large Marathi-speaking borrower base feeling alienated and less likely to comply. The bigger risk: sporadic call-window violations were creating real regulatory exposure.",
    solution: `Agni was deployed as the first-touch collections layer. Every delinquent account receives an Agni call before a human agent is ever involved.

The system enforces RBI rules automatically: calls only between 8AM–7PM, maximum two per day per number, with every call opened by a DPDP-compliant consent disclosure in the borrower's detected language. It switches fluently between Hindi, Marathi, and Hinglish mid-call based on borrower response.

For accounts showing payment intent, Agni sends a UPI payment link during the live call and tracks completion in real time. Every call is recorded and stored for 2 years on India-only servers.

Human agents now handle only the 23% of accounts that escalate — with full call context handed over automatically.`,
    results: `Within 90 days, EMI recovery rate climbed from 55% to 77%. Cost per recovered account dropped from ₹1,600 to ₹400 — a 75% reduction. The collections team went from 120 agents to 25 senior specialists handling genuine escalations only.

Monthly headcount savings: ₹48 lakh. Zero RBI compliance incidents since deployment.

The Marathi-language cohort — previously the worst-performing segment — became the second-best performing segment within 60 days.`,
    quote: {
      text: "We used to dread RBI audits. Now we welcome them. Every call is documented, timed within the window, and opens with consent. We couldn't do this at scale with humans.",
      role: "Head of Collections, NBFC (Mumbai)",
    },
    sidebar: {
      industry: "NBFC / BFSI",
      model: "B2B",
      location: "Mumbai, Maharashtra",
      languages: "Hindi, Marathi, Hinglish",
      compliance: "RBI, DPDP, TRAI",
      deployed: "Q3 2024",
    },
  },

  "edtech-telesales": {
    industry: "EdTech",
    vertical: "Telesales",
    type: "B2C",
    company: "Online Education Platform",
    location: "Bengaluru",
    state: "Karnataka",
    employees: "100–200",
    usecase: "Outbound Lead Qualification",
    headline: "3× lead conversion. In the languages students actually speak.",
    tagline:
      "Hinglish, Kannada, Tamil — Agni qualified more leads in a week than 45 callers did in a month.",
    tags: ["Telesales", "Hinglish", "Kannada", "Tamil", "EdTech"],
    metrics: [
      {
        val: "3×",
        label: "lead conversion rate",
        sub: "vs manual English-only calls",
      },
      { val: "₹400", label: "cost per SQL", sub: "down from ₹1,600 manual" },
      {
        val: "12,000",
        label: "calls in a single day",
        sub: "peak enrollment season",
      },
      {
        val: "24/7",
        label: "availability",
        sub: "no shift gaps, no attrition",
      },
    ],
    challenge:
      "A Bengaluru-based online education platform had a massive inbound lead pool from portal campaigns — but a 45-person calling team that could only reach 30% of leads before they went cold. All calls were in English or metro Hindi. Their Tamil Nadu and Karnataka cohorts — acquired at high CAC — were barely contacted. Lead-to-qualified-demo conversion was 8%. Attrition among callers was 60% annually.",
    solution: `Agni was trained on the full course catalog, scholarship schemes, payment plans, objection responses, and competitor comparisons. Four language variants were deployed: Hinglish for urban leads, Hindi for Tier-2 cities, Kannada for Karnataka portal leads, and Tamil for Tamil Nadu.

Every new lead is called within 5 minutes of form submission. Agni qualifies intent, identifies the right course, handles pricing and EMI objections, and books a 30-minute demo with a human counselor. Leads not ready to book are put on a nurture sequence with scheduled follow-up calls.

The 45 callers were redeployed as course counselors — higher-value work with a 40% lower attrition rate.`,
    results: `Lead-to-qualified-demo conversion went from 8% to 24% in 60 days. Cost per SQL dropped from ₹1,600 to ₹400. Tamil Nadu — previously the worst-converting region — became the top-converting region within 90 days.

During the July enrollment peak, Agni handled 12,000 calls in a single day. The prior team's maximum capacity was 1,800.`,
    quote: {
      text: "Our Tamil Nadu conversion rate was embarrassing before — we had no Tamil speakers on the team. Within six weeks of deploying Agni, Tamil Nadu became our #1 converting region.",
      role: "VP Growth, EdTech Platform (Bengaluru)",
    },
    sidebar: {
      industry: "EdTech",
      model: "B2C",
      location: "Bengaluru, Karnataka",
      languages: "Hinglish, Hindi, Kannada, Tamil",
      compliance: "DPDP",
      deployed: "Q2 2024",
    },
  },

  "telecom-customer-support": {
    industry: "Telecom",
    vertical: "Customer Support",
    type: "B2C",
    company: "Regional Telecom Operator",
    location: "Hyderabad",
    state: "Telangana",
    employees: "1,000+",
    usecase: "Inbound IVR Replacement",
    headline: "70% of support queries automated. CSAT went from 68 to 91.",
    tagline:
      "Telugu-first IVR replacement. Zero hold time. 15 agents now handle what 50 couldn't.",
    tags: ["Customer Support", "Telugu", "Hindi", "IVR", "Telecom"],
    metrics: [
      {
        val: "70%",
        label: "queries fully automated",
        sub: "no human handoff required",
      },
      { val: "91", label: "CSAT score", sub: "up from 68 pre-deployment" },
      { val: "₹5L", label: "saved per month", sub: "vs 50-agent support team" },
      { val: "0 sec", label: "hold time", sub: "down from 6-minute average" },
    ],
    challenge:
      "A regional telecom operator was fielding 8,000+ inbound calls daily with a 50-agent team. Average hold time was 6 minutes. CSAT was stuck at 68%. The IVR — press 1 for Hindi, press 2 for English — was hated by customers who spoke Telugu or mixed languages. 80% of calls were about SIM activation, balance, recharge, and billing — repetitive queries eating agent capacity.",
    solution: `Agni replaced the IVR entirely. There are no menus, no press-1 flows. Callers speak naturally. Agni detects the language — Telugu, Hindi, Hinglish, or English — and responds natively from the first word.

For the 70% of queries it fully resolves (balance, plan info, activation status, basic troubleshooting), Agni handles end-to-end. For escalations — billing disputes, device issues, network complaints — it transfers to a human agent with a full context summary in both the customer's language and English. The agent never asks the customer to repeat themselves.`,
    results: `Hold time went from 6 minutes to zero. 70% of all queries resolved without human involvement. The 50-agent team reduced to 15 specialists. CSAT improved from 68 to 91 — largely driven by the Telugu and mixed-language cohort that had previously felt underserved.

Monthly operational savings: ₹5 lakh in headcount. Customer churn in Tier-2 Andhra dropped measurably in Q4.`,
    quote: {
      text: "Our Telugu customers used to hang up when they hit our IVR. Now they can just talk. Our Tier-2 Andhra churn has dropped meaningfully — and we didn't change anything except the voice layer.",
      role: "CX Head, Regional Telecom (Hyderabad)",
    },
    sidebar: {
      industry: "Telecom",
      model: "B2C",
      location: "Hyderabad, Telangana",
      languages: "Telugu, Hindi, Hinglish, English",
      compliance: "TRAI, DPDP",
      deployed: "Q1 2024",
    },
  },

  "insurance-renewal-outbound": {
    industry: "Insurance",
    vertical: "Renewals",
    type: "B2C",
    company: "General Insurance Distributor",
    location: "Pune",
    state: "Maharashtra",
    employees: "50–100",
    usecase: "Motor Policy Renewal Outbound",
    headline: "2.8× renewal rate on motor policies. At ₹6 per call.",
    tagline:
      "IRDAI-compliant renewal reminders in Hindi, Marathi, and Hinglish — outperforming the entire broker team.",
    tags: ["Insurance", "IRDAI", "Renewals", "Hindi", "Marathi"],
    metrics: [
      { val: "2.8×", label: "renewal conversion", sub: "vs broker outreach" },
      {
        val: "₹6",
        label: "cost per outbound call",
        sub: "all-in, voice + LLM",
      },
      {
        val: "50K+",
        label: "policies contacted/month",
        sub: "across Maharashtra",
      },
      {
        val: "22 days",
        label: "avg advance notice",
        sub: "before expiry date",
      },
    ],
    challenge:
      "A Pune-based insurance distributor was relying on relationship managers to manually call policyholders for motor insurance renewals. Coverage was patchy — RMs prioritised high-premium policies, leaving smaller policies to lapse. With 50,000+ active motor policies across Maharashtra, manual outreach could only reach 12% of expiring policies. Renewal rate was 41%.",
    solution: `Agni was trained on the insurer\'s product catalog, premium calculations, and common renewal objections (competitor comparison, price increase, no-claim discount queries). The system automatically calls every policy 22 days, 10 days, and 3 days before expiry.

Calls happen in the policyholder's detected language — Hindi, Marathi, or Hinglish — with IRDAI-compliant disclosures at the opening. Agni can quote the renewal premium, explain NCB calculations, and direct policyholders to a payment link during the live call.

No RM involvement unless a policyholder explicitly requests a callback.`,
    results: `Outreach coverage went from 12% to 94% of expiring policies. Renewal rate climbed from 41% to 73% — a 2.8× improvement. Cost per outbound call: ₹6 all-in. The RM team now handles only high-value commercial policy renewals.`,
    quote: {
      text: "We're now calling every policy, not just the ones RMs remember. The Marathi-speaking cohort — which we'd basically ignored — has a higher renewal rate now than our English-speaking customers.",
      role: "Operations Head, Insurance Distributor (Pune)",
    },
    sidebar: {
      industry: "Insurance",
      model: "B2C",
      location: "Pune, Maharashtra",
      languages: "Hindi, Marathi, Hinglish",
      compliance: "IRDAI, DPDP",
      deployed: "Q3 2024",
    },
  },

  "realestate-site-visits": {
    industry: "Real Estate",
    vertical: "Site Visit Booking",
    type: "B2C",
    company: "Mid-market Real Estate Developer",
    location: "Gurugram",
    state: "Haryana",
    employees: "200–500",
    usecase: "Portal Lead Qualification",
    headline: "5× more site visit bookings from the same lead pool.",
    tagline:
      "Agni called every portal lead within 4 minutes — qualifying budget, preference, and timeline before a human ever picked up.",
    tags: ["Real Estate", "Lead Qualification", "Hinglish", "Hindi"],
    metrics: [
      {
        val: "5×",
        label: "site visits booked",
        sub: "same number of portal leads",
      },
      { val: "<4 min", label: "lead response time", sub: "down from 4+ hours" },
      { val: "₹700", label: "cost per site visit", sub: "down from ₹3,200" },
      {
        val: "68%",
        label: "leads qualified",
        sub: "budget + timeline confirmed",
      },
    ],
    challenge:
      "A Gurugram developer was generating 3,000+ portal leads per month but converting only 4% to site visits. The sales team averaged a 4-hour response time, by which point most leads had already visited a competitor. All calls happened in English — leaving a significant Tier-2 buyer segment (originally from UP, Bihar, Rajasthan) cold. Cost per site visit booking was ₹3,200.",
    solution: `Agni calls every new portal lead within 4 minutes, regardless of time of day. In Hinglish or Hindi based on the lead's response.

The qualification flow: budget range, possession timeline, configuration preference (2BHK/3BHK), current living situation (renting/owning), and decision-making stage. Leads that meet the ICP criteria are immediately patched to a sales executive with a warm introduction and full context. Leads outside budget are moved to a nurture flow.

The sales team now receives only warm, pre-qualified leads — and their first call is a conversation, not a qualification exercise.`,
    results: `Response time went from 4+ hours to under 4 minutes. Site visit bookings quintupled on the same lead volume. Cost per visit dropped from ₹3,200 to ₹700. The Tier-2 buyer cohort — previously underserved — became the fastest-growing segment.`,
    quote: {
      text: "Our sales team used to spend 70% of their time on calls that went nowhere. Now they only talk to people who have confirmed budget and timeline. Site visits in the first month were up 5×.",
      role: "Sales Head, Real Estate Developer (Gurugram)",
    },
    sidebar: {
      industry: "Real Estate",
      model: "B2C",
      location: "Gurugram, Haryana",
      languages: "Hinglish, Hindi",
      compliance: "DPDP",
      deployed: "Q2 2024",
    },
  },

  "logistics-delivery-support": {
    industry: "Logistics",
    vertical: "Delivery Support",
    type: "B2B2C",
    company: "D2C Logistics Platform",
    location: "Delhi NCR",
    state: "Delhi",
    employees: "500–1,000",
    usecase: "NDR Automation",
    headline: "NDR resolution rate jumped from 34% to 71%.",
    tagline:
      "Automated delivery rescheduling in 8 languages — at ₹3 per call. Return-to-origin dropped 52%.",
    tags: ["Logistics", "NDR", "D2C", "B2B2C", "8 Languages"],
    metrics: [
      { val: "71%", label: "NDR resolution rate", sub: "up from 34% manual" },
      {
        val: "52%",
        label: "lower RTO rate",
        sub: "return-to-origin reduction",
      },
      { val: "₹3", label: "cost per call", sub: "vs ₹18 manual agent call" },
      {
        val: "8",
        label: "languages supported",
        sub: "across pan-India coverage",
      },
    ],
    challenge:
      "A D2C logistics platform serving 500+ brand clients was seeing a 66% NDR (non-delivery report) failure rate — the industry average. Return-to-origin (RTO) was costing brands 15–20% of their revenue. The NDR calling team of 60 agents could only work 9AM–6PM, leaving evening and next-day deliveries without follow-up. Calls happened in English and Hindi only, failing to connect with customers in Bengal, Gujarat, and Tamil Nadu.",
    solution: `Agni handles the full NDR resolution flow: automatically calls every failed delivery within 2 hours, in the customer\'s state language. Asks for availability window, confirms address, and reschedules with the delivery partner\'s API in real time.

For address issues, Agni guides customers through sharing their location via WhatsApp. For recipient-unavailable cases, it confirms a preferred delivery window and flags it to the last-mile partner.

Available 24/7. Eight languages: Hindi, Hinglish, Bengali, Gujarati, Tamil, Telugu, Kannada, Marathi.`,
    results: `NDR resolution rate went from 34% to 71%. RTO dropped 52%. Brand clients saw 12–18% revenue recovery on previously written-off orders. Cost per NDR call: ₹3 vs ₹18 for a manual agent call.

The 60-agent NDR team was redeployed to complex dispute resolution — genuinely higher-value work.`,
    quote: {
      text: "Our brand clients were churning because of RTO rates. After six months of Agni, our net revenue retention improved by 14 points. The Bengali and Gujarati language support was the biggest unlock.",
      role: "VP Operations, D2C Logistics Platform (Delhi)",
    },
    sidebar: {
      industry: "Logistics / D2C",
      model: "B2B2C",
      location: "Delhi NCR",
      languages:
        "Hindi, Bengali, Gujarati, Tamil, Telugu, Kannada, Marathi, Hinglish",
      compliance: "DPDP, TRAI",
      deployed: "Q1 2024",
    },
  },

  "pharma-prescription-followup": {
    industry: "Healthcare",
    vertical: "Patient Followup",
    type: "B2B2C",
    company: "Hospital Chain",
    location: "Chennai",
    state: "Tamil Nadu",
    employees: "1,000+",
    usecase: "Post-Discharge Patient Engagement",
    headline: "Prescription adherence up 38%. Hospital readmissions down 22%.",
    tagline:
      "Post-discharge calls in Tamil, Telugu, and Hindi — catching complications before they become emergencies.",
    tags: ["Healthcare", "Tamil", "Telugu", "Patient Engagement", "B2B2C"],
    metrics: [
      {
        val: "38%",
        label: "better prescription adherence",
        sub: "measured at 30-day follow-up",
      },
      {
        val: "22%",
        label: "fewer readmissions",
        sub: "within 30 days of discharge",
      },
      {
        val: "1.2L",
        label: "patients contacted/month",
        sub: "across 6 hospital campuses",
      },
      {
        val: "4.6/5",
        label: "patient satisfaction",
        sub: "on post-call survey",
      },
    ],
    challenge:
      "A Chennai hospital chain with 6 campuses was seeing a 19% 30-day readmission rate — above the national average. Post-discharge care was limited to a paper discharge summary. Patients — many elderly, Tamil or Telugu-speaking — were not following prescriptions, missing follow-up appointments, or ignoring early warning symptoms. The hospital had no capacity to manually call 1.2 lakh discharged patients per month.",
    solution: `Agni calls every discharged patient at day 1, day 3, day 7, and day 14 post-discharge. Calls are in the patient\'s language — Tamil, Telugu, or Hindi — based on their hospital record.

Day-1 call: medication confirmation, questions about prescription, follow-up appointment booking.
Day-3 call: symptom check using a structured clinical questionnaire. Flag responses above threshold to the ward nurse in real time.
Day-7 and Day-14 calls: adherence check, appointment reminder, escalation if symptoms indicate deterioration.

All conversations are transcribed and added to the patient\'s EHR.`,
    results: `30-day readmission rate dropped from 19% to 15% — a 22% reduction. Prescription adherence improved 38% (measured by pharmacist follow-up survey). Patient satisfaction on the post-call survey: 4.6/5.

The hospital estimates ₹2.4 crore annually in avoided readmission costs.`,
    quote: {
      text: "Our Tamil Nadu patients — especially the elderly — respond to a warm voice in their own language. Agni sounds like someone who genuinely cares. Our readmission numbers reflect that.",
      role: "Chief Medical Officer, Hospital Chain (Chennai)",
    },
    sidebar: {
      industry: "Healthcare",
      model: "B2B2C",
      location: "Chennai, Tamil Nadu",
      languages: "Tamil, Telugu, Hindi",
      compliance: "DPDP, HIPAA-ready",
      deployed: "Q4 2024",
    },
  },

  "fintech-kyc-verification": {
    industry: "Fintech",
    vertical: "KYC & Onboarding",
    type: "B2B",
    company: "Digital Lending Startup",
    location: "Bengaluru",
    state: "Karnataka",
    employees: "50–100",
    usecase: "Video KYC Guided Onboarding",
    headline: "KYC drop-off cut by 60%. Onboarding in 11 minutes.",
    tagline:
      "Agni guides loan applicants through video KYC and consent in their own language — at any hour.",
    tags: ["Fintech", "KYC", "DPDP", "Onboarding", "B2B"],
    metrics: [
      {
        val: "60%",
        label: "lower KYC drop-off",
        sub: "from application to completion",
      },
      {
        val: "11 min",
        label: "avg onboarding time",
        sub: "down from 38 minutes",
      },
      {
        val: "4 langs",
        label: "supported",
        sub: "Hindi, Kannada, Tamil, English",
      },
      {
        val: "94%",
        label: "VKYC success rate",
        sub: "up from 61% with manual agents",
      },
    ],
    challenge:
      "A Bengaluru digital lender was losing 58% of qualified applicants at the video KYC stage. The VKYC process required a manual agent who was only available 10AM–7PM. Applicants — many from Tier-2 Karnataka and Tamil Nadu — were confused by English-language instructions, dropped off mid-flow, and didn't return. Average time to complete onboarding: 38 minutes.",
    solution: `Agni replaced the human VKYC agent. When an applicant is ready for VKYC, they receive a call from Agni in their language — Hindi, Kannada, Tamil, or English.

Agni guides them step-by-step: positioning the camera, holding up the PAN card, reading the consent disclosure (DPDP-compliant, in their language), completing the liveness check. It answers questions in real time — "why do I need to show my face?", "my document isn't visible" — and retries failed steps patiently.

Available 24/7. No queue. No agent fatigue.`,
    results: `VKYC drop-off went from 58% to 23% — a 60% reduction. Average onboarding time dropped from 38 to 11 minutes. VKYC first-attempt success rate went from 61% to 94%.

The Kannada cohort — previously the worst-performing segment — achieved a 96% first-attempt success rate after language-specific deployment.`,
    quote: {
      text: "We were losing almost 60% of applicants at VKYC — people we'd already approved. After Agni, we complete 94% of KYCs on first attempt. The Kannada language support was the specific unlock.",
      role: "CTO, Digital Lending Startup (Bengaluru)",
    },
    sidebar: {
      industry: "Fintech / Lending",
      model: "B2B",
      location: "Bengaluru, Karnataka",
      languages: "Hindi, Kannada, Tamil, English",
      compliance: "RBI, DPDP",
      deployed: "Q3 2024",
    },
  },

  "ecommerce-cart-recovery": {
    industry: "E-commerce",
    vertical: "Cart Recovery",
    type: "B2C",
    company: "D2C Fashion Brand",
    location: "Bengaluru",
    state: "Karnataka",
    employees: "50–150",
    usecase: "Abandoned Cart Recovery via Outbound Voice",
    headline: "3.2× revenue recovered. 43% cart recovery rate.",
    tagline:
      "A D2C brand recovered ₹4.2 Cr in 30 days — by calling abandoned carts within 5 minutes, in Hinglish.",
    tags: ["E-commerce", "Cart Recovery", "D2C", "Hinglish", "Hindi"],
    metrics: [
      {
        val: "43%",
        label: "cart recovery rate",
        sub: "up from 11% with email-only campaigns",
      },
      {
        val: "3.2×",
        label: "revenue recovered",
        sub: "vs email + WhatsApp baseline",
      },
      {
        val: "₹60",
        label: "cost per recovered order",
        sub: "down from ₹320 with manual callbacks",
      },
      {
        val: "5 min",
        label: "average callback time",
        sub: "from abandon to live call",
      },
    ],
    challenge:
      "A Bengaluru-based D2C fashion brand was losing ₹1.3 Cr per month to cart abandonment — customers who added items, reached checkout, and left without buying. Their existing recovery stack (email drip, WhatsApp broadcast) was recovering 11% of carts at best. The emails were ignored. WhatsApp messages felt spammy. The brand had a 12-person inside sales team but they were overwhelmed with inbound returns and couldn't add outbound to their workflow.",
    solution: `Agni was deployed as the first-touch cart recovery layer. The moment a cart is abandoned — detected via webhook from Shopify — Agni places a call within 5 minutes. The timing is intentional: the product is still in the customer's head.

The call opens in Hinglish: warm, not salesy. Agni mentions the specific product left in the cart by name, acknowledges it might not have been the right moment, and offers to help — answer questions, check delivery timelines, or apply a limited-time discount if the customer is price-sensitive.

If the customer shows intent, Agni sends a checkout link via SMS during the live call and stays on while they complete the purchase. For customers who aren't ready, it schedules a follow-up call for the next day and flags the account for the sales team if the cart value exceeds ₹2,500.

Three language variants were deployed: Hinglish for metro customers, Hindi for Tier-2 city leads, and English for high-AOV international shipping orders.`,
    results: `In the first 30 days, cart recovery rate jumped from 11% to 43%. Total recovered revenue in month one: ₹4.2 Cr. Cost per recovered order dropped from ₹320 (manual callback team) to ₹60.

The high-AOV segment — carts above ₹2,500 — saw a 61% recovery rate when Agni offered the optional discount and sent the checkout link live.

The inside sales team was freed from low-value callback work. They now focus exclusively on returns, exchanges, and loyalty calls — work that actually requires a human.`,
    quote: {
      text: "We were throwing money at email flows that nobody reads. Agni calls within 5 minutes of abandon — in Hinglish — and people actually pick up and talk. The checkout link sent during the call was the unlock. 43% recovery in the first month.",
      role: "Head of Growth, D2C Fashion Brand (Bengaluru)",
    },
    sidebar: {
      industry: "E-commerce / D2C",
      model: "B2C",
      location: "Bengaluru, Karnataka",
      languages: "Hinglish, Hindi, English",
      compliance: "DPDP, TRAI",
      deployed: "Q1 2025",
    },
  },
};

export const CASE_STUDY_TYPES = ["B2B", "B2C", "B2B2C"];

export function getCaseStudyTypeClass(type) {
  return `cs-type-${String(type)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;
}

export const CASE_STUDIES = CASE_STUDY_CARD_DATA.map((card) => {
  const detail = CASE_STUDY_DETAIL_DATA_BY_SLUG[card.slug];

  return {
    slug: card.slug,
    card,
    detail: {
      slug: card.slug,
      ...detail,
    },
  };
});

export const CASE_STUDY_CARDS = CASE_STUDIES.map((study) => study.card);

export const CASE_STUDIES_BY_SLUG = Object.fromEntries(
  CASE_STUDIES.map((study) => [study.slug, study.detail]),
);

export const CASE_STUDY_SLUGS = CASE_STUDIES.map((study) => study.slug);
