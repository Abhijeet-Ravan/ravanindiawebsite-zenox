import Link from 'next/link';
import './integrations.css';
import Nav from '../_components/Nav';
import Footer from '../_components/Footer';

export const metadata = {
  title: 'Integrations | Agni by Ravan.ai — Connect Your Stack',
  description: 'Agni connects with Cal.com, GoHighLevel, Twilio, Telynex, Airtel India, and any SIP telephony provider. API-first voice AI for Indian enterprises.',
};

const INTEGRATIONS = [
  {
    name: 'Twilio',
    icon: '📞',
    category: 'Telephony',
    status: 'live',
    desc: 'Connect Agni to Twilio\'s programmable voice infrastructure. Make and receive calls at scale with full control over call routing, recording, and SIP trunking.',
    features: ['SIP Trunking', 'Call Recording', 'IVR Routing', 'Webhooks'],
  },
  {
    name: 'Airtel India',
    icon: '📡',
    category: 'Telephony',
    status: 'live',
    desc: 'Native integration with Airtel\'s enterprise telephony and IQ platform. Optimised for Indian PSTN, with low-latency routing and DLT-compliant outbound calling.',
    features: ['PSTN Outbound', 'DLT Compliant', 'Pan-India Routing', 'Airtel IQ API'],
  },
  {
    name: 'Telynex',
    icon: '🔗',
    category: 'Telephony',
    status: 'live',
    desc: 'Telynex cloud telephony integration for Indian businesses. Supports Hinglish TTS rendering over standard voice channels with TRAI-compliant call flows.',
    features: ['Cloud Telephony', 'Bulk Calling', 'TRAI Compliance', 'CDR Export'],
  },
  {
    name: 'GoHighLevel',
    icon: '⚡',
    category: 'CRM & Automation',
    status: 'live',
    desc: 'Embed Agni voice AI calls directly inside GoHighLevel workflows. Trigger AI calls from GHL pipelines, push call outcomes back as CRM data, and automate follow-ups.',
    features: ['Pipeline Triggers', 'CRM Sync', 'Workflow Actions', 'Lead Scoring'],
  },
  {
    name: 'Cal.com',
    icon: '📅',
    category: 'Scheduling',
    status: 'live',
    desc: 'Agni books appointments directly into Cal.com during live AI calls. No human hand-off required — the AI checks availability, confirms slots, and sends calendar invites in real time.',
    features: ['Real-time Booking', 'Availability Check', 'Calendar Invites', 'Rescheduling'],
  },
  {
    name: 'Salesforce',
    icon: '☁️',
    category: 'CRM & Automation',
    status: 'live',
    desc: 'Sync Agni call data — outcomes, transcripts, sentiment scores — directly to Salesforce CRM. Update lead stages, create tasks, and trigger Salesforce flows from AI call results.',
    features: ['Bi-directional Sync', 'Lead Updates', 'Transcript Logging', 'Flow Triggers'],
  },
  {
    name: 'HubSpot',
    icon: '🧡',
    category: 'CRM & Automation',
    status: 'live',
    desc: 'Connect Agni to HubSpot CRM for outbound calling campaigns. AI calls update contact properties, log activities, and move deals through pipelines automatically.',
    features: ['Contact Sync', 'Deal Pipeline', 'Activity Log', 'Sequence Integration'],
  },
  {
    name: 'Razorpay',
    icon: '💳',
    category: 'Payments',
    status: 'live',
    desc: 'Collect EMI payments, UPI collections, and digital payments via voice AI calls. Agni sends secure Razorpay payment links via SMS during outbound collection calls.',
    features: ['UPI Links', 'EMI Collection', 'Payment Reminders', 'Receipt Confirmation'],
  },
  {
    name: 'WhatsApp Business',
    icon: '💬',
    category: 'Messaging',
    status: 'live',
    desc: 'Combine voice calls with WhatsApp follow-ups. After an Agni call, automatically send transcripts, document requests, or payment links via WhatsApp Business API.',
    features: ['Post-call Follow-up', 'Document Requests', 'Payment Links', 'Template Messages'],
  },
  {
    name: 'Zoho CRM',
    icon: '🔵',
    category: 'CRM & Automation',
    status: 'coming',
    desc: 'Native Zoho CRM connector for Agni — push call outcomes, update lead scores, and trigger Zoho automation workflows from voice AI interactions.',
    features: ['Lead Sync', 'Workflow Triggers', 'Call Logging'],
  },
  {
    name: 'Freshdesk',
    icon: '🟢',
    category: 'Support',
    status: 'coming',
    desc: 'Route escalated AI calls to Freshdesk support tickets automatically. AI handles first-line support; complex queries create tickets with full call context attached.',
    features: ['Auto Ticket Creation', 'Call Context', 'Agent Handoff'],
  },
  {
    name: 'Leadsquared',
    icon: '📊',
    category: 'CRM & Automation',
    status: 'coming',
    desc: 'Leadsquared connector for EdTech and financial services teams using Agni for lead qualification. Sync AI call scores and outcomes into LSQ lead management.',
    features: ['Lead Scoring', 'Activity Sync', 'Campaign Integration'],
  },
];

const SIP_PROTOCOLS = [
  { name: 'SIP/TLS', desc: 'Encrypted SIP signalling over TLS — carrier-grade security for enterprise voice.' },
  { name: 'RTP/SRTP', desc: 'Media stream encryption with SRTP for compliant call recording and storage.' },
  { name: 'WebRTC', desc: 'Browser-based calling with no app download — for in-product voice demos and support.' },
  { name: 'PSTN', desc: 'Direct PSTN interconnect via Indian carrier partners — pan-India number coverage.' },
];

export default function IntegrationsPage() {
  const live = INTEGRATIONS.filter(i => i.status === 'live');
  const coming = INTEGRATIONS.filter(i => i.status === 'coming');

  return (
    <div className="int-page">
      <Nav />
      <main className="int-main">
        <div className="int-hero">
          <span className="int-eyebrow">Integrations</span>
          <h1>Connect Agni to<br />your <em>entire stack</em></h1>
          <p>Native integrations with Indian telephony providers, global CRMs, scheduling tools, and payment gateways — plus REST API and webhooks to build anything custom.</p>
        </div>

        <div className="int-api-strip">
          <div className="int-api-strip-text">
            <h3>API-first architecture</h3>
            <p>Every Agni feature is available via REST API. If we don&apos;t have a native integration, you can build it in minutes.</p>
          </div>
          <a href="https://docs.ravan.ai" target="_blank" rel="noopener noreferrer">View API Docs →</a>
        </div>

        <p className="int-section-label">Live Integrations — {live.length} available</p>

        <div className="int-grid">
          {live.map(item => (
            <div key={item.name} className="int-card">
              <div className="int-card-top">
                <div className="int-card-icon">{item.icon}</div>
                <div className="int-card-name-wrap">
                  <span className="int-card-name">{item.name}</span>
                  <span className="int-card-category">{item.category}</span>
                </div>
              </div>
              <p className="int-card-desc">{item.desc}</p>
              <div className="int-card-features">
                {item.features.map(f => (
                  <span key={f} className="int-card-feature">{f}</span>
                ))}
              </div>
              <div className="int-card-status">
                <span className="int-card-status-dot" />
                Live
              </div>
            </div>
          ))}
        </div>

        <p className="int-section-label">Coming Soon — {coming.length} integrations</p>

        <div className="int-grid">
          {coming.map(item => (
            <div key={item.name} className="int-card">
              <div className="int-card-top">
                <div className="int-card-icon">{item.icon}</div>
                <div className="int-card-name-wrap">
                  <span className="int-card-name">{item.name}</span>
                  <span className="int-card-category">{item.category}</span>
                </div>
              </div>
              <p className="int-card-desc">{item.desc}</p>
              <div className="int-card-features">
                {item.features.map(f => (
                  <span key={f} className="int-card-feature">{f}</span>
                ))}
              </div>
              <div className="int-card-status">
                <span className="int-card-status-dot coming" />
                Coming Q3 2025
              </div>
            </div>
          ))}
        </div>

        <div className="int-sip-block">
          <div className="int-sip-text">
            <h2>Any SIP telephony <em>provider</em></h2>
            <p>Agni supports standard SIP trunking — which means it connects with any Indian or global telephony provider that speaks SIP. Jio, BSNL, Vodafone Idea, Tata Tele, and all international carriers.</p>
            <ul className="int-sip-list">
              <li>Bring your existing DID numbers — no porting required</li>
              <li>Connect your existing PBX or cloud telephony setup</li>
              <li>TRAI and DLT-compliant outbound calling flows built in</li>
              <li>India-hosted infrastructure for sub-300ms round-trip latency</li>
              <li>IVR pass-through and call recording with regional storage</li>
            </ul>
          </div>
          <div className="int-sip-protocols">
            {SIP_PROTOCOLS.map(p => (
              <div key={p.name} className="int-sip-protocol">
                <span className="int-sip-protocol-name">{p.name}</span>
                <span className="int-sip-protocol-desc">{p.desc}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="int-cta">
          <h2>Don&apos;t see your tool? <em>Ask us.</em></h2>
          <p>We build custom integrations for enterprise customers on Scale and Enterprise plans — usually delivered within two weeks.</p>
          <div className="int-cta-btns">
            <Link href="/#contact" className="btn-primary">Request an integration</Link>
            <a href="https://docs.ravan.ai" target="_blank" rel="noopener noreferrer" className="btn-ghost">Browse API docs</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
