"use client";

import { LANGUAGES } from "../../LandingData";
import { LangDemoBtn } from "./LandingPageCallSections";

export default function LanguagesSection({
  activeLang,
  setActiveLang,
  setCallModal,
}) {
  const activeLanguage = LANGUAGES[activeLang] || LANGUAGES[0];
  const coverageShare = Math.min(
    Math.max(parseInt(activeLanguage.speakers, 10) / 8, 8),
    100,
  );

  return (
    <section className="lang-section blackout" id="languages">
      <div className="lang-header reveal">
        <div className="lang-header-left">
          <span className="lang-eyebrow">Indian language voice AI</span>
          <h2>
            Speaks your
            <br />
            <em>customer&apos;s language.</em>
          </h2>
          <p>
            Hindi, Hinglish, Tamil, Telugu, Kannada, Marathi, Bengali, Gujarati,
            Punjabi, Malayalam, and Indian English.
          </p>
        </div>
        <div className="lang-header-stats">
          <div className="lang-stat">
            <span className="lang-stat-num">11</span>
            <span className="lang-stat-lbl">languages</span>
          </div>
          <div className="lang-stat">
            <span className="lang-stat-num">800M+</span>
            <span className="lang-stat-lbl">people covered</span>
          </div>
        </div>
      </div>

      <div className="lang-showcase reveal">
        <div className="lang-tabs-wrap">
          <div className="lang-tabs">
            {LANGUAGES.map((l, i) => (
              <button
                key={l.id}
                className={`lang-tab${activeLang === i ? " active" : ""}`}
                onClick={() => setActiveLang(i)}
              >
                <span className="lang-tab-script">{l.native.charAt(0)}</span>
                <span className="lang-tab-name">{l.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="lang-card">
          <div className="lang-card-left">
            <span className="lang-card-label">Selected language</span>
            <div className="lang-native">{activeLanguage.native}</div>
            <div className="lang-info-row">
              <div className="lang-name">{activeLanguage.name}</div>
              {activeLanguage.tag && (
                <div className="lang-tag">{activeLanguage.tag}</div>
              )}
            </div>
          </div>

          <div className="lang-card-right">
            <div className="lang-quote-block">
              <span className="lang-card-label">Talk naturally</span>
              <div className="lang-sample">{activeLanguage.sample}</div>
            </div>
            <div className="lang-transliteration">{activeLanguage.roman}</div>
            <LangDemoBtn
              key={activeLanguage.id}
              langId={activeLanguage.id}
              langName={activeLanguage.name}
              langNative={activeLanguage.native}
              onOpen={(d) => setCallModal(d)}
            />
          </div>

          <div className="lang-coverage">
            <span className="lang-card-label">Population coverage</span>
            <div
              className="lang-pie"
              style={{
                "--coverage-share": `${coverageShare}%`,
              }}
              aria-label={`${activeLanguage.speakers} ${activeLanguage.name} speakers covered`}
            >
              <span>{activeLanguage.speakers}</span>
            </div>
            <div className="lang-meta">
              <div className="lang-meta-item">
                <span className="lang-meta-val">{activeLanguage.region}</span>
                <span className="lang-meta-key">region</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
