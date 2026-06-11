import Link from "next/link";
import { notFound } from "next/navigation";
import "../cs.css";
import Nav from "../../_components/Nav";
import Footer from "../../_components/Footer";
import { CASE_STUDIES_BY_SLUG, CASE_STUDY_SLUGS } from "../caseStudiesData";
import { CaseStudyDetailCta } from "../components/CaseStudyCta";
import CaseStudySidebar from "../components/CaseStudySidebar";

export function generateStaticParams() {
  return CASE_STUDY_SLUGS.map((slug) => ({ slug }));
}

export function generateMetadata({ params }) {
  const s = CASE_STUDIES_BY_SLUG[params.slug];
  if (!s) return {};
  return {
    title: `${s.headline} — ${s.industry} Case Study | Agni India`,
    description: s.tagline,
  };
}

export default function CaseStudyPage({ params }) {
  const s = CASE_STUDIES_BY_SLUG[params.slug];
  if (!s) notFound();

  return (
    <div className="cs-page">
      <Nav />

      <main className="cs-detail-main">
        <div className="cs-detail-breadcrumb">
          <Link href="/case-studies">← all case studies</Link>
          <span>
            {s.industry} · {s.vertical}
          </span>
        </div>

        <div className="cs-detail-hero">
          <span className="cs-eyebrow">
            {s.industry} · {s.location}, {s.state}
          </span>
          <h1>{s.headline}</h1>
          <p className="cs-lead">{s.tagline}</p>
          <div className="cs-detail-tags">
            {s.tags.map((t) => (
              <span key={t} className="cs-detail-tag">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="cs-detail-metrics">
          {s.metrics.map((m) => (
            <div key={m.label} className="cs-big-metric">
              <span className="cs-big-val">{m.val}</span>
              <span className="cs-big-label">{m.label}</span>
              <span className="cs-big-sub">{m.sub}</span>
            </div>
          ))}
        </div>

        <div className="cs-detail-content">
          <div className="cs-detail-body">
            <div className="cs-section">
              <h2>The challenge</h2>
              {s.challenge
                .split("\n")
                .filter(Boolean)
                .map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
            </div>

            <div className="cs-section">
              <h2>The solution</h2>
              {s.solution
                .split("\n")
                .map((line, i) =>
                  line.trim() ? <p key={i}>{line}</p> : <br key={i} />,
                )}
            </div>

            <blockquote className="cs-quote">
              <p>&ldquo;{s.quote.text}&rdquo;</p>
              <cite>— {s.quote.role}</cite>
            </blockquote>

            <div className="cs-section">
              <h2>The results</h2>
              {s.results
                .split("\n")
                .filter(Boolean)
                .map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
            </div>
          </div>

          <CaseStudySidebar study={s} />
        </div>

        <CaseStudyDetailCta />

        <div className="cs-more-studies">
          <p className="cs-more-label">more case studies</p>
          <Link href="/case-studies" className="cs-more-back">
            ← back to all case studies
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
