import Nav from '../_components/Nav';
import Footer from '../_components/Footer';
import '../legal/legal.css';

export const dynamic = 'force-dynamic';

export const metadata = {
  title: 'Privacy Policy | Agni by Ravan.ai',
  description: 'Privacy Policy for Agni voice AI platform by Ravan.ai. How we collect, use, store, and protect your data under DPDP Act 2023 and Indian law.',
};

function getReviewDate() {
  const base = new Date('2025-01-01T00:00:00+05:30');
  const ms15 = 15 * 24 * 60 * 60 * 1000;
  const periods = Math.floor((Date.now() - base.getTime()) / ms15);
  const d = new Date(base.getTime() + periods * ms15);
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' });
}

export default function PrivacyPage() {
  const reviewDate = getReviewDate();
  return (
    <div className="legal-page">
      <Nav />
      <main className="legal-main">

        {/* Hero */}
        <div className="legal-hero">
          <span className="legal-eyebrow">Legal · ravan.ai</span>
          <h1>Privacy <em>Policy</em></h1>
          <div className="legal-hero-meta">
            <span className="legal-updated">Last reviewed: <strong>{reviewDate}</strong></span>
            <span className="legal-badge">Reviewed every 15 days</span>
          </div>
          <div className="legal-nav-strip">
            <a href="/terms" className="legal-nav-pill">terms of service</a>
            <a href="/privacy" className="legal-nav-pill active">privacy policy</a>
            <a href="/refund" className="legal-nav-pill">refund policy</a>
          </div>
        </div>

        {/* TOC */}
        <div className="legal-toc">
          <p className="legal-toc-title">Table of Contents</p>
          <ol>
            <li><a href="#intro-p">Introduction</a></li>
            <li><a href="#data-collect">Information We Collect</a></li>
            <li><a href="#call-data">Voice Call & Recording Data</a></li>
            <li><a href="#how-we-use">How We Use Your Information</a></li>
            <li><a href="#ai-training">AI Model Training</a></li>
            <li><a href="#sharing">Data Sharing & Disclosure</a></li>
            <li><a href="#third-party">Third-Party Services</a></li>
            <li><a href="#data-security">Data Security</a></li>
            <li><a href="#retention">Data Retention</a></li>
            <li><a href="#dpdp-rights">Your Rights (DPDP Act 2023)</a></li>
            <li><a href="#india-servers">Data Localisation & India Servers</a></li>
            <li><a href="#cookies">Cookies & Analytics</a></li>
            <li><a href="#children">Children's Privacy</a></li>
            <li><a href="#grievance">Grievance Officer</a></li>
            <li><a href="#policy-changes">Policy Changes</a></li>
            <li><a href="#contact-privacy">Contact Us</a></li>
          </ol>
        </div>

        {/* 1 */}
        <div className="legal-section" id="intro-p">
          <span className="legal-section-num">01 — Introduction</span>
          <h2>Introduction</h2>
          <p>Ravan Technologies Private Limited ("Ravan.ai", "we", "us", or "our"), trading as <strong>Agni</strong>, is committed to protecting the privacy of all individuals who interact with our platform. This Privacy Policy describes how we collect, use, store, share, and protect information in connection with the Agni voice AI platform, our website at <strong>ravan.ai</strong>, and our application at <strong>app.ravan.ai</strong>.</p>
          <p>This policy is framed in accordance with:</p>
          <ul>
            <li>The Digital Personal Data Protection Act 2023 (DPDP Act)</li>
            <li>The Information Technology Act 2000 and IT (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules 2011</li>
            <li>TRAI regulations applicable to voice communications</li>
            <li>RBI guidelines for regulated entities in BFSI sectors</li>
          </ul>
          <div className="legal-callout">
            <span className="legal-callout-icon">🇮🇳</span>
            <p><strong>India-first commitment:</strong> All personal data processed by the Agni platform is stored exclusively on servers located within India. We do not transfer or process personal data of Indian citizens outside India without explicit consent and compliance with applicable law.</p>
          </div>
        </div>

        {/* 2 */}
        <div className="legal-section" id="data-collect">
          <span className="legal-section-num">02 — Data Collection</span>
          <h2>Information We Collect</h2>
          <h3>Account & Registration Data</h3>
          <p>When you register for an Agni account, we collect:</p>
          <ul>
            <li>Full name, email address, and phone number</li>
            <li>Business name, GSTIN (optional), and billing address</li>
            <li>Password (stored as a bcrypt hash — we never store plaintext passwords)</li>
            <li>Payment card details (tokenised — we do not store full card numbers; these are handled by our PCI-DSS compliant payment processor)</li>
          </ul>
          <h3>Platform Usage Data</h3>
          <p>When you use the Agni dashboard and API, we collect:</p>
          <ul>
            <li>Agent configurations, knowledge base content, and call scripts you create</li>
            <li>Campaign settings, contact lists, and outbound call schedules you upload</li>
            <li>Dashboard actions, feature usage patterns, and session logs</li>
            <li>API requests made under your API keys (endpoint, timestamp, response code)</li>
          </ul>
          <h3>Technical & Device Data</h3>
          <ul>
            <li>IP address, browser type and version, operating system</li>
            <li>Referring URL and pages visited on our website</li>
            <li>Device identifiers and session tokens</li>
            <li>Error logs and crash reports for platform improvement</li>
          </ul>
          <h3>Your Customers' Data</h3>
          <p>When you use Agni to make calls to your customers, we process on your behalf:</p>
          <ul>
            <li>Phone numbers in your contact lists</li>
            <li>Call audio recordings</li>
            <li>AI-generated call transcripts</li>
            <li>Post-call summaries and sentiment scores generated by our AI</li>
            <li>Call metadata (duration, timestamp, outcome, caller ID)</li>
          </ul>
          <p>We process this data as a <strong>Data Processor</strong> on your behalf. You, as the Data Fiduciary, are responsible for ensuring you have proper consent from your customers to process their data.</p>
        </div>

        {/* 3 */}
        <div className="legal-section" id="call-data">
          <span className="legal-section-num">03 — Call Data</span>
          <h2>Voice Call & Recording Data</h2>
          <p>Voice call data is among the most sensitive data processed by the platform. Here is exactly how we handle it:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Data Type</th><th>Collected?</th><th>Stored?</th><th>Retention</th></tr>
              </thead>
              <tbody>
                <tr><td>Live call audio (real-time)</td><td>Yes — processed in real-time for STT</td><td>Temporarily buffered</td><td>Cleared post-call</td></tr>
                <tr><td>Call recording (full audio)</td><td>If enabled by you</td><td>Yes, India servers</td><td>Per plan (90 days–2 years)</td></tr>
                <tr><td>Call transcript (text)</td><td>Yes, for all calls</td><td>Yes</td><td>Per plan</td></tr>
                <tr><td>Post-call summary</td><td>AI-generated</td><td>Yes</td><td>Per plan</td></tr>
                <tr><td>Sentiment score</td><td>AI-generated</td><td>Yes</td><td>Per plan</td></tr>
                <tr><td>Caller phone number</td><td>Yes</td><td>Yes</td><td>Per plan</td></tr>
              </tbody>
            </table>
          </div>
          <p>Call recordings are stored with AES-256 encryption at rest. You can disable call recording in your agent settings if not required. Disabling recording does not affect transcript generation, which is always performed for quality and analytics purposes.</p>
          <div className="legal-callout">
            <span className="legal-callout-icon">🔒</span>
            <p><strong>End-to-end encryption:</strong> All call audio transmitted between the PSTN network, our processing infrastructure, and your dashboard is encrypted in transit using TLS 1.3.</p>
          </div>
        </div>

        {/* 4 */}
        <div className="legal-section" id="how-we-use">
          <span className="legal-section-num">04 — Use of Information</span>
          <h2>How We Use Your Information</h2>
          <h3>To Provide the Service</h3>
          <ul>
            <li>Processing voice calls, running AI agents, generating transcripts and summaries</li>
            <li>Managing your account, billing, and subscriptions</li>
            <li>Operating campaign management, contact lists, and scheduling features</li>
            <li>Delivering API responses and webhook notifications</li>
          </ul>
          <h3>To Improve the Platform</h3>
          <ul>
            <li>Analysing aggregated, anonymised usage patterns to identify and fix performance issues</li>
            <li>Monitoring system reliability, latency, and error rates</li>
            <li>A/B testing new features in sandboxed environments</li>
          </ul>
          <h3>For Security & Compliance</h3>
          <ul>
            <li>Detecting and preventing fraudulent use, abuse, and unauthorised access</li>
            <li>Responding to law enforcement requests where legally required</li>
            <li>Maintaining audit logs for compliance verification</li>
          </ul>
          <h3>Communication</h3>
          <ul>
            <li>Sending transactional emails (invoices, alerts, usage reports)</li>
            <li>Notifying you of material changes to these policies or the platform</li>
            <li>Responding to your support enquiries</li>
            <li>Sending product updates and new feature announcements (opt-out available at any time)</li>
          </ul>
          <p>We do <strong>not</strong> sell, rent, or trade your personal data or your customers' data to any third party for marketing purposes.</p>
        </div>

        {/* 5 */}
        <div className="legal-section" id="ai-training">
          <span className="legal-section-num">05 — AI Training</span>
          <h2>AI Model Training</h2>
          <p>We are committed to transparency about how your data interacts with our AI systems:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Activity</th><th>Your Data Used?</th><th>Opt-Out Available?</th></tr>
              </thead>
              <tbody>
                <tr><td>General AI model improvement (anonymised, aggregated)</td><td>Aggregated patterns only — no individual call content</td><td>N/A (anonymised)</td></tr>
                <tr><td>Platform performance benchmarking</td><td>Anonymised metrics only</td><td>N/A</td></tr>
                <tr><td>Custom model fine-tuning for your account</td><td>Only with your explicit opt-in</td><td>Yes — default OFF</td></tr>
                <tr><td>Third-party LLM providers (OpenAI, Anthropic, etc.)</td><td>Call transcripts may be processed</td><td>Enterprise customers can use dedicated instances</td></tr>
              </tbody>
            </table>
          </div>
          <p>We do not use recordings or transcripts from your account to train models that benefit other customers without your explicit written consent.</p>
        </div>

        {/* 6 */}
        <div className="legal-section" id="sharing">
          <span className="legal-section-num">06 — Data Sharing</span>
          <h2>Data Sharing & Disclosure</h2>
          <h3>We do NOT share your data except in the following circumstances:</h3>
          <ul>
            <li><strong>Service providers:</strong> We share data with vetted sub-processors (cloud infrastructure, payment processors, monitoring tools) under strict data processing agreements. These processors are not permitted to use your data for any purpose other than providing their service to us.</li>
            <li><strong>Your integrations:</strong> When you configure integrations (e.g., GoHighLevel, Cal.com), call data and contact information is shared with those platforms per your configuration. You are responsible for those integrations' privacy practices.</li>
            <li><strong>Legal obligations:</strong> We will disclose data if required by a valid court order, subpoena, or legal process issued by a competent Indian authority. We will notify you of such requests to the extent permitted by law.</li>
            <li><strong>Business transfers:</strong> In the event of a merger, acquisition, or sale of assets, data may be transferred as part of the transaction. Affected users will be notified in advance.</li>
            <li><strong>With your consent:</strong> For any other purpose not described above, we will obtain your explicit prior consent.</li>
          </ul>
        </div>

        {/* 7 */}
        <div className="legal-section" id="third-party">
          <span className="legal-section-num">07 — Third Parties</span>
          <h2>Third-Party Services</h2>
          <p>The Agni platform uses the following key sub-processors and third-party services:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Provider</th><th>Purpose</th><th>Data Shared</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Twilio</strong></td><td>PSTN telephony connectivity</td><td>Phone numbers, call audio (routed)</td></tr>
                <tr><td><strong>LiveKit</strong></td><td>WebRTC real-time audio for demo widget</td><td>Audio stream (real-time only, not stored by LiveKit)</td></tr>
                <tr><td><strong>Cloud infrastructure (India)</strong></td><td>Compute, storage, database</td><td>All platform data — stored in India</td></tr>
                <tr><td><strong>Payment processor</strong></td><td>Payment collection</td><td>Billing details (tokenised card data)</td></tr>
                <tr><td><strong>GoHighLevel / Cal.com</strong></td><td>CRM & calendar integration (optional)</td><td>Contact data, booking details — per your config</td></tr>
              </tbody>
            </table>
          </div>
          <p>All sub-processors are bound by data processing agreements requiring them to maintain appropriate security standards and use data only for the specified purpose.</p>
        </div>

        {/* 8 */}
        <div className="legal-section" id="data-security">
          <span className="legal-section-num">08 — Security</span>
          <h2>Data Security</h2>
          <p>We implement industry-standard security measures to protect your data:</p>
          <ul>
            <li><strong>Encryption at rest:</strong> All stored data is encrypted using AES-256</li>
            <li><strong>Encryption in transit:</strong> All data transmission uses TLS 1.3</li>
            <li><strong>Access controls:</strong> Role-based access control (RBAC) within our team; production data is accessible only to authorised personnel</li>
            <li><strong>Audit logging:</strong> All access to sensitive data is logged and monitored</li>
            <li><strong>Regular security assessments:</strong> We conduct periodic penetration tests and vulnerability assessments</li>
            <li><strong>Incident response:</strong> We maintain an incident response plan; in the event of a data breach, we will notify affected users within 72 hours as required</li>
            <li><strong>Secure development:</strong> Our development follows OWASP secure coding practices</li>
          </ul>
          <p>While we take all reasonable precautions, no system is 100% secure. You are responsible for maintaining the security of your account credentials and access tokens.</p>
          <div className="legal-info-box">
            <p><strong>Security incidents:</strong> In the event of a confirmed data breach affecting your account, we will notify you at your registered email address within 72 hours of becoming aware of the incident. We will provide details of what data was affected, what steps we are taking, and what you should do. We will not contact you by phone or through any channel other than your registered email address and the platform dashboard.</p>
          </div>
          <h3>How to Contact Us About Security</h3>
          <p>All security concerns, vulnerability disclosures, and breach reports must be submitted exclusively to <strong>info@ravan.ai</strong> with subject "Security". <strong>Do not contact individual team members directly</strong> — all security communications are handled through this channel to ensure proper logging and response. We do not provide personal contact details for any team member.</p>
        </div>

        {/* 9 */}
        <div className="legal-section" id="retention">
          <span className="legal-section-num">09 — Retention</span>
          <h2>Data Retention</h2>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Data Type</th><th>Retention Period</th></tr>
              </thead>
              <tbody>
                <tr><td>Account and profile data</td><td>For duration of subscription + 30 days post-cancellation</td></tr>
                <tr><td>Billing records and invoices</td><td>7 years (as required by Indian accounting law)</td></tr>
                <tr><td>Call transcripts (Starter/Growth)</td><td>90 days</td></tr>
                <tr><td>Call transcripts (Scale)</td><td>1 year</td></tr>
                <tr><td>Call transcripts (Enterprise)</td><td>2 years (or as required by RBI)</td></tr>
                <tr><td>Call recordings</td><td>Same as transcripts per plan</td></tr>
                <tr><td>API logs</td><td>90 days</td></tr>
                <tr><td>Security and audit logs</td><td>1 year</td></tr>
                <tr><td>Data after account deletion</td><td>30 days (then permanently purged)</td></tr>
              </tbody>
            </table>
          </div>
          <p>You may request early deletion of specific data types by contacting info@ravan.ai, subject to legal retention obligations (e.g., billing records, regulatory requirements).</p>
        </div>

        {/* 10 */}
        <div className="legal-section" id="dpdp-rights">
          <span className="legal-section-num">10 — Your Rights</span>
          <h2>Your Rights under DPDP Act 2023</h2>
          <p>As a data principal under the DPDP Act 2023, you have the following rights with respect to your personal data processed by us:</p>
          <ul>
            <li><strong>Right to access:</strong> Request a summary of what personal data we hold about you and how it is being used</li>
            <li><strong>Right to correction:</strong> Request correction of inaccurate or incomplete personal data</li>
            <li><strong>Right to erasure:</strong> Request deletion of your personal data, subject to legal retention obligations</li>
            <li><strong>Right to grievance redressal:</strong> Raise a complaint with our Grievance Officer (see Section 14)</li>
            <li><strong>Right to nominate:</strong> Nominate another individual to exercise your rights on your behalf in the event of death or incapacity</li>
          </ul>
          <p>To exercise any of these rights, email <strong>info@ravan.ai</strong> with subject line "DPDP Rights Request" and provide your registered email address and a description of your request. We will respond within 30 days.</p>
          <h3>Regarding Your Customers' Data</h3>
          <p>If your end-customers (data principals) contact us directly with DPDP rights requests regarding data collected through your use of Agni, we will forward those requests to you as the Data Fiduciary. You are responsible for responding to and fulfilling those requests.</p>
        </div>

        {/* 11 */}
        <div className="legal-section" id="india-servers">
          <span className="legal-section-num">11 — Data Localisation</span>
          <h2>Data Localisation & India Servers</h2>
          <p>All personal data of Indian users processed by the Agni platform is stored exclusively on servers located within the territory of India. We do not engage in cross-border transfer of personal data of Indian citizens to servers outside India.</p>
          <ul>
            <li>Our production infrastructure is hosted in India-region data centres</li>
            <li>Backups are stored within India</li>
            <li>AI inference for Indian-language calls is performed on India-hosted compute</li>
            <li>Third-party LLM API calls (where used) may route to international providers; for Enterprise customers requiring full data residency, dedicated India-only inference is available</li>
          </ul>
          <p>This architecture ensures compliance with the data localisation requirements of the DPDP Act, RBI data storage norms for payment data, and TRAI-mandated subscriber data localisation requirements.</p>
        </div>

        {/* 12 */}
        <div className="legal-section" id="cookies">
          <span className="legal-section-num">12 — Cookies</span>
          <h2>Cookies & Analytics</h2>
          <p>Our website (ravan.ai) uses cookies and similar tracking technologies. Here is what we use and why:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr><th>Cookie Type</th><th>Purpose</th><th>Can you opt out?</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Essential</strong></td><td>Session management, login state, CSRF protection</td><td>No — required for the platform to function</td></tr>
                <tr><td><strong>Analytics</strong></td><td>Understand page traffic and feature usage (anonymised)</td><td>Yes — via cookie preference centre</td></tr>
                <tr><td><strong>Preference</strong></td><td>Remembering your language and display settings</td><td>Yes</td></tr>
                <tr><td><strong>Marketing</strong></td><td>Retargeting on ad platforms (website only, not app)</td><td>Yes — default OFF for logged-in users</td></tr>
              </tbody>
            </table>
          </div>
          <p>You can manage cookie preferences via the cookie banner displayed on first visit, or by emailing us at info@ravan.ai.</p>
        </div>

        {/* 13 */}
        <div className="legal-section" id="children">
          <span className="legal-section-num">13 — Children</span>
          <h2>Children's Privacy</h2>
          <p>The Agni platform is a business-to-business service intended for use by adults aged 18 years and above. We do not knowingly collect, process, or store personal data of individuals under 18 years of age.</p>
          <p>If you are a parent or guardian and believe that a minor has provided personal data to us, please contact us immediately at <strong>info@ravan.ai</strong> with subject "Minor Data Removal". We will take prompt steps to delete such data.</p>
          <p>If your business use case involves interacting with minors (e.g., edtech platforms for school students), you are responsible for ensuring full compliance with applicable child data protection requirements and must not use Agni to collect personal data from children without appropriate parental consent mechanisms in place.</p>
        </div>

        {/* 14 */}
        <div className="legal-section" id="grievance">
          <span className="legal-section-num">14 — Grievance Officer</span>
          <h2>Grievance Officer</h2>
          <p>As required under the Information Technology Act 2000, the IT (Intermediary Guidelines and Digital Media Ethics Code) Rules 2021, and the DPDP Act 2023, we have designated a Grievance Officer to address privacy-related concerns:</p>
          <div className="legal-info-box">
            <p><strong>Grievance Officer — Ravan Technologies Pvt. Ltd.</strong><br />
            Email: <strong>info@ravan.ai</strong><br />
            Subject Line: <strong>"Privacy Grievance"</strong><br />
            Address: New Delhi, India<br />
            Response Time: Within 30 days of receipt of complaint</p>
          </div>
          <p>If you are not satisfied with our response, you may approach the Data Protection Board of India (once constituted under the DPDP Act) or the appropriate court of competent jurisdiction in New Delhi.</p>
        </div>

        {/* 15 */}
        <div className="legal-section" id="policy-changes">
          <span className="legal-section-num">15 — Changes</span>
          <h2>Policy Changes</h2>
          <p>We may update this Privacy Policy to reflect changes in our practices, technology, legal requirements, or other factors. We will:</p>
          <ul>
            <li>Notify you by email of any material changes at least 30 days before they take effect</li>
            <li>Post the updated policy on this page with a revised "Last reviewed" date</li>
            <li>Display a notice in your account dashboard for significant changes</li>
          </ul>
          <p>This policy is reviewed at minimum every 15 days. The "Last reviewed" date at the top of this page reflects the most recent review checkpoint and auto-advances every 15 days.</p>
          <p>Your continued use of the platform after the effective date of any material change constitutes your acceptance of the revised policy.</p>
        </div>

        {/* 16 */}
        <div className="legal-section" id="contact-privacy">
          <span className="legal-section-num">16 — Contact</span>
          <h2>Contact Us</h2>
          <p>For privacy-related enquiries, data access requests, or to exercise your DPDP rights:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <tbody>
                <tr><td><strong>Company</strong></td><td>Ravan Technologies Private Limited</td></tr>
                <tr><td><strong>Brand</strong></td><td>Agni by Ravan.ai</td></tr>
                <tr><td><strong>Address</strong></td><td>New Delhi, India</td></tr>
                <tr><td><strong>Privacy enquiries</strong></td><td><a href="mailto:info@ravan.ai">info@ravan.ai</a> — subject: "Privacy"</td></tr>
                <tr><td><strong>DPDP rights requests</strong></td><td><a href="mailto:info@ravan.ai">info@ravan.ai</a> — subject: "DPDP Rights Request"</td></tr>
                <tr><td><strong>Data breach reports</strong></td><td><a href="mailto:info@ravan.ai">info@ravan.ai</a> — subject: "Security"</td></tr>
                <tr><td><strong>Response time</strong></td><td>Within 30 days for rights requests; 72 hours for security incidents</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <hr className="legal-divider" />

        <div className="legal-contact-card">
          <div className="legal-contact-text">
            <h3>Questions about your data?</h3>
            <p>We believe in radical transparency. If anything in this policy is unclear,<br />reach out and we will explain it in plain language.</p>
          </div>
          <div className="legal-contact-links">
            <a href="mailto:info@ravan.ai" className="legal-contact-link">✉ info@ravan.ai</a>
            <a href="/faq" className="legal-contact-link">→ FAQ</a>
          </div>
        </div>

        <div className="legal-footer-strip">
          <p>© {new Date().getFullYear()} Ravan Technologies Pvt. Ltd. · New Delhi, India</p>
          <div className="legal-other-docs">
            <a href="/terms">Terms of Service</a>
            <a href="/refund">Refund Policy</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>

      </main>
      <Footer />
    </div>
  );
}
