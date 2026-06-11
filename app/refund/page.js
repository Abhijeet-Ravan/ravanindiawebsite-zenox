import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import "../legal/legal.css";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Refund Policy | Agni by Ravan.ai",
  description:
    "Refund and cancellation policy for Agni voice AI platform. Understand our billing practices, refund eligibility, and how to request a refund.",
};

function getReviewDate() {
  const base = new Date("2025-01-01T00:00:00+05:30");
  const ms15 = 15 * 24 * 60 * 60 * 1000;
  const periods = Math.floor((Date.now() - base.getTime()) / ms15);
  const d = new Date(base.getTime() + periods * ms15);
  return d.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  });
}

export default function RefundPage() {
  const reviewDate = getReviewDate();
  return (
    <div className="legal-page">
      <Nav />
      <main className="legal-main">
        {/* Hero */}
        <div className="legal-hero">
          <span className="legal-eyebrow">Legal · ravan.ai</span>
          <h1>
            Refund <em>Policy</em>
          </h1>
          <div className="legal-hero-meta">
            <span className="legal-updated">
              Last reviewed: <strong>{reviewDate}</strong>
            </span>
            <span className="legal-badge">Reviewed every 15 days</span>
          </div>
          <div className="legal-nav-strip">
            <a href="/terms" className="legal-nav-pill">
              terms of service
            </a>
            <a href="/privacy" className="legal-nav-pill">
              privacy policy
            </a>
            <a href="/refund" className="legal-nav-pill active">
              refund policy
            </a>
          </div>
        </div>

        {/* Summary box */}
        <div className="legal-info-box legal-summary-box">
          <p>
            <strong>Summary:</strong> Monthly subscriptions are non-refundable
            once charged. Per-minute usage charges are non-refundable once calls
            are completed. Service credit (not cash) may be issued for platform
            outages exceeding our SLA. Enterprise customers have custom refund
            terms per their contract. We honour a 7-day refund window for
            first-time subscribers who have not used the platform.
          </p>
        </div>

        {/* TOC */}
        <div className="legal-toc">
          <p className="legal-toc-title">Table of Contents</p>
          <ol>
            <li>
              <a href="#general-r">General Principles</a>
            </li>
            <li>
              <a href="#monthly-sub">Monthly Subscriptions</a>
            </li>
            <li>
              <a href="#first-time">First-Time Subscriber Window</a>
            </li>
            <li>
              <a href="#usage-charges">Per-Minute Usage Charges</a>
            </li>
            <li>
              <a href="#cancellation">Cancellation</a>
            </li>
            <li>
              <a href="#downgrade">Downgrade Policy</a>
            </li>
            <li>
              <a href="#outages">Service Outages & SLA Credits</a>
            </li>
            <li>
              <a href="#failed-payments">Failed Payments</a>
            </li>
            <li>
              <a href="#enterprise-r">Enterprise Plans</a>
            </li>
            <li>
              <a href="#exceptions">Exceptional Circumstances</a>
            </li>
            <li>
              <a href="#requesting">How to Request a Refund</a>
            </li>
            <li>
              <a href="#chargebacks-r">Chargebacks & Disputes</a>
            </li>
            <li>
              <a href="#processing">Refund Processing</a>
            </li>
            <li>
              <a href="#contact-refund">Contact Us</a>
            </li>
          </ol>
        </div>

        {/* 1 */}
        <div className="legal-section" id="general-r">
          <span className="legal-section-num">01 — General</span>
          <h2>General Principles</h2>
          <p>
            Agni is a Software-as-a-Service (SaaS) platform. Like most SaaS
            providers, our subscriptions are structured as access fees for a set
            of features and infrastructure. Because infrastructure costs are
            incurred on your behalf from the moment your subscription activates
            — regardless of how much you actually use the platform — we operate
            on a <strong>generally non-refundable basis</strong> for
            subscription fees.
          </p>
          <p>
            However, we recognise that exceptional circumstances arise and we
            aim to be fair. This policy sets out the specific situations in
            which refunds, credits, or adjustments may be made.
          </p>
          <p>
            All refunds, where issued, will be processed in Indian Rupees (INR)
            to the original payment method. GST paid on refunded amounts will be
            reversed in accordance with applicable GST rules.
          </p>
          <div className="legal-callout">
            <span className="legal-callout-icon">📋</span>
            <p>
              <strong>Key principle:</strong> We do not issue refunds for
              change-of-mind cancellations after the first 7-day window, for
              dissatisfaction with AI conversation quality (which varies by use
              case configuration), or for regulatory non-compliance issues on
              your side.
            </p>
          </div>
        </div>

        {/* 2 */}
        <div className="legal-section" id="monthly-sub">
          <span className="legal-section-num">02 — Monthly Subscriptions</span>
          <h2>Monthly Subscriptions</h2>
          <p>Monthly subscription fees (₹2,999 / ₹5,999 / ₹12,999) are:</p>
          <ul>
            <li>
              <strong>Billed in advance</strong> on the first day of each
              billing cycle
            </li>
            <li>
              <strong>Non-refundable</strong> once the billing cycle has
              commenced, except as described in the First-Time Subscriber Window
              (Section 3) or Exceptional Circumstances (Section 10)
            </li>
            <li>
              Not pro-rated if you cancel partway through a billing cycle — you
              retain access until the end of the paid period
            </li>
            <li>
              Not refundable if your account is suspended for violation of our
              Terms of Service
            </li>
          </ul>
          <p>
            When you cancel your subscription, it remains active until the end
            of the current billing period. You will not be charged for the next
            billing cycle, but no refund is issued for the remainder of the
            current cycle.
          </p>
        </div>

        {/* 3 */}
        <div className="legal-section" id="first-time">
          <span className="legal-section-num">03 — First-Time Window</span>
          <h2>First-Time Subscriber Window</h2>
          <p>
            If you are a <strong>first-time paying subscriber</strong> (never
            previously held a paid Agni subscription) and you request a refund
            within <strong>7 calendar days</strong> of your first payment, we
            will issue a full refund of the subscription fee, provided:
          </p>
          <ul>
            <li>
              You have made fewer than 50 AI call minutes through the platform
              during this period
            </li>
            <li>You have not violated the Terms of Service</li>
            <li>
              You submit the refund request to info@ravan.ai within 7 calendar
              days of the charge date
            </li>
            <li>
              You have not previously obtained a refund under this clause
              (one-time per business entity)
            </li>
          </ul>
          <p>
            Per-minute usage charges incurred during the 7-day period are not
            refundable even under this window. The 7-day window applies to the{" "}
            <strong>subscription base fee only</strong>.
          </p>
          <div className="legal-info-box">
            <p>
              <strong>Note:</strong> This window is designed to give you a fair
              chance to evaluate whether the platform meets your needs without
              risk. However, it is not intended for customers who have actively
              used and extracted value from the platform during this period.
            </p>
          </div>
        </div>

        {/* 4 */}
        <div className="legal-section" id="usage-charges">
          <span className="legal-section-num">04 — Usage Charges</span>
          <h2>Per-Minute Usage Charges</h2>
          <p>
            Per-minute AI usage charges (₹8–₹9.5 per minute for overage beyond
            your included minutes, depending on your plan) are{" "}
            <strong>non-refundable</strong> once calls have been completed. This
            is because:
          </p>
          <ul>
            <li>
              AI processing resources (STT, LLM, TTS) are consumed in real-time
              during the call
            </li>
            <li>
              The infrastructure cost is incurred regardless of whether the
              business outcome of the call was satisfactory
            </li>
            <li>Usage data is verifiable from call logs in your dashboard</li>
          </ul>
          <h3>Exceptions for Technical Failures</h3>
          <p>Usage credits (not cash refunds) may be issued for calls that:</p>
          <ul>
            <li>
              Failed to connect due to a documented platform-side error (not a
              telephony/network issue on the recipient's end)
            </li>
            <li>
              Were charged but the recording/transcript was never generated due
              to a platform bug
            </li>
            <li>
              Were incorrectly double-billed due to a billing system error
            </li>
          </ul>
          <p>
            To claim a usage credit for technical failure, email info@ravan.ai
            with the call SID, timestamp, and description of the issue within 14
            days of the affected billing period.
          </p>
        </div>

        {/* 5 */}
        <div className="legal-section" id="cancellation">
          <span className="legal-section-num">05 — Cancellation</span>
          <h2>Cancellation</h2>
          <p>You can cancel your subscription at any time:</p>
          <ul>
            <li>
              From <strong>Settings → Subscription → Cancel Plan</strong> in
              your account dashboard
            </li>
            <li>
              By emailing info@ravan.ai with subject "Cancel Subscription" from
              your registered email address
            </li>
          </ul>
          <p>
            <strong>Effect of cancellation:</strong>
          </p>
          <ul>
            <li>
              Your subscription remains active and all features remain
              accessible until the last day of the current billing cycle
            </li>
            <li>
              Your account enters a 30-day data-retention window after the
              subscription ends
            </li>
            <li>
              During the 30-day window, you can log in, export your data
              (recordings, transcripts, agent configs), and reactivate if you
              change your mind
            </li>
            <li>
              After 30 days, your account and all associated data are
              permanently deleted
            </li>
            <li>
              No refund is issued for unused days of the current billing cycle
            </li>
          </ul>
          <h3>Cancellation and Reactivation</h3>
          <p>
            If you reactivate your subscription within the 30-day data-retention
            window, your account data is fully restored and no new setup is
            required. Reactivation is treated as a new subscription — the 7-day
            first-time refund window does not apply to reactivations.
          </p>
        </div>

        {/* 6 */}
        <div className="legal-section" id="downgrade">
          <span className="legal-section-num">06 — Downgrades</span>
          <h2>Downgrade Policy</h2>
          <p>
            Downgrading from a higher plan (e.g., Scale → Growth, Growth →
            Starter) takes effect at the end of the current billing cycle. The
            difference in plan cost is <strong>not refunded</strong> as a
            partial credit for the remaining days of the current cycle.
          </p>
          <p>
            On downgrade, you may lose access to features not available on your
            new plan (e.g., API access, concurrent call limits). Data associated
            with those features (API keys, excess knowledge bases) is retained
            for 30 days and then deleted if not addressed. We will notify you of
            any data at risk before the downgrade takes effect.
          </p>
        </div>

        {/* 7 */}
        <div className="legal-section" id="outages">
          <span className="legal-section-num">07 — Service Outages</span>
          <h2>Service Outages & SLA Credits</h2>
          <h3>Enterprise Plan SLA</h3>
          <p>
            Enterprise plans with a contracted SLA are eligible for service
            credits when uptime falls below the guaranteed threshold. Credits
            are calculated as:
          </p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <thead>
                <tr>
                  <th>Monthly Uptime</th>
                  <th>Credit</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>99.0% – 99.9%</td>
                  <td>10% of monthly subscription fee as account credit</td>
                </tr>
                <tr>
                  <td>95.0% – 98.9%</td>
                  <td>25% of monthly subscription fee as account credit</td>
                </tr>
                <tr>
                  <td>Below 95.0%</td>
                  <td>50% of monthly subscription fee as account credit</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            SLA credits are applied to your next invoice as account credit. They
            are not payable as cash and are not transferable. Credits must be
            claimed within 30 days of the affected billing period by emailing
            info@ravan.ai.
          </p>
          <h3>Starter / Growth / Scale Plans</h3>
          <p>
            These plans are provided on a best-effort basis without guaranteed
            uptime SLAs. In the event of a significant, documented platform-wide
            outage (exceeding 4 hours of full unavailability), we may, at our
            discretion, issue a goodwill credit of up to one day's subscription
            fee. Such credits are at our sole discretion and do not constitute
            an SLA commitment.
          </p>
        </div>

        {/* 8 */}
        <div className="legal-section" id="failed-payments">
          <span className="legal-section-num">08 — Failed Payments</span>
          <h2>Failed Payments</h2>
          <p>
            If a payment fails (expired card, insufficient funds, bank decline):
          </p>
          <ul>
            <li>
              We retry the charge on Day 3 and Day 7 after the original due date
            </li>
            <li>
              You will receive email notification of the failed payment
              immediately and reminder on each retry
            </li>
            <li>Your account remains active during the 7-day retry window</li>
            <li>
              If payment fails on all three attempts, your account is suspended
              (not deleted) on Day 8
            </li>
            <li>
              Suspended accounts retain data for 30 days; you can reactivate by
              completing payment
            </li>
            <li>
              After 30 days of suspension without payment, the account is
              treated as cancelled
            </li>
          </ul>
          <p>
            There is no late payment fee. Once you update your payment method
            and settle any outstanding balance, your account is restored with
            all data intact.
          </p>
        </div>

        {/* 9 */}
        <div className="legal-section" id="enterprise-r">
          <span className="legal-section-num">09 — Enterprise</span>
          <h2>Enterprise Plans</h2>
          <p>
            Enterprise plans (custom pricing, ₹7/min) are governed by a separate
            Master Service Agreement (MSA) or Order Form. The refund and
            cancellation terms in the MSA supersede this general policy.
          </p>
          <p>
            If no specific terms are stated in your MSA, the following defaults
            apply:
          </p>
          <ul>
            <li>
              Annual prepaid Enterprise fees are refundable on a pro-rata basis
              for unused full calendar months, minus a 10% early termination fee
            </li>
            <li>Usage charges incurred are non-refundable</li>
            <li>
              Termination for cause (material breach by us) entitles you to a
              full refund of unused prepaid amounts without termination fee
            </li>
          </ul>
          <p>
            Contact your dedicated account manager or email info@ravan.ai for
            Enterprise billing queries.
          </p>
        </div>

        {/* 10 */}
        <div className="legal-section" id="exceptions">
          <span className="legal-section-num">10 — Exceptions</span>
          <h2>Exceptional Circumstances</h2>
          <p>
            We evaluate refund requests outside our standard policy on a
            case-by-case basis in genuine exceptional circumstances. These may
            include:
          </p>
          <ul>
            <li>
              <strong>Duplicate charges:</strong> If you are charged twice for
              the same billing cycle due to a payment processing error, the
              duplicate charge will always be fully refunded
            </li>
            <li>
              <strong>Charge after cancellation:</strong> If you are charged
              after a valid cancellation confirmation was received by us, the
              erroneous charge will be refunded in full
            </li>
            <li>
              <strong>Medical or bereavement emergency:</strong> We may consider
              a partial credit (not cash refund) for the unused portion of a
              subscription if a documented medical or family emergency prevents
              use. Supporting documentation may be requested.
            </li>
            <li>
              <strong>Platform-side fraud:</strong> If a charge was made on your
              account due to unauthorised access caused by a security failure on
              our part, affected amounts will be refunded
            </li>
          </ul>
          <p>
            We do <strong>not</strong> consider the following exceptional:
          </p>
          <ul>
            <li>
              Dissatisfaction with AI response quality (this varies by
              configuration and use case)
            </li>
            <li>Forgetting to cancel before the renewal date</li>
            <li>Changing business direction or deciding not to use voice AI</li>
            <li>
              Regulatory penalties incurred by you for non-compliant use of the
              platform
            </li>
          </ul>
        </div>

        {/* 11 */}
        <div className="legal-section" id="requesting">
          <span className="legal-section-num">11 — Requesting a Refund</span>
          <h2>How to Request a Refund</h2>
          <p>To initiate a refund or credit request:</p>
          <ol>
            <li>
              Email <strong>info@ravan.ai</strong> with subject line{" "}
              <strong>"Refund Request — [Your Account Email]"</strong>
            </li>
            <li>
              Include your registered email address, the date of the charge, the
              amount charged, and a brief description of why you are requesting
              a refund
            </li>
            <li>
              For usage charge disputes, include the call SID(s) and
              timestamp(s) from your dashboard
            </li>
            <li>
              For first-time subscriber refunds, include confirmation that this
              is your first paid subscription
            </li>
          </ol>
          <p>
            We will acknowledge your request within 2 business days and provide
            a final decision within 7 business days.
          </p>
        </div>

        {/* 11b — Chargebacks */}
        <div className="legal-section" id="chargebacks-r">
          <span className="legal-section-num">11b — Chargebacks</span>
          <h2>Chargebacks & Payment Disputes</h2>
          <p>
            <strong>Always contact us before filing a chargeback.</strong> If
            you have a billing concern — including charges you believe are
            incorrect — email <strong>info@ravan.ai</strong> with subject
            "Billing Dispute" and we will resolve it within 7 business days. We
            maintain complete transaction logs and can quickly verify or correct
            any billing error.
          </p>
          <div className="legal-info-box">
            <p>
              <strong>Chargeback policy:</strong> Filing a chargeback or payment
              reversal with your bank or card issuer without first contacting us
              constitutes a material breach of the Terms of Service and will
              result in: (1) immediate suspension of your account and all active
              campaigns; (2) permanent ban from the Agni platform; (3) active
              dispute of the chargeback with full billing documentation; and (4)
              recovery of associated bank fees and costs. Fraudulent chargebacks
              may be reported to relevant fraud prevention bodies.
            </p>
          </div>
          <p>
            This policy exists to protect the integrity of our billing system
            and to ensure that genuine disputes are resolved through direct
            communication, which is almost always faster and less costly for
            both parties than a formal bank dispute process.
          </p>
        </div>

        {/* 12 */}
        <div className="legal-section" id="processing">
          <span className="legal-section-num">12 — Processing</span>
          <h2>Refund Processing</h2>
          <p>Once a refund is approved:</p>
          <ul>
            <li>
              <strong>Card payments:</strong> Refunded to the original card
              within 5–10 business days (processing time depends on your bank)
            </li>
            <li>
              <strong>UPI payments:</strong> Refunded to the originating UPI
              account within 3–5 business days
            </li>
            <li>
              <strong>Bank transfer (NEFT/RTGS):</strong> Refunded via NEFT to
              the originating account within 7 business days
            </li>
            <li>
              <strong>Account credits:</strong> Applied to your Agni account
              within 1 business day and reflected on your next invoice
            </li>
          </ul>
          <p>
            GST will be reversed on all refunded amounts and a credit note will
            be issued per GST rules. If you have claimed input tax credit on the
            original invoice, you must reverse that credit in your GST return.
          </p>
          <p>
            Agni is not responsible for delays caused by your bank or payment
            processor after we have initiated the refund.
          </p>
        </div>

        {/* 13 */}
        <div className="legal-section" id="contact-refund">
          <span className="legal-section-num">13 — Contact</span>
          <h2>Contact Us</h2>
          <p>For all billing and refund queries:</p>
          <div className="legal-table-wrap">
            <table className="legal-table">
              <tbody>
                <tr>
                  <td>
                    <strong>Company</strong>
                  </td>
                  <td>Ravan Technologies Private Limited</td>
                </tr>
                <tr>
                  <td>
                    <strong>Billing email</strong>
                  </td>
                  <td>
                    <a href="mailto:info@ravan.ai">info@ravan.ai</a> — subject:
                    "Refund Request"
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Response time</strong>
                  </td>
                  <td>
                    2 business days for acknowledgement, 7 business days for
                    decision
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Address</strong>
                  </td>
                  <td>New Delhi, India</td>
                </tr>
                <tr>
                  <td>
                    <strong>Governing law</strong>
                  </td>
                  <td>Laws of India · Jurisdiction: New Delhi courts</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p>
            Consumer disputes may also be raised with the relevant district
            Consumer Disputes Redressal Commission under the Consumer Protection
            Act 2019.
          </p>
        </div>

        <hr className="legal-divider" />

        <div className="legal-contact-card">
          <div className="legal-contact-text">
            <h3>Billing question or dispute?</h3>
            <p>
              We aim to resolve all billing disputes fairly and quickly.
              <br />
              Email us and we will respond within 2 business days.
            </p>
          </div>
          <div className="legal-contact-links">
            <a href="mailto:info@ravan.ai" className="legal-contact-link">
              ✉ info@ravan.ai
            </a>
            <a href="/faq#billing" className="legal-contact-link">
              → Billing FAQ
            </a>
          </div>
        </div>

        <div className="legal-footer-strip">
          <p>
            © {new Date().getFullYear()} Ravan Technologies Pvt. Ltd. · New
            Delhi, India
          </p>
          <div className="legal-other-docs">
            <a href="/terms">Terms of Service</a>
            <a href="/privacy">Privacy Policy</a>
            <a href="/faq">FAQ</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
