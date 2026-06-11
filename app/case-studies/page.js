import "./cs.css";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";
import { CASE_STUDY_CARDS, CASE_STUDY_TYPES } from "./caseStudiesData";
import { CaseStudiesBottomCta } from "./components/CaseStudyCta";
import CaseStudyGridCard from "./components/CaseStudyGridCard";
import CaseStudyTypeBadge from "./components/CaseStudyTypeBadge";
import FeaturedCaseStudyCard from "./components/FeaturedCaseStudyCard";

export const metadata = {
  title: "Case Studies — Agni India | Real results across India",
  description:
    "How Indian businesses use Agni voice AI. Real deployments, real metrics — telesales, collections, support, insurance, real estate, and more.",
};

export default function CaseStudiesPage() {
  const featured = CASE_STUDY_CARDS.slice(0, 2);
  const rest = CASE_STUDY_CARDS.slice(2);

  return (
    <div className="cs-page">
      <Nav />

      <main className="cs-main">
        {/* HERO */}
        <div className="cs-page-hero">
          <div className="cs-page-hero-tag">real deployments · real india</div>
          <h1>
            Voice AI that works
            <br />
            <em>where India works.</em>
          </h1>
          <p className="cs-page-hero-sub">
            From Mumbai NBFCs to Tamil Nadu hospital chains — real results from
            Indian businesses that deployed Agni across collections, telesales,
            support, and more.
          </p>
          <div className="cs-page-stats">
            <div className="cs-page-stat">
              <span className="cs-page-stat-val">50+</span>
              <span className="cs-page-stat-lbl">Indian businesses</span>
            </div>
            <span className="cs-page-stat-divider" />
            <div className="cs-page-stat">
              <span className="cs-page-stat-val">8 sectors</span>
              <span className="cs-page-stat-lbl">NBFC, EdTech, Telecom...</span>
            </div>
            <span className="cs-page-stat-divider" />
            <div className="cs-page-stat">
              <span className="cs-page-stat-val">10 crore+</span>
              <span className="cs-page-stat-lbl">calls handled in India</span>
            </div>
          </div>
        </div>

        {/* FEATURED ROW */}
        <div className="cs-featured-row">
          {featured.map((study) => (
            <FeaturedCaseStudyCard key={study.slug} study={study} />
          ))}
        </div>

        {/* GRID */}
        <div className="cs-grid-section">
          <div className="cs-grid-header">
            <span className="cs-grid-label">all case studies</span>
            <div className="cs-type-legend">
              {CASE_STUDY_TYPES.map((type) => (
                <CaseStudyTypeBadge
                  key={type}
                  type={type}
                  className="cs-type-pill"
                />
              ))}
            </div>
          </div>
          <div className="cs-grid">
            {rest.map((study) => (
              <CaseStudyGridCard key={study.slug} study={study} />
            ))}
          </div>
        </div>

        {/* BOTTOM CTA */}
        <CaseStudiesBottomCta />
      </main>

      <Footer />
    </div>
  );
}
