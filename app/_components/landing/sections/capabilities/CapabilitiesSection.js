"use client";

import React from "react";
import { HOME_CAPABILITIES } from "./homeCapabilitiesData";

function CapCell({ value }) {
  if (value === true) return <span className="hcap-check">✓</span>;
  if (value === null) return <span className="hcap-dash">—</span>;
  return <span className="hcap-text">{value}</span>;
}

function CapabilitiesSection() {
  return (
    <section className="hcap-section blackout" id="capabilities">
      <div className="hcap-heading">
        <p className="hcap-eyebrow">Compare plans across capabilities.</p>
      </div>
      <div className="hcap-table-scroll">
        <table className="hcap-table">
          <thead>
            <tr>
              <th className="hcap-th-label">Capability</th>
              {["Starter", "Growth", "Scale", "Enterprise"].map((plan) => (
                <th
                  key={plan}
                  className={`hcap-th-plan${plan === "Growth" ? " hcap-th-pop" : ""}`}
                >
                  {plan.toUpperCase()}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {HOME_CAPABILITIES.map((section) => (
              <React.Fragment key={section.cat}>
                <tr className="hcap-cat-row">
                  <td colSpan={5}>{section.cat}</td>
                </tr>
                {section.rows.map((row) => (
                  <tr key={row.label} className="hcap-row">
                    <td className="hcap-td-label">{row.label}</td>
                    {row.vals.map((val, i) => (
                      <td
                        key={i}
                        className={`hcap-td${i === 1 ? " hcap-td-pop" : ""}`}
                      >
                        <CapCell value={val} />
                      </td>
                    ))}
                  </tr>
                ))}
              </React.Fragment>
            ))}
            <tr className="hcap-cta-row">
              <td />
              {[
                { href: "https://app.ravan.ai/", label: "start free" },
                { href: "https://app.ravan.ai/", label: "start free" },
                { href: "https://app.ravan.ai/", label: "start free" },
                { href: "mailto:info@ravan.ai", label: "contact sales" },
              ].map((cta, i) => (
                <td
                  key={i}
                  className={`hcap-td${i === 1 ? " hcap-td-pop" : ""}`}
                >
                  <a href={cta.href} className="hcap-cta-btn">
                    {cta.label}
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <div className="hcap-footer">
        <p>
          Higher tiers include everything in lower tiers unless noted. Feature
          set subject to product updates.
        </p>
        <p>
          all plans include voice, LLM, and emotion engine &nbsp;·&nbsp; prices
          excl. 18% GST
        </p>
      </div>
    </section>
  );
}

/* ─── Integrations Section ───────────────────────────────────── */

export default CapabilitiesSection;
