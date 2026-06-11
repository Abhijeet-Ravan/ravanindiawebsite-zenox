import { TWILIO_COSTS } from "../pricingPageContent";

export default function PricingTelephonyCosts() {
  return (
    <div className="pr-telephony">
      <div className="pr-telephony-header">
        <h2 className="pr-section-h">Telephony costs (separate)</h2>
        <p>
          Agni&apos;s per-minute rate covers AI processing — voice, LLM, emotion
          engine. <strong>The actual phone call</strong> (PSTN connection) is
          billed separately by your telephony provider. Most customers use
          Twilio or Airtel India.
        </p>
      </div>

      <div className="pr-telephony-note">
        <span className="pr-tnote-icon">ℹ</span>
        <span>
          You connect your own Twilio account to Agni. Twilio bills you directly
          for call minutes and phone numbers. These costs do{" "}
          <strong>not</strong> pass through Ravan.ai.
        </span>
      </div>

      <div className="pr-table-scroll">
        <table className="pr-table pr-twilio-table">
          <thead>
            <tr>
              <th>Call type</th>
              <th>Agni platform fee</th>
              <th>Twilio charge</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {TWILIO_COSTS.map((row) => (
              <tr key={row.type} className="pr-row">
                <td className="pr-td-feature">{row.type}</td>
                <td>
                  <span className="pr-cross">{row.agni}</span>
                </td>
                <td>
                  <strong>{row.twilio}</strong>
                </td>
                <td className="pr-td-note">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="pr-twilio-disclaimer">
        Twilio prices are estimates. Actual rates depend on your Twilio
        contract, destination, and traffic volume. Airtel India and other Indian
        carriers may have different rate cards — contact us for a comparison.
      </p>
    </div>
  );
}
