import { Fragment } from "react";
import {
  CAPABILITIES,
  CAPABILITY_CTAS,
  PLAN_NAMES,
} from "../pricingPageContent";
import { CapVal } from "../pricingValueRenderers";

export default function PricingCapabilities() {
  return (
    <div className="pr-capabilities-wrap">
      <p className="pr-capabilities-eyebrow">
        Compare plans across capabilities.
      </p>
      <div className="pr-table-scroll">
        <table className="pr-cap-table">
          <thead>
            <tr>
              <th className="pr-cap-th-label">Capability</th>
              {PLAN_NAMES.map((plan) => (
                <th
                  key={plan}
                  className={`pr-cap-th-plan${plan === "Growth" ? " pr-cap-th-pop" : ""}`}
                >
                  {plan.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {CAPABILITIES.map((section) => (
              <Fragment key={section.cat}>
                <tr className="pr-cap-cat-row">
                  <td colSpan={5}>{section.cat}</td>
                </tr>
                {section.rows.map((row) => (
                  <tr key={row.label} className="pr-cap-row">
                    <td className="pr-cap-td-label">{row.label}</td>
                    {row.vals.map((val, index) => (
                      <td
                        key={`${row.label}-${index}`}
                        className={`pr-cap-td${index === 1 ? " pr-cap-td-pop" : ""}`}
                      >
                        <CapVal value={val} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}

            <tr className="pr-cap-cta-row">
              <td />
              {CAPABILITY_CTAS.map((cta, index) => (
                <td
                  key={cta.label + index}
                  className={`pr-cap-td${index === 1 ? " pr-cap-td-pop" : ""}`}
                >
                  <a href={cta.href} className="pr-cap-cta-btn">
                    {cta.label}
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="pr-cap-footer">
        <p>
          Higher tiers include everything in lower tiers unless noted. Feature
          set subject to product updates.
        </p>
        <p>
          all plans include voice, LLM, and emotion engine &nbsp;·&nbsp; prices
          excl. 18% GST
        </p>
      </div>
    </div>
  );
}
