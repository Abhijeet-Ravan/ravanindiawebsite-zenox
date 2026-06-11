import { Fragment } from "react";
import { FEATURE_ROWS, PLANS } from "../pricingPageContent";
import { CheckIcon } from "../pricingValueRenderers";

export default function PricingComparisonTable() {
  return (
    <div className="pr-compare-wrap" id="full-comparison">
      <h2 className="pr-section-h">Full feature comparison</h2>
      <div className="pr-table-scroll">
        <table className="pr-table">
          <thead>
            <tr>
              <th className="pr-th-feature">Feature</th>
              {PLANS.map((plan) => (
                <th
                  key={plan.name}
                  className={`pr-th-plan${plan.badge ? " pr-th-pop" : ""}`}
                >
                  <div className="pr-th-name">{plan.name}</div>
                  <div className="pr-th-price">
                    {plan.price}
                    {plan.period}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {FEATURE_ROWS.map((row, index) => {
              const previousCategory =
                index > 0 ? FEATURE_ROWS[index - 1].category : null;

              return (
                <Fragment key={row.label}>
                  {row.category !== previousCategory && (
                    <tr className="pr-category-row">
                      <td colSpan={5}>{row.category}</td>
                    </tr>
                  )}
                  <tr className="pr-row">
                    <td className="pr-td-feature">{row.label}</td>
                    {PLANS.map((plan) => (
                      <td
                        key={plan.name}
                        className={`pr-td-val${plan.badge ? " pr-td-pop" : ""}`}
                      >
                        <CheckIcon value={plan.features[row.label]} />
                      </td>
                    ))}
                  </tr>
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
