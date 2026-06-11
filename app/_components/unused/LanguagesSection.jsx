"use client";
import { useEffect } from "react";
import LangTalkWidget from "../widgets/LangTalkWidget";

export default function LanguagesSection({
  languages,
  activeLang,
  setActiveLang,
}) {
  useEffect(() => {
    window.speechSynthesis?.cancel();
  }, [activeLang]);

  return (
    <section className="lang-section blackout" id="languages">
      <div className="lang-header reveal">
        <span className="lang-eyebrow">11 languages · 50+ accents</span>
        <div className="lang-header-title-row">
          <h2>
            Speaks every
            <br />
            <em>language of India.</em>
          </h2>
          <div className="lang-header-stats">
            <div className="lang-stat">
              <span className="lang-stat-num">11</span>
              <span className="lang-stat-lbl">languages</span>
            </div>
            <div className="lang-stat">
              <span className="lang-stat-num">50+</span>
              <span className="lang-stat-lbl">accents</span>
            </div>
            <div className="lang-stat">
              <span className="lang-stat-num">800M+</span>
              <span className="lang-stat-lbl">speakers covered</span>
            </div>
          </div>
        </div>
        <p>
          From Hinglish to Tamil, Punjabi to Malayalam — Agni understands how
          India actually talks. Not translated. Trained.
        </p>
      </div>

      <div className="lang-tabs-wrap reveal">
        <div className="lang-tabs">
          {languages.map((l, i) => (
            <button
              key={l.id}
              type="button"
              className={`lang-tab${activeLang === i ? " active" : ""}`}
              onClick={() => setActiveLang(i)}
            >
              <span className="lang-tab-script">{l.native.charAt(0)}</span>
              <span className="lang-tab-name">{l.name}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="lang-card reveal">
        <div className="lang-watermark" aria-hidden="true">
          {languages[activeLang].native}
        </div>

        <div className="lang-card-left">
          <div className="lang-native">{languages[activeLang].native}</div>
          <div className="lang-info-row">
            <div className="lang-name">{languages[activeLang].name}</div>
            {languages[activeLang].tag && (
              <div className="lang-tag">{languages[activeLang].tag}</div>
            )}
          </div>
          <div className="lang-meta">
            <div className="lang-meta-item">
              <span className="lang-meta-val">
                {languages[activeLang].speakers}
              </span>
              <span className="lang-meta-key">speakers</span>
            </div>
            <div className="lang-meta-divider" />
            <div className="lang-meta-item">
              <span className="lang-meta-val">
                {languages[activeLang].region}
              </span>
              <span className="lang-meta-key">region</span>
            </div>
          </div>
        </div>

        <div className="lang-card-right">
          <div className="lang-quote-block">
            <span className="lang-quote-mark">{'"'}</span>
            <div className="lang-sample">{languages[activeLang].sample}</div>
          </div>
          <div className="lang-transliteration">
            {languages[activeLang].roman}
          </div>
          <LangTalkWidget
            key={languages[activeLang].id}
            langId={languages[activeLang].id}
            langName={languages[activeLang].name}
          />
        </div>
      </div>
    </section>
  );
}
