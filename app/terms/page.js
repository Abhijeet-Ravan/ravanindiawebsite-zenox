import Nav from '../_components/Nav';
import Footer from '../_components/Footer';
import '../legal/legal.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Terms of Service | Agni by Ravan.ai',
  description: 'Terms of Service for Agni voice AI platform by Ravan.ai. Read our usage terms, billing policies, acceptable use, and governing law (New Delhi, India).',
};

function getReviewDate() {
  const base = new Date('2025-01-01T00:00:00+05:30');
  const ms15 = 15 * 24 * 60 * 60 * 1000;
  const periods = Math.floor((Date.now() - base.getTime()) / ms15);
  const d = new Date(base.getTime() + periods * ms15);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

export default function TermsPage() {
  const reviewDate = getReviewDate();
  return (
    <div className="legal-page">
      <Nav />
      <main className="legal-main">

        {/* Hero */}
        <div className="legal-hero">
          <span className="legal-eyebrow">Legal · ravan.ai</span>
          <h1>Terms of <em>Service</em></h1>
          <div className="legal-hero-meta">
            <span className="legal-updated">Last reviewed: <strong>{reviewDate}</strong></span>
            <span className="legal-badge">Reviewed every 15 days</span>
          </div>
          <div className="legal-nav-strip">
            <a href="/terms" className="legal-nav-pill active">terms of service</a>
            <a href="/privacy" className="legal-nav-pill">privacy policy</a>
            <a href="/refund" className="legal-nav-pill">refund policy</a>
          </div>
        </div>

        {/* TOC */}
        <div className="legal-toc">
          <p className="legal-toc-title">Table of Contents</p>
          <ol>
            <li><a href="#acceptance">Acceptance of Terms</a></li>
            <li><a href="#services">Description of Services</a></li>
            <li><a href="#eligibility">Eligibility & Account Registration</a></li>
            <li><a href="#billing">Subscription & Billing</a></li>
            <li><a href="#usage-fees">Per-Minute Usage Fees</a></li>
            <li><a href="#free-trial">Free Trial</a></li>
            <li><a href="#acceptable-use">Acceptable Use Policy</a></li>
            <li><a href="#prohibited">Prohibited Uses</a></li>
            <li><a href="#telephony">Telephony & TRAI Compliance</a></li>
            <li><a href="#dpdp">DPDP Act 2023 & Data Protection</a></li>
            <li><a href="#rbi">RBI & BFSI Guidelines</a></li>
            <li><a href="#ip">Intellectual Property</a></li>
            <li><a href="#api">API Access & Third-Party Integrations</a></li>
            <li><a href="#sla">Service Availability</a></li>
            <li><a href="#liability">Limitation of Liability</a></li>
            <li><a href="#indemnification">Indemnification</a></li>
            <li><a href="#termination">Termination</a></li>
            <li><a href="#governing-law">Governing Law & Disputes</a></li>
            <li><a href="#changes">Changes to These Terms</a></li>
            <li><a href="#force-majeure">Force Majeure</a></li>
            <li><a href="#ai-disclaimer">AI Output Disclaimer</a></li>
            <li><a href="#chargebacks">Chargebacks & Payment Disputes</a></li>
            <li><a href="#general-provisions">General Provisions</a></li>
            <li><a href="#contact-terms">Contact Us</a></li>
          </ol>
        </div>

        {/* 1 */}
        <div className="legal-section" id="acceptance">
          <span className="legal-section-num">01 — Acceptance</span>
          <h2>Acceptance of Terms</h2>
          <p>These Terms of Service ("Terms") constitute a legally binding agreement between you ("Customer", "you", or "your") and <strong>Ravan Technologies Private Limited</strong>, trading as <strong>Ravan.ai</strong> and operating the <strong>Agni</strong> voice AI platform ("Company", "we", "us", or "our"), with its registered place of business in <strong>New Delhi, India</strong>.</p>
          <p>By creating an account, accessing the Agni platform at <strong>app.ravan.ai</strong>, using any API endpoint, or making any payment for a subscription plan, you agree to be fully bound by these Terms. If you are accepting these Terms on behalf of an organisation, you represent and warrant that you have the authority to bind that organisation.</p>
          <p><strong>If you do not agree with any part of these Terms, you must not access or use the platform.</strong></p>
          <div className="legal-callout">
            <span className="legal-callout-icon">⚠️</span>
            <p><strong>Important:</strong> These Terms include provisions on limitation of liability, indemnification, and governing law. Please read them carefully before using the platform.</p>
          </div>
        </div>

        {/* 2 */}
        <div className="legal-section" id="services">
          <span className="legal-section-num">02 — Services</span>
          <h2>Description of Services</h2>
          <p>Agni is a real-time voice AI platform built for Indian enterprises. The platform provides:</p>
          <ul>
            <li>AI-powered voice agents capable of conducting inbound and outbound telephone calls in Hindi, Hinglish, Tamil, Telugu, Kannada, Marathi, Bengali, Gujarati, Punjabi, Malayalam, and Indian English</li>
            <li>Natural language understanding and generation with sub-300ms response latency</li>
            <li>Emotion-aware voice synthesis using the Thunder Emotion model</li>
            <li>Outbound campaign management including CSV-based contact lists, scheduling, and retry logic</li>
            <li>IVR (Interactive Voice Response) and press-digit flow builder</li>
            <li>Static and dynamic call transfer to human agents</li>
            <li>Post-call analytics including transcription, call summaries, and sentiment analysis</li>
            <li>Agent memory and cross-call context retention</li>
            <li>REST API access (Scale plan and above) for custom integrations</li>
            <li>Pre-built integrations with GoHighLevel, Cal.com, Twilio, and other third-party services</li>
            <li>Compliance infrastructure for DPDP Act 2023, RBI guidelines, and TRAI DND regulations</li>
          </ul>
          <p>Services are provided on a subscription basis with additional per-minute usage charges as described in Section 4 and 5. The Company reserves the right to modify, enhance, or discontinue features with reasonable notice.</p>
        </div>

        {/* 3 */}
        <div className="legal-section" id="eligibility">
          <span className="legal-section-num">03 — Eligibility</span>
          <h2>Eligibility & Account Registration</h2>
          <h3>Eligibility</h3>
          <p>You must be at least 18 years of age and legally capable of entering into binding contracts under applicable Indian law to use the platform. The platform is intended for business use by registered companies, LLPs, proprietorships, or individual professionals. Consumer use is not the intended purpose of this platform.</p>
          <h3>Account Registration</h3>
          <ul>
            <li>You must provide accurate, complete, and up-to-date information during registration</li>
            <li>You are responsible for maintaining the confidentiality of your account credentials</li>
            <li>You must notify us immediately at <strong>info@ravan.ai</strong> of any unauthorised access to your account</li>
            <li>You may not share login credentials with persons outside your organisation</li>
            <li>You may not create multiple accounts to circumvent plan limits or free trial restrictions</li>
            <li>The Company may verify your business identity and reserves the right to reject or suspend accounts that do not meet our verification criteria</li>
          </ul>
          <h3>Team Members</h3>
          <p>You are responsible for all actions taken under your account by any user you have added. You must ensure all team members are made aware of and comply with these Terms.</p>
        </div>

        {/* 4 */}
        <div className="legal-section" id="billing">
          <span className="legal-section-num">04 — Billing</span>
          <h2>Subscription & Billing</h2>
          <h3>Subscription Plans</h3>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Plan</th><th>Monthly Base Fee</th><th>Per-Minute Rate</th><th>Billing Cycle</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Starter</strong></td><td>₹2,999 + 18% GST</td><td>300 mins incl. · ₹9.5/min overage</td><td>Monthly</td></tr>
                <tr><td><strong>Growth</strong></td><td>₹5,999 + 18% GST</td><td>1,000 mins incl. · ₹8.75/min overage</td><td>Monthly</td></tr>
                <tr><td><strong>Scale</strong></td><td>₹12,999 + 18% GST</td><td>2,500 mins incl. · ₹8/min overage</td><td>Monthly</td></tr>
                <tr><td><strong>Enterprise</strong></td><td>Custom</td><td>₹7/min (negotiated)</td><td>Custom</td></tr>
              </tbody>
            </table>
          </div>
          <p>All prices are exclusive of 18% Goods and Services Tax (GST). GST is charged additionally at the applicable rate as required by Indian law.</p>
          <h3>Billing Cycle</h3>
          <ul>
            <li>Subscription fees are billed monthly in advance on the date of first subscription</li>
            <li>Per-minute usage charges are billed monthly in arrears based on actual usage during the billing period</li>
            <li>Invoices are issued electronically to the registered email address</li>
            <li>GST invoices are provided for business customers with valid GSTIN upon request</li>
          </ul>
          <h3>Payment Methods</h3>
          <p>We accept payments via credit/debit cards, UPI, and NEFT/RTGS bank transfers. For Enterprise plans, invoicing with 30-day payment terms may be available.</p>
          <h3>Failed Payments</h3>
          <p>If payment fails, we will attempt to re-charge on days 3 and 7. If payment remains outstanding after 7 days, your account may be suspended. Account reinstatement is subject to full payment of outstanding dues.</p>
          <h3>Upgrades and Downgrades</h3>
          <p>You may upgrade your plan at any time, with the new rate taking effect immediately (pro-rated for the remainder of the billing cycle). Downgrades take effect at the end of the current billing cycle. Downgrading may result in the loss of access to features not available on your new plan.</p>
        </div>

        {/* 5 */}
        <div className="legal-section" id="usage-fees">
          <span className="legal-section-num">05 — Usage Fees</span>
          <h2>Per-Minute Usage Fees</h2>
          <p>Agni's per-minute rate covers AI processing: speech-to-text (STT), large language model (LLM) inference, text-to-speech (TTS) with the Thunder Emotion engine, and platform infrastructure. It is an <strong>all-in rate</strong> — there is no separate billing for STT, LLM, or TTS components.</p>
          <div className="legal-callout">
            <span className="legal-callout-icon">📞</span>
            <p><strong>Telephony charges are separate.</strong> The actual phone call (PSTN connection via Twilio, Airtel, or your own SIP trunk) is billed directly by your telephony provider and is not included in Agni's per-minute rate. See the <a href="/pricing">pricing page</a> for typical Twilio India rates.</p>
          </div>
          <ul>
            <li>Usage is measured in seconds and rounded up to the nearest second per call leg</li>
            <li>Abandoned calls shorter than 3 seconds are not charged</li>
            <li>Failed connection attempts are not charged</li>
            <li>Usage during the free trial period is not charged up to the trial limits</li>
            <li>Monthly usage reports are available in your account dashboard</li>
          </ul>
        </div>

        {/* 6 */}
        <div className="legal-section" id="free-trial">
          <span className="legal-section-num">06 — Free Trial</span>
          <h2>Free Trial</h2>
          <p>New accounts receive access to a free trial that includes 5 test calls per day via the on-site demo widget (no signup required for demo), plus access to the platform dashboard. Full plan features are available during a paid trial period.</p>
          <ul>
            <li>Free trial access does not require a credit card</li>
            <li>Usage during the free trial is limited to the advertised limits; overages are not permitted</li>
            <li>The Company may modify or discontinue free trial availability at any time</li>
            <li>Creating multiple accounts to obtain additional free trial access is prohibited and may result in permanent suspension</li>
            <li>Data created during the free trial is retained for 30 days after trial expiry; you may export it before then</li>
          </ul>
        </div>

        {/* 7 */}
        <div className="legal-section" id="acceptable-use">
          <span className="legal-section-num">07 — Acceptable Use</span>
          <h2>Acceptable Use Policy</h2>
          <p>You may use the Agni platform for lawful business communication purposes including outbound sales, customer support, debt collection (within RBI guidelines), appointment booking, lead qualification, and customer engagement. You agree to:</p>
          <ul>
            <li>Use the platform only for purposes that are legal under Indian law and the laws applicable to your customers</li>
            <li>Obtain all necessary consent from call recipients before making AI-assisted calls</li>
            <li>Clearly disclose that the caller is an AI agent when directly asked by the recipient</li>
            <li>Maintain and honour do-not-call (DNC) and opt-out lists</li>
            <li>Comply with TRAI's Telecom Commercial Communications Customer Preference Regulations (TCCCPR)</li>
            <li>Respect DPDP Act 2023 consent requirements for personal data processing</li>
            <li>Make calls only during permissible hours (9:00 AM to 9:00 PM IST for commercial communications, unless stricter limits apply)</li>
            <li>Keep all caller identification (CLI) accurate and not use spoofed numbers</li>
          </ul>
        </div>

        {/* 8 */}
        <div className="legal-section" id="prohibited">
          <span className="legal-section-num">08 — Prohibited Uses</span>
          <h2>Prohibited Uses</h2>
          <p>The following uses are strictly prohibited and will result in immediate account suspension without refund:</p>
          <ul>
            <li>Using the platform to make fraudulent, harassing, threatening, or deceptive calls</li>
            <li>Impersonating government officials, law enforcement, banks, or regulated entities without proper authorisation</li>
            <li>Using the platform for unsolicited spam calls or robocalling in violation of TRAI regulations</li>
            <li>Processing, transmitting, or storing sensitive personal data (Aadhaar numbers, bank account numbers, passwords) through voice interactions without explicit consent and appropriate security measures</li>
            <li>Reverse engineering, decompiling, or attempting to extract the source code of any part of the platform</li>
            <li>Attempting to circumvent rate limits, security controls, or plan restrictions</li>
            <li>Reselling or white-labelling the platform without an express written reseller agreement</li>
            <li>Using the platform to train, benchmark, or evaluate competing AI systems</li>
            <li>Using the platform for political campaigning without full compliance with the Model Code of Conduct and applicable election laws</li>
            <li>Any use that violates the IT Act 2000, IPC, or any other applicable law</li>
          </ul>
        </div>

        {/* 9 */}
        <div className="legal-section" id="telephony">
          <span className="legal-section-num">09 — Telephony</span>
          <h2>Telephony & TRAI Compliance</h2>
          <p>As a user of voice AI technology for commercial communications in India, you are responsible for compliance with the Telecom Regulatory Authority of India's (TRAI) regulations, including:</p>
          <ul>
            <li><strong>TCCCPR 2018:</strong> Registration as a Principal Entity (PE) and Template/Header registration on the DLT platform for transactional, promotional, and service communications</li>
            <li><strong>DND Compliance:</strong> Scrubbing contact lists against the National Do Not Disturb (NDND) registry before making outbound calls</li>
            <li><strong>CLI Integrity:</strong> Using only registered, authorised CLI numbers for outbound calls</li>
            <li><strong>Call Time Restrictions:</strong> Restricting commercial calls to 9:00 AM – 9:00 PM IST unless the recipient has explicitly consented to communications outside these hours</li>
            <li><strong>Opt-Out Honouring:</strong> Implementing functional opt-out mechanisms and honouring them within 24 hours</li>
          </ul>
          <p>Agni provides tools to assist with compliance (call window enforcement, opt-out management, DNC list integration), but ultimate regulatory responsibility remains with you as the calling party.</p>
          <div className="legal-info-box">
            <p><strong>Note:</strong> Agni's compliance tools are assistive, not determinative. You must independently verify your compliance obligations with qualified legal counsel for your specific use case and industry sector.</p>
          </div>
        </div>

        {/* 10 */}
        <div className="legal-section" id="dpdp">
          <span className="legal-section-num">10 — Data Protection</span>
          <h2>DPDP Act 2023 & Data Protection</h2>
          <p>The Digital Personal Data Protection Act 2023 ("DPDP Act") applies to the processing of personal data of Indian citizens. As a user of the Agni platform:</p>
          <h3>Your Role as Data Fiduciary</h3>
          <p>When you use Agni to make calls to your customers (data principals), you act as the <strong>Data Fiduciary</strong> under the DPDP Act. You are responsible for:</p>
          <ul>
            <li>Obtaining free, informed, specific, and unambiguous consent from data principals before processing their personal data through voice AI</li>
            <li>Providing clear notice of data collection and its purpose</li>
            <li>Maintaining records of consent obtained</li>
            <li>Honouring requests for data access, correction, and erasure from data principals</li>
            <li>Retaining personal data only for as long as necessary for the stated purpose</li>
            <li>Implementing appropriate security safeguards</li>
          </ul>
          <h3>Our Role as Data Processor</h3>
          <p>Ravan.ai acts as a <strong>Data Processor</strong> on your behalf. We process personal data (call audio, transcripts, metadata) only to provide the contracted services and do not use your customers' personal data for any other purpose. All data is stored on India-hosted servers.</p>
          <p>For details on our data handling practices, see our <a href="/privacy">Privacy Policy</a>.</p>
        </div>

        {/* 11 */}
        <div className="legal-section" id="rbi">
          <span className="legal-section-num">11 — BFSI Compliance</span>
          <h2>RBI & BFSI Guidelines</h2>
          <p>For customers in the Banking, Financial Services, and Insurance (BFSI) sector, including NBFCs, banks, microfinance institutions, and insurance companies:</p>
          <ul>
            <li><strong>Fair Practice Code:</strong> Your use of Agni for collections must comply with the RBI's Fair Practices Code for NBFCs and the collections guidelines for regulated entities</li>
            <li><strong>Recovery Agent Standards:</strong> AI agents used for debt collections must adhere to RBI's guidelines on recovery agents, including prohibition of harassment, threats, and calls outside prescribed hours</li>
            <li><strong>Recording Retention:</strong> RBI-regulated entities must retain call recordings for a minimum of 2 years. Agni's Enterprise plan includes 2-year recording retention. If you are on a lower plan, you are responsible for downloading and storing recordings within your own systems</li>
            <li><strong>KYC and Data Security:</strong> You must ensure that no Aadhaar, PAN, or other sensitive KYC data is transmitted through voice channels in violation of applicable data localisation and security norms</li>
          </ul>
          <p>The Company provides compliance-assistance features but does not guarantee that use of the platform will result in compliance with all applicable BFSI regulations. You should consult your compliance officer and legal counsel.</p>
        </div>

        {/* 12 */}
        <div className="legal-section" id="ip">
          <span className="legal-section-num">12 — Intellectual Property</span>
          <h2>Intellectual Property</h2>
          <h3>Our IP</h3>
          <p>The Agni platform, including its software, algorithms, AI models (including Thunder Emotion), user interface, documentation, brand assets, and all associated intellectual property, is owned exclusively by Ravan Technologies Private Limited. These Terms grant you a limited, non-exclusive, non-transferable, revocable licence to use the platform solely for your internal business purposes during your subscription period.</p>
          <h3>Your Content</h3>
          <p>You retain ownership of all content you upload to the platform, including knowledge base documents, call scripts, and contact data ("Your Content"). By uploading Your Content, you grant us a limited, royalty-free licence to process it solely for the purpose of providing the contracted services.</p>
          <h3>Feedback</h3>
          <p>If you provide feedback, suggestions, or ideas regarding the platform, you grant us a perpetual, irrevocable, royalty-free licence to use that feedback without any obligation to you.</p>
          <h3>Restrictions</h3>
          <ul>
            <li>You may not copy, modify, distribute, or create derivative works of any part of the platform</li>
            <li>You may not use our trademarks, logos, or brand assets without prior written permission</li>
            <li>You may not scrape, crawl, or systematically extract data from the platform</li>
          </ul>
        </div>

        {/* 13 */}
        <div className="legal-section" id="api">
          <span className="legal-section-num">13 — API & Integrations</span>
          <h2>API Access & Third-Party Integrations</h2>
          <p>REST API access is available from the Scale plan (₹12,999/mo) and above. API usage is subject to rate limits specified in your plan documentation at <a href="https://docs.ravan.ai" target="_blank" rel="noopener">docs.ravan.ai</a>.</p>
          <ul>
            <li>You must keep your API keys confidential and must not embed them in client-side code</li>
            <li>You are responsible for all API usage under your keys</li>
            <li>Automated abuse, DDoS-style load, or attempts to exceed documented rate limits will result in key suspension</li>
            <li>API access may be rate-limited, throttled, or temporarily suspended to protect platform stability</li>
          </ul>
          <h3>Third-Party Integrations</h3>
          <p>The platform integrates with third-party services including Twilio (telephony), GoHighLevel (CRM), Cal.com (scheduling), and LiveKit (WebRTC). Your use of these services is governed by their respective terms and privacy policies. The Company is not responsible for downtime, data handling, or compliance failures by third-party providers.</p>
        </div>

        {/* 14 */}
        <div className="legal-section" id="sla">
          <span className="legal-section-num">14 — Availability</span>
          <h2>Service Availability</h2>
          <p>We target 99.9% monthly uptime for the core platform. Scheduled maintenance is communicated at least 48 hours in advance via email and our status page.</p>
          <ul>
            <li>SLA guarantees with uptime credits are available on <strong>Enterprise plans only</strong></li>
            <li>Starter, Growth, and Scale plans receive best-effort availability without SLA-backed uptime credits</li>
            <li>Uptime calculations exclude: scheduled maintenance windows, force majeure events, issues caused by your configurations or third-party providers</li>
            <li>Enterprise SLA credits are the exclusive remedy for downtime; they do not entitle you to a cash refund</li>
          </ul>
        </div>

        {/* 15 */}
        <div className="legal-section" id="liability">
          <span className="legal-section-num">15 — Liability</span>
          <h2>Limitation of Liability</h2>
          <h3>Disclaimer of Warranties</h3>
          <p>To the maximum extent permitted by applicable Indian law, the Agni platform and all related services are provided <strong>"as is"</strong> and <strong>"as available"</strong> without warranty of any kind. <strong>Ravan Technologies Private Limited expressly disclaims all warranties</strong>, whether express, implied, statutory, or otherwise, including but not limited to:</p>
          <ul>
            <li>Implied warranties of merchantability, fitness for a particular purpose, title, and non-infringement</li>
            <li>Warranties that the platform will meet your specific business requirements</li>
            <li>Warranties that the platform will be uninterrupted, timely, secure, or error-free</li>
            <li>Warranties regarding the accuracy, reliability, completeness, or quality of any information or content obtained through the platform</li>
            <li>Warranties that defects in the platform will be corrected</li>
          </ul>
          <h3>Limitation of Damages</h3>
          <ul>
            <li>We are not responsible for business outcomes resulting from AI agent conversations, including lost sales, customer churn, missed collections, or regulatory action</li>
            <li>Our <strong>aggregate liability</strong> for any and all claims arising out of or related to these Terms shall not exceed the <strong>total fees paid by you in the three calendar months immediately preceding the claim</strong></li>
            <li>We shall not be liable for any <strong>indirect, incidental, special, consequential, exemplary, or punitive damages</strong> including loss of profits, revenue, data, goodwill, business opportunity, or cost of substitute services — even if we have been advised of the possibility of such damages</li>
            <li>We are not liable for losses arising from your failure to comply with TRAI, DPDP Act, RBI, or other applicable regulations</li>
            <li>We are not liable for the acts or omissions of third-party providers including Twilio, LiveKit, GoHighLevel, or any other integration partner</li>
          </ul>
          <div className="legal-callout">
            <span className="legal-callout-icon">⚖️</span>
            <p>The limitations in this section reflect a fair allocation of risk between the parties and are a fundamental element of the basis of the bargain between you and Ravan Technologies Private Limited. Without these limitations, we would not be able to provide the platform at the prices offered.</p>
          </div>
          <p>Some jurisdictions do not allow the exclusion of certain warranties or limitation of liability; in such cases, liability is limited to the fullest extent permitted by applicable law.</p>
        </div>

        {/* 16 */}
        <div className="legal-section" id="indemnification">
          <span className="legal-section-num">16 — Indemnification</span>
          <h2>Indemnification</h2>
          <p>You agree to indemnify, defend, and hold harmless Ravan Technologies Private Limited, its directors, officers, employees, agents, and successors from and against any and all claims, damages, losses, liabilities, costs, and expenses (including reasonable legal fees) arising out of or relating to:</p>
          <ul>
            <li>Your use of the platform in violation of these Terms</li>
            <li>Your violation of any applicable law or regulation, including TRAI, DPDP Act, RBI guidelines, or the IT Act 2000</li>
            <li>Your Content or the content of calls made through the platform</li>
            <li>Any claim by a third party (including your customers) arising from your use of the platform</li>
            <li>Any misrepresentation made by you in connection with the platform</li>
          </ul>
        </div>

        {/* 17 */}
        <div className="legal-section" id="termination">
          <span className="legal-section-num">17 — Termination</span>
          <h2>Termination</h2>
          <h3>Termination by You</h3>
          <p>You may cancel your subscription at any time from your account dashboard or by emailing info@ravan.ai. Cancellation takes effect at the end of the current billing period. No partial refunds are issued for unused days of the current month. See our <a href="/refund">Refund Policy</a> for full details.</p>
          <h3>Termination by Us</h3>
          <p>We may suspend or terminate your account immediately, without notice and without refund, if:</p>
          <ul>
            <li>You breach these Terms, particularly the Prohibited Uses or Acceptable Use Policy</li>
            <li>We receive a valid legal order requiring suspension or termination</li>
            <li>Your usage creates material risk of harm to the platform, other users, or third parties</li>
            <li>Payment remains outstanding for more than 14 days after the due date</li>
          </ul>
          <h3>Effect of Termination</h3>
          <p>Upon termination, your access to the platform will be revoked. Your data (call recordings, transcripts, agent configurations) will be retained for 30 days, during which you may request an export. After 30 days, data is permanently deleted from our systems unless legal retention obligations require otherwise.</p>
        </div>

        {/* 18 */}
        <div className="legal-section" id="governing-law">
          <span className="legal-section-num">18 — Governing Law</span>
          <h2>Governing Law & Dispute Resolution</h2>
          <p>These Terms shall be governed by and construed in accordance with the laws of India, without regard to its conflict of law principles. Any dispute, claim, or controversy arising out of or relating to these Terms or the platform shall be subject to the exclusive jurisdiction of the courts located in <strong>New Delhi, India</strong>.</p>
          <h3>Dispute Resolution Process</h3>
          <ol>
            <li><strong>Informal Resolution:</strong> You agree to first attempt to resolve any dispute informally by contacting us at info@ravan.ai. We will make a good faith effort to resolve it within 30 days.</li>
            <li><strong>Mediation:</strong> If informal resolution fails, both parties agree to attempt mediation before initiating formal legal proceedings.</li>
            <li><strong>Litigation:</strong> If mediation fails, disputes shall be resolved by courts of competent jurisdiction in New Delhi.</li>
          </ol>
        </div>

        {/* 19 */}
        <div className="legal-section" id="changes">
          <span className="legal-section-num">19 — Changes</span>
          <h2>Changes to These Terms</h2>
          <p>We may update these Terms from time to time. For material changes, we will provide at least <strong>30 days' notice</strong> via email to your registered address and a prominent notice on the platform. For non-material changes (corrections, clarifications), we may update without prior notice.</p>
          <p>Your continued use of the platform after the effective date of any change constitutes acceptance of the revised Terms. If you do not agree to the revised Terms, you must stop using the platform before the effective date.</p>
          <p>We review these Terms at minimum every 15 days. The "Last reviewed" date at the top of this page reflects the most recent review checkpoint.</p>
        </div>

        {/* Force Majeure */}
        <div className="legal-section" id="force-majeure">
          <span className="legal-section-num">21 — Force Majeure</span>
          <h2>Force Majeure</h2>
          <p>Ravan Technologies Private Limited shall not be liable for any failure or delay in the performance of its obligations under these Terms to the extent such failure or delay is caused by events beyond its reasonable control, including but not limited to:</p>
          <ul>
            <li>Acts of God, natural disasters, earthquakes, floods, fires, storms, or epidemics/pandemics</li>
            <li>Acts of government, government-imposed restrictions, war, civil unrest, terrorist attacks, or national emergencies declared by competent authorities</li>
            <li>Internet or telecommunications infrastructure failures, including failures by upstream providers, ISPs, DNS providers, or cloud infrastructure operators</li>
            <li>Cyberattacks, DDoS attacks, or malicious interference by third parties despite reasonable security measures</li>
            <li>Labour disputes, strikes, or industrial actions not involving our own employees</li>
            <li>Regulatory orders requiring suspension or modification of the service</li>
          </ul>
          <p>In such events, our obligations are suspended for the duration of the force majeure event. We will notify you of the event and its expected duration as soon as reasonably practicable. If a force majeure event continues for more than 30 consecutive days, either party may terminate the affected subscription without penalty, and a pro-rata refund of prepaid unused subscription fees will be issued.</p>
        </div>

        {/* AI Disclaimer */}
        <div className="legal-section" id="ai-disclaimer">
          <span className="legal-section-num">22 — AI Output Disclaimer</span>
          <h2>AI Output Disclaimer</h2>
          <p>The Agni platform generates AI-driven voice conversations, transcripts, summaries, sentiment scores, and analytics outputs. You expressly acknowledge and agree that:</p>
          <ul>
            <li><strong>AI outputs are not guaranteed to be accurate, complete, or appropriate</strong> for any specific purpose. AI-generated responses may contain errors, omissions, hallucinations, or contextually inappropriate content.</li>
            <li><strong>AI agents are not licensed professionals.</strong> No output from an Agni AI agent constitutes legal advice, financial advice, medical advice, or any other form of regulated professional advice. You must not represent AI outputs as such to your customers.</li>
            <li><strong>You are solely responsible for reviewing and supervising</strong> the content and conduct of your AI agents. We strongly recommend human oversight of AI agent scripts, knowledge bases, and live conversations in regulated or high-stakes contexts.</li>
            <li><strong>Language and accent accuracy:</strong> While Agni is optimised for Indian languages and accents, we do not guarantee 100% accuracy across all dialects, regional variations, or in noisy acoustic environments.</li>
            <li><strong>Misuse risk:</strong> If your AI agent's script or knowledge base contains incorrect, misleading, or harmful information, Agni is not responsible for the consequences. You are responsible for the accuracy of all content you configure.</li>
          </ul>
          <div className="legal-callout">
            <span className="legal-callout-icon">🤖</span>
            <p><strong>Regulatory note:</strong> TRAI and other regulators may require disclosure that a call is AI-generated. You are responsible for configuring your AI agent to make such disclosures when required. Agni provides disclosure configuration tools, but ultimate compliance responsibility rests with you.</p>
          </div>
        </div>

        {/* Chargebacks */}
        <div className="legal-section" id="chargebacks">
          <span className="legal-section-num">23 — Chargebacks & Payment Disputes</span>
          <h2>Chargebacks & Payment Disputes</h2>
          <p>If you have a billing concern, you must contact us at <strong>info@ravan.ai</strong> before initiating any chargeback or payment dispute with your bank or payment provider. We will make every effort to resolve the dispute fairly within 7 business days.</p>
          <div className="legal-callout">
            <span className="legal-callout-icon">⚠️</span>
            <p><strong>Filing a chargeback without first contacting us constitutes a material breach of these Terms</strong> and will result in <strong>immediate account suspension</strong>, termination of all active AI agents and campaigns, and may result in permanent ban from the platform. Fraudulent or bad-faith chargebacks will be disputed with full documentation and may be reported to relevant authorities.</p>
          </div>
          <ul>
            <li>Any amounts successfully recovered by us in chargeback disputes will include any associated bank fees and legal costs</li>
            <li>Accounts with pending chargebacks may have all data exports suspended until the dispute is resolved</li>
            <li>Subscription fees legitimately disputed should be raised with us directly per our <a href="/refund">Refund Policy</a></li>
          </ul>
        </div>

        {/* General Provisions */}
        <div className="legal-section" id="general-provisions">
          <span className="legal-section-num">24 — General Provisions</span>
          <h2>General Provisions</h2>
          <h3>Entire Agreement</h3>
          <p>These Terms, together with our Privacy Policy, Refund Policy, and any applicable Order Form or Master Service Agreement, constitute the entire agreement between you and Ravan Technologies Private Limited with respect to the Agni platform and supersede all prior agreements, representations, warranties, and understandings — whether written or oral — relating to the subject matter hereof. No sales representative, employee, or agent of ours has the authority to make representations or promises outside of what is written in these Terms.</p>
          <h3>Severability</h3>
          <p>If any provision of these Terms is found by a court of competent jurisdiction to be invalid, illegal, or unenforceable, that provision shall be modified to the minimum extent necessary to make it enforceable, or severed from these Terms if modification is not possible, without affecting the validity and enforceability of the remaining provisions.</p>
          <h3>Waiver</h3>
          <p>No failure or delay by Ravan Technologies Private Limited in exercising any right, remedy, or privilege under these Terms shall constitute or be deemed a waiver of that right, remedy, or privilege. A waiver of any particular breach or default shall not be deemed a waiver of any subsequent breach or default of the same or any other provision.</p>
          <h3>Assignment</h3>
          <p>You may not assign, transfer, or sub-license any of your rights or obligations under these Terms without our prior written consent. We may assign these Terms in whole or in part to an affiliate or in connection with a merger, acquisition, or sale of substantially all of our assets, with notice to you.</p>
          <h3>No Third-Party Beneficiaries</h3>
          <p>These Terms do not create any rights for any third party. No third party shall have any right to enforce any provision of these Terms.</p>
          <h3>Notices</h3>
          <p>All legal notices to us under these Terms must be sent to <strong>info@ravan.ai</strong> with a descriptive subject line. Notices sent to your registered email address shall be deemed received by you. We are not responsible for notices sent to outdated email addresses if you have not updated your account details.</p>
        </div>

        {/* 20 — renumbered to keep contact last */}
        <div className="legal-section" id="contact-terms">
          <span className="legal-section-num">20 — Contact</span>
          <h2>Contact Us</h2>
          <p>For questions about these Terms, please contact:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <tbody>
                <tr><td><strong>Company</strong></td><td>Ravan Technologies Private Limited</td></tr>
                <tr><td><strong>Brand</strong></td><td>Agni by Ravan.ai</td></tr>
                <tr><td><strong>Address</strong></td><td>New Delhi, India</td></tr>
                <tr><td><strong>Email</strong></td><td><a href="mailto:info@ravan.ai">info@ravan.ai</a></td></tr>
                <tr><td><strong>Grievance Officer</strong></td><td>As required under IT Act 2000 & IT Rules 2021 — contact info@ravan.ai with subject "Grievance: Legal"</td></tr>
                <tr><td><strong>Response Time</strong></td><td>We endeavour to respond within 7 business days</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <hr className="legal-divider" />

        {/* Contact card */}
        <div className="legal-contact-card">
          <div className="legal-contact-text">
            <h3>Questions about these Terms?</h3>
            <p>Our team is happy to clarify any aspect of these Terms before you sign up.<br />We respond to all enquiries within 7 business days.</p>
          </div>
          <div className="legal-contact-links">
            <a href="mailto:info@ravan.ai" className="legal-contact-link">✉ info@ravan.ai</a>
            <a href="/faq" className="legal-contact-link">→ See FAQ</a>
          </div>
        </div>

        {/* Footer strip */}
        <div className="legal-footer-strip">
          <p>© {new Date().getFullYear()} Ravan Technologies Pvt. Ltd. · New Delhi, India</p>
          <div className="legal-other-docs">
            <a href="/privacy">Privacy Policy</a>
            <a href="/refund">Refund Policy</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
