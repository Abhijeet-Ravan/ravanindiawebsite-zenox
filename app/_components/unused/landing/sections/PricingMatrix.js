import { Fragment } from 'react';
import { Check } from 'lucide-react';
import { PRICING_MATRIX, PRICING_MATRIX_FOOTNOTE, PRICING_TIERS } from '../data/pricing';

function MatrixCell({ cell, tierIndex }) {
  if (cell.kind === 'dash') {
    return (
      <span className="pricing-matrix-dash" aria-label="Not included">
        —
      </span>
    );
  }
  if (cell.kind === 'text') {
    return <span className="pricing-matrix-text">{cell.value}</span>;
  }
  const useGreen = tierIndex >= 2;
  return (
    <Check
      className={useGreen ? 'pricing-matrix-check pricing-matrix-check-y' : 'pricing-matrix-check pricing-matrix-check-a'}
      size={16}
      strokeWidth={2}
      aria-label="Included"
    />
  );
}

export default function PricingMatrix() {
  const colCount = PRICING_TIERS.length + 1;

  return (
    <div className="pricing-matrix-block reveal">
      <p className="pricing-matrix-lead">Compare plans across capabilities.</p>
      <div className="pricing-matrix-scroll">
        <table className="pricing-matrix">
          <colgroup>
            <col className="pricing-matrix-col-cap" />
            {PRICING_TIERS.map((tier) => (
              <col key={tier.id} className="pricing-matrix-col-plan" />
            ))}
          </colgroup>
          <thead>
            <tr className="pricing-matrix-head-row">
              <th scope="col" className="pricing-matrix-corner">
                Capability
              </th>
              {PRICING_TIERS.map((tier) => (
                <th
                  key={tier.id}
                  scope="col"
                  className={`pricing-matrix-tier-head${tier.highlight ? ' is-pop' : ''}${tier.id === 'enterprise' ? ' is-ent' : ''}`}
                >
                  {tier.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {PRICING_MATRIX.map((category) => (
              <Fragment key={category.id}>
                <tr className="pricing-matrix-cat-row">
                  <th colSpan={colCount} scope="colgroup" className="pricing-matrix-cat">
                    {category.title}
                  </th>
                </tr>
                {category.rows.map((row) => (
                  <tr key={`${category.id}-${row.label}`} className="pricing-matrix-body-row">
                    <th scope="row" className="pricing-matrix-row-label">
                      {row.label}
                    </th>
                    {row.cells.map((cell, tierIndex) => (
                      <td key={PRICING_TIERS[tierIndex].id} className="pricing-matrix-cell">
                        <MatrixCell cell={cell} tierIndex={tierIndex} />
                      </td>
                    ))}
                  </tr>
                ))}
              </Fragment>
            ))}
            <tr className="pricing-matrix-cta-row">
              <td className="pricing-matrix-cta-spacer" />
              {PRICING_TIERS.map((tier) => (
                <td key={tier.id} className="pricing-matrix-cta-cell">
                  <a
                    href={tier.cta.href}
                    className={`p-cta p-cta-${tier.cta.variant === 'enterprise' ? 'ent' : tier.cta.variant}`}
                    {...(tier.cta.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  >
                    {tier.cta.label}
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="pricing-matrix-footnote">{PRICING_MATRIX_FOOTNOTE}</p>
    </div>
  );
}