"use client";

import { USE_CASES } from "../../LandingData";
import { UCTestBtn } from "./LandingPageCallSections";
import { USE_CASE_GROUPS, USE_CASE_ICONS } from "./landingUseCaseGroups";

export default function UseCasesSection({
  activeUC,
  setActiveUC,
  setUCCallModal,
}) {
  const activeUseCase = USE_CASES[activeUC] || USE_CASES[0];
  const activeGroup =
    USE_CASE_GROUPS.find((group) =>
      group.useCases.includes(activeUseCase?.id),
    ) || USE_CASE_GROUPS[0];
  const groupedUseCases = activeGroup.useCases
    .map((id) => USE_CASES.find((uc) => uc.id === id))
    .filter(Boolean);

  return (
    <section className="usecases-section blackout" id="usecases">
      <div className="uc-header reveal">
        <h2>
          built for how
          <br />
          <em>India does business.</em>
        </h2>
        <p>
          real deployments. real results.
          <br />
          deployed in minutes, not months.
        </p>
      </div>
      <div className="uc-category-tabs reveal">
        {USE_CASE_GROUPS.map((group) => (
          <button
            key={group.id}
            className={`uc-category-tab${
              activeGroup.id === group.id ? " active" : ""
            }`}
            onClick={() =>
              setActiveUC(
                USE_CASES.findIndex((uc) => uc.id === group.useCases[0]),
              )
            }
          >
            <span className="uc-category-icon">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={group.icon} />
              </svg>
            </span>
            <span className="uc-category-label">{group.label}</span>
            <span className="uc-category-subline">{group.subline}</span>
          </button>
        ))}
      </div>
      <div className="uc-card-deck reveal">
        <div className="uc-deck-head">
          <span>{activeGroup.label}</span>
          <p>{activeGroup.subline}</p>
        </div>
        <div className="uc-card-grid">
          {groupedUseCases.map((uc) => (
            <div
              key={uc.id}
              className={`uc-agent-card${
                activeUseCase?.id === uc.id ? " active" : ""
              }`}
              onMouseEnter={() =>
                setActiveUC(USE_CASES.findIndex((item) => item.id === uc.id))
              }
            >
              <div className="uc-agent-card-top">
                <span className="uc-agent-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d={USE_CASE_ICONS[uc.id]} />
                  </svg>
                </span>
                <div>
                  <div className="uc-agent-industry">{uc.industry}</div>
                  <h3>{uc.label}</h3>
                </div>
                <span className="uc-agent-metric">{uc.metric}</span>
              </div>
              <p className="uc-agent-desc">{uc.desc}</p>
              <div className="uc-agent-proof">
                <span>{uc.metricLabel}</span>
                <a href={uc.caseStudyHref}>Case study</a>
              </div>
              <UCTestBtn
                ucId={uc.id}
                ucLabel={uc.label}
                label="Start browser call"
                className="uc-test-btn-card"
                onOpen={(d) => setUCCallModal(d)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
