import { USE_CASES } from './LandingData';

import { useState } from 'react';

export default function UseCasesSection(  ) {
  const [activeUC, setActiveUC] = useState(0);


  return (
          <section className="usecases-section blackout" id="usecases">
        <div className="uc-header reveal">
          <h2>built for how<br /><em>India does business.</em></h2>
          <p>real deployments. real results.<br />deployed in minutes, not months.</p>
        </div>
        <div className="uc-tabs reveal">
          {USE_CASES.map((uc, i) => (
            <button key={uc.id} className={`uc-tab${activeUC === i ? ' active' : ''}`} onClick={() => setActiveUC(i)}>
              <span className="uc-tab-label">{uc.label}</span>
              <span className="uc-tab-industry">{uc.industry}</span>
            </button>
          ))}
        </div>
        <div className="uc-panel-wrap reveal">
          {USE_CASES.map((uc, i) => (
            <div key={uc.id} className={`uc-panel${activeUC === i ? ' active' : ''}`}>
              <div className="uc-left">
                <div className="uc-industry-tag">{uc.industry}</div>
                <div className="uc-big-metric">{uc.metric}</div>
                <div className="uc-metric-label">{uc.metricLabel}</div>
                <blockquote className="uc-quote">{uc.quote}</blockquote>
                <p className="uc-desc">{uc.desc}</p>
                <div className="uc-vs">
                  {uc.vs.map((v, vi) => (
                    <>
                      {vi > 0 && <div key={`div-${vi}`} className="uc-divider" />}
                      <div key={v.label} className="uc-vs-item">
                        <span className={`uc-vs-val${v.accent ? ' accent' : ''}`}>{v.val}</span>
                        <span className="uc-vs-label" style={{whiteSpace:'pre-line'}}>{v.label}</span>
                      </div>
                    </>
                  ))}
                </div>
                <a href={uc.caseStudyHref} className="uc-cs-link">read full case study →</a>
              </div>
              <div className="uc-right">
                {uc.features.map((f) => (
                  <div key={f.title} className="uc-feature">
                    <div className="uc-feature-icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d={f.icon} />
                      </svg>
                    </div>
                    <div className="uc-feature-text">
                      <div className="uc-feature-title">{f.title}</div>
                      <div className="uc-feature-desc">{f.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>);
}