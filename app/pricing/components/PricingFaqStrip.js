export default function PricingFaqStrip() {
  return (
    <div className="pr-faq-strip">
      <div className="pr-faq-strip-text">
        <h3>Still have pricing questions?</h3>
        <p>Read the full pricing FAQ or talk to our team for a custom quote.</p>
      </div>
      <div className="pr-faq-strip-btns">
        <a href="/faq#pricing" className="pr-faq-btn pr-faq-ghost">
          Read pricing FAQ
        </a>
        <a href="mailto:info@ravan.ai" className="pr-faq-btn pr-faq-primary">
          Get a custom quote
        </a>
      </div>
    </div>
  );
}
