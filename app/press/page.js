import Link from "next/link";
import "./press.css";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";

export const metadata = {
  title: "Press & News | Ravan.ai — Agni Voice AI India",
  description:
    "Media coverage, press mentions, and news about Ravan.ai and Agni — India's leading voice AI platform for enterprises.",
};

const FEATURED_PRESS = [
  {
    outlet: "YourStory",
    title:
      "Ravan.ai raises seed funding to build Hinglish-native voice AI for Indian enterprises",
    excerpt:
      "The Bengaluru-based startup is targeting NBFC collections, EdTech lead generation, and insurance renewals — sectors where voice-first automation has the highest ROI in India.",
    date: "March 2025",
    url: "https://yourstory.com",
    badge: "Funding",
  },
  {
    outlet: "Inc42",
    title:
      "How Agni by Ravan.ai is solving the Hinglish problem that global voice AI players ignored",
    excerpt:
      "With 350 million Hinglish speakers and a 40% failure rate on global AI platforms, Ravan.ai built Agni ground-up for the Indian market — and the results are turning heads in the BFSI sector.",
    date: "February 2025",
    url: "https://inc42.com",
    badge: "Feature",
  },
];

const PRESS_ITEMS = [
  {
    outlet: "Economic Times",
    title:
      "Indian voice AI startups are building for Bharat, not Silicon Valley",
    excerpt:
      "Ravan.ai and peers are designing for India's code-switching, dialect diversity, and regulatory environment rather than adapting Western models.",
    date: "April 2025",
    url: "https://economictimes.indiatimes.com",
  },
  {
    outlet: "TechCrunch India",
    title:
      "Voice AI for collections: India's NBFCs find a regulatory-safe path with AI calling agents",
    excerpt:
      "RBI's updated Fair Practice Code created headaches for lenders — until startups like Ravan.ai built compliance-first AI calling flows.",
    date: "March 2025",
    url: "https://techcrunch.com",
  },
  {
    outlet: "Entrackr",
    title:
      "Ravan.ai clocks 5 lakh+ AI-driven calls per month in first year of operations",
    excerpt:
      "The B2B SaaS company serves clients across NBFC, EdTech, real estate, and insurance verticals and is expanding to Tier-2 markets.",
    date: "February 2025",
    url: "https://entrackr.com",
  },
  {
    outlet: "Mint",
    title:
      "DPDP Act compliance becomes a differentiator for Indian AI companies",
    excerpt:
      "As India's data protection framework takes shape, voice AI companies that built compliance-first architectures are winning enterprise deals.",
    date: "January 2025",
    url: "https://livemint.com",
  },
  {
    outlet: "Business Standard",
    title:
      "AI calling agents replace 3 lakh call centre seats in India: industry report",
    excerpt:
      "The shift to AI-first outbound calling is accelerating in collections, insurance renewals, and real estate site-visit scheduling.",
    date: "January 2025",
    url: "https://business-standard.com",
  },
  {
    outlet: "The Ken",
    title:
      "The quiet revolution in Indian fintech: when your EMI reminder is an AI",
    excerpt:
      "Voice AI adoption in NBFC collections crossed a tipping point in late 2024, as regulatory clarity on automated calls improved repayment rates.",
    date: "December 2024",
    url: "https://the-ken.com",
  },
  {
    outlet: "FactorDaily",
    title: "Ravan.ai's bet: vernacular AI is not a feature, it's the product",
    excerpt:
      "For a country where half the internet users access the web in a language other than English, building AI that understands India's linguistic diversity is existential.",
    date: "November 2024",
    url: "https://factordaily.com",
  },
  {
    outlet: "VCCircle",
    title:
      "B2B SaaS for Bharat: why Indian enterprise AI is diverging from global playbooks",
    excerpt:
      "Investors are backing Indian-first AI plays — including voice — that are designed around local regulation, language, and business culture rather than re-selling US models.",
    date: "October 2024",
    url: "https://vccircle.com",
  },
  {
    outlet: "Analytics India Magazine",
    title:
      "Sub-300ms latency: the technical bar Indian voice AI must clear to replace human agents",
    excerpt:
      "Ravan.ai's CTO explains why latency is the single most important variable in voice AI deployment — and how their India-hosted infrastructure achieves it.",
    date: "September 2024",
    url: "https://analyticsindiamag.com",
  },
];

const STATS = [
  { val: "50+", label: "Press mentions in 2024–25" },
  { val: "12", label: "Media outlets covered" },
  { val: "₹2Cr+", label: "Estimated earned media value" },
  { val: "3", label: "Industry awards shortlisted" },
];

export default function PressPage() {
  return (
    <div className="press-page">
      <Nav />
      <main className="press-main">
        <div className="press-hero">
          <span className="press-eyebrow">Press &amp; Media</span>
          <h1>
            Ravan.ai in the <em>news</em>
          </h1>
          <p>
            Media coverage, features, and press mentions about Agni —
            India&apos;s Hinglish-native voice AI platform for enterprises.
          </p>
        </div>

        <div className="press-stats">
          {STATS.map((s) => (
            <div key={s.label} className="press-stat">
              <div
                className="press-stat-val"
                dangerouslySetInnerHTML={{
                  __html: s.val.replace(/(\d+)/g, "<em>$1</em>"),
                }}
              />
              <div className="press-stat-label">{s.label}</div>
            </div>
          ))}
        </div>

        <div className="press-kit-bar">
          <p>
            Need logos, founder bios, product screenshots, or company facts?
            Download our press kit.
          </p>
          <a href="mailto:info@ravan.ai">Request Press Kit →</a>
        </div>

        <p className="press-section-label">Featured Coverage</p>

        <div className="press-featured">
          {FEATURED_PRESS.map((item) => (
            <div key={item.title} className="press-featured-card">
              <span className="press-featured-badge">{item.badge}</span>
              <span className="press-outlet-logo">{item.outlet}</span>
              <h2 className="press-featured-h">{item.title}</h2>
              <p className="press-featured-excerpt">{item.excerpt}</p>
              <div className="press-card-meta">
                <span className="press-card-date">{item.date}</span>
                <a
                  href={`mailto:info@ravan.ai?subject=Media inquiry — ${item.outlet}`}
                  className="press-card-link"
                >
                  Request full article →
                </a>
              </div>
            </div>
          ))}
        </div>

        <p className="press-section-label press-section-label-more">
          More Coverage — {PRESS_ITEMS.length} articles
        </p>

        <div className="press-grid">
          {PRESS_ITEMS.map((item) => (
            <div key={item.title} className="press-card">
              <span className="press-card-outlet">{item.outlet}</span>
              <h3 className="press-card-h">{item.title}</h3>
              <p className="press-card-excerpt">{item.excerpt}</p>
              <div className="press-card-meta">
                <span className="press-card-date">{item.date}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="press-contact">
          <div className="press-contact-text">
            <h2>Press enquiries</h2>
            <p>
              For interviews, quotes, product demonstrations, or media
              briefings, reach out to our communications team. We typically
              respond within 4 business hours.
            </p>
          </div>
          <a href="mailto:info@ravan.ai" className="btn-primary">
            info@ravan.ai
          </a>
        </div>
      </main>
      <Footer />
    </div>
  );
}
