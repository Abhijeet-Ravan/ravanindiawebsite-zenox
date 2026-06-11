import Link from "next/link";

export default function Footer() {
  return (
    <footer className="site-footer blackout">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="footer-logo-name">agni</span>
            <span className="footer-logo-by">by ravan.ai</span>
          </div>
          <p className="footer-tagline">
            India&apos;s most natural real-time voice AI. Built for how Bharat
            actually talks — in Hinglish, Hindi, Tamil + 8 more.
          </p>
          <div className="footer-badges">
            <span className="footer-badge">India Servers</span>
            <span className="footer-badge">Sub-300ms</span>
            <span className="footer-badge">Hinglish Native</span>
          </div>
          <p className="footer-address">Ravan.ai · New Delhi, India</p>
          <div className="footer-social">
            <a
              href="https://www.linkedin.com/company/ravan-ai/"
              target="_blank"
              rel="noopener"
              className="footer-social-link"
              title="LinkedIn"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
                <circle cx="4" cy="4" r="2" />
              </svg>
            </a>
            <a
              href="https://x.com/Ravan_Ai_Agent"
              target="_blank"
              rel="noopener"
              className="footer-social-link"
              title="X / Twitter"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
              </svg>
            </a>
            <a
              href="https://www.instagram.com/ravan.aiagent/"
              target="_blank"
              rel="noopener"
              className="footer-social-link"
              title="Instagram"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <a
              href="http://facebook.com/theravanai"
              target="_blank"
              rel="noopener"
              className="footer-social-link"
              title="Facebook"
            >
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div className="footer-links-wrap">
          <div className="footer-col">
            <span className="footer-col-label">Product</span>
            <Link href="/#demo">Live Demo</Link>
            <Link href="/#languages">Languages</Link>
            <Link href="/#features">Why Agni</Link>
            <Link href="/pricing">Pricing &amp; Plans</Link>
            <Link href="/roi-calculator">ROI Calculator</Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-label">Use Cases</span>
            <Link href="/#usecases">Telesales</Link>
            <Link href="/#usecases">EMI Collections</Link>
            <Link href="/#usecases">Customer Support</Link>
            <Link href="/case-studies">Case Studies</Link>
            <Link href="/case-studies/insurance-renewal-outbound">
              Insurance
            </Link>
          </div>
          <div className="footer-col">
            <span className="footer-col-label">Developers</span>
            <a href="https://docs.ravan.ai/" target="_blank" rel="noopener">
              API Docs
            </a>
            <a href="https://docs.ravan.ai/" target="_blank" rel="noopener">
              Quickstart
            </a>
            <a href="https://docs.ravan.ai/" target="_blank" rel="noopener">
              SDKs
            </a>
            <a href="https://docs.ravan.ai/" target="_blank" rel="noopener">
              Webhooks
            </a>
            <a href="https://docs.ravan.ai/" target="_blank" rel="noopener">
              API Reference
            </a>
          </div>
          <div className="footer-col">
            <span className="footer-col-label">Company</span>
            <Link href="/blog">Blog</Link>
            <Link href="/press">Press &amp; News</Link>
            <Link href="/integrations">Integrations</Link>
            <Link href="/faq">FAQ</Link>
            <a href="https://ravan.ai" target="_blank" rel="noopener">
              Ravan.ai Global
            </a>
            <a href="mailto:info@ravan.ai">Contact Sales</a>
            <a href="mailto:info@ravan.ai">info@ravan.ai</a>
          </div>
        </div>
      </div>

      <div className="footer-mid">
        <p className="footer-mid-note">
          Starting at ₹2,999/month · No credit card required · Live in &lt; 7
          days · Cancel anytime
        </p>
        <a
          href="https://app.ravan.ai/"
          className="footer-mid-cta"
          target="_blank"
          rel="noopener"
        >
          start free →
        </a>
      </div>

      <div className="footer-bottom">
        <span className="footer-copy">
          © 2025 Ravan.ai · Agni India · All rights reserved
        </span>
        <div className="footer-legal">
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms of Service</Link>
          <Link href="/refund">Refund Policy</Link>
          <span className="footer-india-flag">🇮🇳 Made in India</span>
        </div>
      </div>
    </footer>
  );
}
