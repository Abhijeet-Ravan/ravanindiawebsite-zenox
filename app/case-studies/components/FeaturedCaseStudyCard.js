import Link from "next/link";
import CaseStudyTypeBadge from "./CaseStudyTypeBadge";

export default function FeaturedCaseStudyCard({ study }) {
  return (
    <Link href={`/case-studies/${study.slug}`} className="cs-featured-card">
      <div className="cs-fc-top">
        <span className="cs-fc-industry">
          {study.industry} · {study.vertical}
        </span>
        <CaseStudyTypeBadge type={study.type} className="cs-fc-type" />
      </div>
      <h2 className="cs-fc-h">{study.headline}</h2>
      <p className="cs-fc-tagline">{study.tagline}</p>
      <div className="cs-fc-metrics">
        {study.metrics.map((metric) => (
          <div key={metric.label} className="cs-fc-metric">
            <span className="cs-fc-val">{metric.val}</span>
            <span className="cs-fc-lbl">{metric.label}</span>
          </div>
        ))}
      </div>
      <div className="cs-fc-footer">
        <span className="cs-fc-loc">
          {study.company} · {study.location}, {study.state}
        </span>
        <span className="cs-fc-arrow">read story →</span>
      </div>
    </Link>
  );
}
