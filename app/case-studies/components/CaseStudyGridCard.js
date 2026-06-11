import Link from "next/link";
import CaseStudyTypeBadge from "./CaseStudyTypeBadge";

export default function CaseStudyGridCard({ study }) {
  return (
    <Link href={`/case-studies/${study.slug}`} className="cs-card">
      <div className="cs-card-head">
        <div className="cs-card-industry-wrap">
          <span className="cs-card-industry">{study.industry}</span>
          <span className="cs-card-vertical">{study.vertical}</span>
        </div>
        <CaseStudyTypeBadge type={study.type} className="cs-card-type" />
      </div>
      <h3 className="cs-card-h">{study.headline}</h3>
      <div className="cs-card-metrics">
        {study.metrics.slice(0, 2).map((metric) => (
          <div key={metric.label} className="cs-card-metric">
            <span className="cs-card-mval">{metric.val}</span>
            <span className="cs-card-mlbl">{metric.label}</span>
          </div>
        ))}
      </div>
      <div className="cs-card-foot">
        <span className="cs-card-loc">
          {study.location}, {study.state}
        </span>
        <div className="cs-card-tags">
          {study.tags.slice(0, 2).map((tag) => (
            <span key={tag} className="cs-tag">
              {tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
