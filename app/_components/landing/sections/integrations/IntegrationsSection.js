"use client";
/* eslint-disable @next/next/no-img-element */

const GF = (d) => `https://www.google.com/s2/favicons?domain=${d}&sz=128`;
const INTEGRATIONS = [
  { name: "Salesforce", cat: "CRM", logo: GF("salesforce.com") },
  { name: "HubSpot", cat: "CRM", logo: GF("hubspot.com") },
  { name: "Zoho CRM", cat: "CRM", logo: GF("zoho.com") },
  { name: "WhatsApp", cat: "Messaging", logo: GF("whatsapp.com") },
  { name: "GoHighLevel", cat: "CRM", logo: GF("gohighlevel.com") },
  { name: "Razorpay", cat: "Payments", logo: GF("razorpay.com") },
  { name: "Google Sheets", cat: "Data", logo: GF("sheets.google.com") },
  { name: "Freshdesk", cat: "Support", logo: GF("freshdesk.com") },
  { name: "LeadSquared", cat: "CRM", logo: GF("leadsquared.com") },
  { name: "Twilio", cat: "Telephony", logo: GF("twilio.com") },
  { name: "Cal.com", cat: "Calendar", logo: GF("cal.com") },
  { name: "Webhook", cat: "API", logo: GF("webhooks.io") },
];

function IntegrationsSection() {
  return (
    <div className="section-light" id="integrations">
      <div className="sl-bg" aria-hidden="true">
        <span className="sl-blob sl-blob-1" />
        <span className="sl-blob sl-blob-2" />
        <span className="sl-blob sl-blob-3" />
        <span className="sl-blob sl-blob-4" />
      </div>
      <section className="integ-section">
        <div className="integ-heading reveal">
          <span className="integ-eyebrow">plug &amp; play integrations</span>
          <h2>
            Works with your <em>entire stack.</em>
          </h2>
          <p>
            Connect Agni to your CRM, telephony, payments, and data tools. No
            custom middleware required.
          </p>
        </div>
        <div className="integ-diagram-wrap reveal">
          <div className="integ-compact-grid">
            {INTEGRATIONS.map((integ) => (
              <div key={integ.name} className="integ-compact-chip">
                {integ.logo && (
                  <img
                    src={integ.logo}
                    alt=""
                    className="integ-compact-logo"
                    onError={(e) => {
                      e.target.style.display = "none";
                    }}
                  />
                )}
                <span className="integ-compact-name">{integ.name}</span>
                <span className="integ-compact-cat">{integ.cat}</span>
              </div>
            ))}
          </div>
          <div className="integ-side">
            <div className="integ-stats">
              {[
                { val: "50+", label: "native integrations" },
                { val: "REST API", label: "for any custom stack" },
                { val: "Webhook", label: "real-time event triggers" },
              ].map((s) => (
                <div key={s.label} className="integ-stat">
                  <span className="integ-stat-val">{s.val}</span>
                  <span className="integ-stat-lbl">{s.label}</span>
                </div>
              ))}
            </div>
            <a
              href="https://docs.ravan.ai/"
              className="integ-cta"
              target="_blank"
              rel="noopener"
            >
              view all integrations →
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
/* ─── Developers Section ──────────────────────────────────────── */

export default IntegrationsSection;
