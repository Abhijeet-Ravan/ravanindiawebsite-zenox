import { ADD_ONS } from "../pricingPageContent";

export default function PricingAddOns() {
  return (
    <div className="pr-addons">
      <h2 className="pr-section-h">Add-ons &amp; metered charges</h2>
      <p className="pr-section-sub">
        These charges stack on top of your base platform fee and per-minute
        rate. You only pay for what you use — no charge if the feature is not
        active.
      </p>
      <div className="pr-table-scroll">
        <table className="pr-table pr-twilio-table">
          <thead>
            <tr>
              <th>Add-on</th>
              <th>Free allowance</th>
              <th>Price</th>
              <th>Notes</th>
            </tr>
          </thead>
          <tbody>
            {ADD_ONS.map((row) => (
              <tr key={row.name} className="pr-row">
                <td className="pr-td-feature">
                  <strong>{row.name}</strong>
                </td>
                <td className="pr-td-val pr-addon-free-cell">{row.free}</td>
                <td>
                  <strong className="pr-addon-price">{row.price}</strong>
                </td>
                <td className="pr-td-note">{row.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="pr-twilio-disclaimer">
        Add-on usage is tracked per call and billed monthly with your regular
        invoice. KB retrieval and Memory charges apply only to minutes where the
        feature is actively engaged.
      </p>
    </div>
  );
}
