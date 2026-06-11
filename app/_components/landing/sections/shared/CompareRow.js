"use client";

function CompareRow({ feature, sub, agni, b, c, d }) {
  return (
    <tr className="comparison-row">
      <td className="outcome-cell">
        <span className="outcome-title">{feature}</span>
        <span className="outcome-subtitle">{sub}</span>
      </td>
      {[agni, b, c, d].map(([cls, tag, desc], i) => (
        <td key={i} className={i === 0 ? "ctd-a agni-cell" : "competitor-cell"}>
          <span className={`ct-tag ${cls}`}>
            <span className="ct-dot" />
            {tag}
          </span>
          <span className="ct-desc">{desc}</span>
        </td>
      ))}
    </tr>
  );
}

/* ─── Benchmark Section ───────────────────────────────────────── */

export default CompareRow;
