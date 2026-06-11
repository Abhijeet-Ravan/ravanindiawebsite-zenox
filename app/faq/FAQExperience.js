"use client";

import { useMemo, useState } from "react";

function Chevron() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}

function normalize(value) {
  return value.toLowerCase().trim();
}

function questionMatches(item, query) {
  if (!query) return true;
  return normalize(`${item.q} ${item.a}`).includes(query);
}

export default function FAQExperience({
  sections,
  featuredQuestions,
  totalQuestions,
}) {
  const [query, setQuery] = useState("");
  const [activeSection, setActiveSection] = useState("all");

  const normalizedQuery = normalize(query);
  const hasSearch = normalizedQuery.length > 0;

  const visibleSections = useMemo(() => {
    return sections
      .filter(
        (section) => activeSection === "all" || section.id === activeSection,
      )
      .map((section) => ({
        ...section,
        questions: section.questions.filter((item) =>
          questionMatches(item, normalizedQuery),
        ),
      }))
      .filter((section) => section.questions.length > 0);
  }, [activeSection, normalizedQuery, sections]);

  const visibleQuestionCount = visibleSections.reduce(
    (total, section) => total + section.questions.length,
    0,
  );

  return (
    <>
      <section className="faq-hero">
        <span className="faq-eyebrow">Help &amp; Documentation</span>
        <h1>
          Frequently asked
          <br />
          <em>questions.</em>
        </h1>
        <p>
          Search product, pricing, compliance, languages, call settings, and
          integrations in one place. Can&apos;t find your answer?{" "}
          <a href="mailto:info@ravan.ai">Email us →</a>
        </p>
      </section>

      <section className="faq-search-panel" aria-label="FAQ search">
        <div className="faq-search-copy">
          <span className="faq-panel-label">Search the knowledge base</span>
          <h2>Search Agni product documentation.</h2>
        </div>

        <div className="faq-search-box">
          <span className="faq-search-icon" aria-hidden="true">
            ⌕
          </span>
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search pricing, API, languages, RBI, call transfer..."
            aria-label="Search frequently asked questions"
          />
        </div>

        <div className="faq-search-meta">
          <span>{visibleQuestionCount} matching answers</span>
          <span>{totalQuestions} total questions</span>
        </div>
      </section>

      <section className="faq-featured" aria-label="Popular questions">
        <div className="faq-featured-head">
          <span className="faq-panel-label">Popular questions</span>
          <p>
            Common buyer checks before pricing, security, or deployment calls.
          </p>
        </div>

        <div className="faq-featured-grid">
          {featuredQuestions.map((item) => (
            <button
              key={item.q}
              type="button"
              className="faq-featured-card"
              onClick={() => {
                setQuery(item.q);
                setActiveSection("all");
              }}
            >
              <span>Popular</span>
              <strong>{item.q}</strong>
            </button>
          ))}
        </div>
      </section>

      <div className="faq-layout">
        <aside className="faq-sidebar" aria-label="FAQ categories">
          <span className="faq-panel-label">Topics</span>
          <div className="faq-nav">
            <button
              type="button"
              className={`faq-nav-item${activeSection === "all" ? " active" : ""}`}
              onClick={() => setActiveSection("all")}
            >
              <span>All topics</span>
              <strong>{totalQuestions}</strong>
            </button>

            {sections.map((section) => (
              <button
                key={section.id}
                type="button"
                className={`faq-nav-item${activeSection === section.id ? " active" : ""}`}
                onClick={() => setActiveSection(section.id)}
              >
                <span>{section.title}</span>
                <strong>{section.questions.length}</strong>
              </button>
            ))}
          </div>

          <div className="faq-help-card">
            <span className="faq-panel-label">Need help?</span>
            <p>
              Talk to us about pricing, deployment, API access, or compliance.
            </p>
            <a href="mailto:info@ravan.ai">Contact support →</a>
          </div>
        </aside>

        <section className="faq-results" aria-live="polite">
          <div className="faq-results-head">
            <span className="faq-panel-label">
              {activeSection === "all"
                ? "All answers"
                : sections.find((section) => section.id === activeSection)
                    ?.title}
            </span>
            <p>
              {hasSearch
                ? `Showing answers matching “${query}”.`
                : "Browse by topic or search across all answers."}
            </p>
          </div>

          {visibleSections.length > 0 ? (
            <div className="faq-sections">
              {visibleSections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="faq-section"
                >
                  <h2 className="faq-section-h">{section.title}</h2>

                  <div className="faq-list">
                    {section.questions.map((item) => (
                      <details
                        key={item.q}
                        className="faq-item"
                        open={hasSearch ? true : undefined}
                      >
                        <summary className="faq-q">
                          <span>{item.q}</span>
                          <span className="faq-chevron">
                            <Chevron />
                          </span>
                        </summary>
                        <div className="faq-a">
                          <p>{item.a}</p>
                        </div>
                      </details>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="faq-empty">
              <span className="faq-panel-label">No results</span>
              <h2>No matching FAQ found.</h2>
              <p>
                Try a different keyword, or email us and we&apos;ll help you
                directly.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  setActiveSection("all");
                }}
              >
                Clear search
              </button>
            </div>
          )}
        </section>
      </div>

      <section className="faq-cta">
        <div>
          <span className="faq-panel-label">Still stuck?</span>
          <h3>Get an answer from the team.</h3>
          <p>
            Our team typically responds within a few hours during IST business
            hours.
          </p>
        </div>

        <div className="faq-cta-row">
          <a
            href="mailto:info@ravan.ai"
            className="faq-cta-btn faq-cta-primary"
          >
            Email support →
          </a>
          <a
            href="https://app.ravan.ai/"
            target="_blank"
            rel="noopener"
            className="faq-cta-btn faq-cta-ghost"
          >
            Start free →
          </a>
        </div>
      </section>
    </>
  );
}
