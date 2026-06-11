export function CheckIcon({ value }) {
  if (value === "✓") return <span className="pr-check">✓</span>;
  if (value === "✗") return <span className="pr-cross">✗</span>;
  return <span className="pr-val">{value}</span>;
}

export function CapVal({ value }) {
  if (value === true) return <span className="pr-cap-check">✓</span>;
  if (value === null) return <span className="pr-cap-dash">—</span>;
  return <span className="pr-cap-text">{value}</span>;
}
