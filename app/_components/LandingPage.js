"use client";
/* eslint-disable @next/next/no-img-element */
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import Nav from "./Nav";
import Hero from "./Hero";
import Footer from "./Footer";
import { LANGUAGES, STATS_MARQUEE_ITEMS } from "./LandingData";
import {
  BenchCharts,
  BenchmarkSection,
  CapabilitiesSection,
  CompareRow,
  DevSection,
  DemoWidgetScript,
  IntegrationsSection,
  LandingPagePrimarySections,
  LangCallModal,
  UCCallModal,
} from "./landing/sections/LandingPageSections";
import { useSpeechSynthesis } from "./landing/hooks/useSpeechSynthesis";

const LandingEffects = dynamic(() => import("./LandingEffects"), {
  ssr: false,
});

function DeferredBenchCharts() {
  const [shouldRender, setShouldRender] = useState(false);

  useEffect(() => {
    if (shouldRender) return undefined;
    const target = document.getElementById("benchmarks");
    if (!target || !("IntersectionObserver" in window)) {
      const id = window.setTimeout(() => {
        setShouldRender(true);
      }, 0);

      return () => window.clearTimeout(id);
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShouldRender(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" },
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [shouldRender]);

  return shouldRender ? <BenchCharts /> : null;
}

function LazyYoutubeEmbed({ videoId, title }) {
  const [isLoaded, setIsLoaded] = useState(false);
  const embedTitle = title || "Agni video";

  if (isLoaded) {
    return (
      <div className="news-yt-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={embedTitle}
          loading="lazy"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      className="news-yt-frame news-yt-placeholder"
      onClick={() => setIsLoaded(true)}
      aria-label={`Play ${embedTitle}`}
    >
      <img
        className="news-yt-thumb"
        src={`https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <span className="news-yt-play" aria-hidden="true">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
          <polygon points="8 5 19 12 8 19 8 5" />
        </svg>
      </span>
    </button>
  );
}

export default function LandingPage() {
  const [activeLang, setActiveLang] = useState(0);
  const [activeUC, setActiveUC] = useState(0);
  const [callModal, setCallModal] = useState(null); // { langId, langName, langNative }
  const [ucCallModal, setUCCallModal] = useState(null); // { ucId, ucLabel }
  const { playingLang, playLanguage } = useSpeechSynthesis(
    activeLang,
    LANGUAGES,
  );

  return (
    <>
      <LandingEffects />

      {/* NAV */}
      <Nav />

      <main id="main-content">
        {/* HERO */}
        <Hero />

        {/* HERO VIDEO */}
        {/* <section className="hero-video-section blackout">
        <div className="hero-video-label reveal">agni · in action</div>
        <div className="hero-video-wrap reveal">
          <iframe
            src="https://www.youtube.com/embed/5-PJI1fTRvc?si=CZd44gRbaKxneJbL"
            title="Agni by Ravan.ai — India's Voice AI"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            allowFullScreen
          />
        </div>
      </section> */}

        {/* STATS MARQUEE */}
        {/* <div className="stats-marquee blackout">
        <div className="stats-track">
          {[...STATS_MARQUEE_ITEMS, ...STATS_MARQUEE_ITEMS].map(([val, lbl], i) => (
            <div className="stat-item" key={i}>
              <span className="stat-val">{val}</span>
              <span className="stat-lbl">{lbl}</span>
              {i % 8 !== 7 && <span className="stat-sep">&middot;</span>}
            </div>
          ))}
        </div>
      </div> */}

        {/* TRUSTED BY */}
        {/* <section className="trusted-section blackout">
        <p className="trusted-label">trusted by Indian businesses across</p>
        <div className="trusted-sectors">
          {[
            {
              icon: "M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3",
              label: "BFSI & NBFCs",
            },
            {
              icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253",
              label: "EdTech",
            },
            {
              icon: "M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z",
              label: "Telecom",
            },
            {
              icon: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
              label: "Real Estate",
            },
            {
              icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              label: "Insurance",
            },
            {
              icon: "M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z",
              label: "D2C & E-com",
            },
            { icon: "M13 10V3L4 14h7v7l9-11h-7z", label: "Logistics" },
            {
              icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
              label: "Healthcare",
            },
          ].map((s) => (
            <div key={s.label} className="trusted-sector">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d={s.icon} />
              </svg>
              <span>{s.label}</span>
            </div>
          ))}
        </div>
        <div className="trusted-proof">
          <div className="tp-item">
            <span className="tp-val">50+</span>
            <span className="tp-lbl">companies live</span>
          </div>
          <span className="tp-sep" />
          <div className="tp-item">
            <span className="tp-val">10 crore+</span>
            <span className="tp-lbl">calls handled in India</span>
          </div>
          <span className="tp-sep" />
          <div className="tp-item">
            <span className="tp-val">pan-India</span>
            <span className="tp-lbl">coverage, 29 states</span>
          </div>
          <span className="tp-sep" />
          <div className="tp-item">
            <span className="tp-val">&lt;7 days</span>
            <span className="tp-lbl">avg time to go live</span>
          </div>
        </div>
      </section> */}

        <LandingPagePrimarySections
          activeLang={activeLang}
          setActiveLang={setActiveLang}
          activeUC={activeUC}
          setActiveUC={setActiveUC}
          setCallModal={setCallModal}
          setUCCallModal={setUCCallModal}
        />

        <div className="divider" />

        {/* BENCHMARK */}
        <BenchmarkSection />

        <div className="divider" />

        {/* COMPARE */}
        <section className="compare-section blackout" id="compare">
          <div className="compare-header">
            <span className="compare-kicker reveal">
              Why Agni wins in India
            </span>
            <h2 className="reveal">
              How we
              <br />
              <em>compare</em>
            </h2>
            <p className="reveal">
              A side-by-side comparison of latency, language support,
              compliance, and deployment complexity.
            </p>
          </div>
          <div className="ct-wrap reveal">
            <div className="ct-scroll">
              <table className="ct">
                <thead>
                  <tr>
                    <th>outcome</th>
                    <th className="cth-a">agni</th>
                    <th>bolna ai</th>
                    <th>retell ai</th>
                    <th>vapi</th>
                  </tr>
                </thead>
                <tbody>
                  <CompareRow
                    feature="Hinglish & dialects"
                    sub="Code-switching and regional accents"
                    agni={[
                      "ct-g",
                      "built-in",
                      "50+ Indian accents with mid-call dialect adaptation.",
                    ]}
                    b={[
                      "ct-y",
                      "partial",
                      "Metro Indian English focus with limited dialect tuning.",
                    ]}
                    c={[
                      "ct-r",
                      "global only",
                      "English-first model without Hinglish support.",
                    ]}
                    d={[
                      "ct-r",
                      "outsourced",
                      "Voice quality depends on external providers.",
                    ]}
                  />
                  <CompareRow
                    feature="Indian language count"
                    sub="Languages natively supported"
                    agni={[
                      "ct-g",
                      "10+ languages",
                      "Hindi, Hinglish, Tamil, Telugu, Kannada, Marathi, Bengali, Gujarati, Punjabi, Malayalam, English",
                    ]}
                    b={[
                      "ct-y",
                      "10 languages",
                      "Similar language count without dialect-level tuning.",
                    ]}
                    c={[
                      "ct-r",
                      "~3 Indian",
                      "English plus basic Hindi coverage for limited scenarios.",
                    ]}
                    d={[
                      "ct-d",
                      "via 3rd party",
                      "Third-party TTS/STT stack with inconsistent quality.",
                    ]}
                  />
                  <CompareRow
                    feature="Response latency"
                    sub="Time to first reply"
                    agni={[
                      "ct-g",
                      "<300ms",
                      "Real-time India-hosted responses with no awkward pauses.",
                    ]}
                    b={[
                      "ct-y",
                      "~500ms",
                      "Usable, but above real-time threshold.",
                    ]}
                    c={[
                      "ct-y",
                      "550-800ms",
                      "US-routed calls create higher India latency.",
                    ]}
                    d={[
                      "ct-d",
                      "500-1500ms",
                      "Middleware hops increase delay on complex flows.",
                    ]}
                  />
                  <CompareRow
                    feature="All-in cost per minute"
                    sub="Fully loaded with voice and LLM"
                    agni={[
                      "ct-g",
                      "Rs 8/min",
                      "All-in pricing with no provider stacking surprises.",
                    ]}
                    b={[
                      "ct-y",
                      "Rs 7-12/min",
                      "Platform fee plus usage pricing, with volume discounts.",
                    ]}
                    c={[
                      "ct-r",
                      "Rs 12-25/min",
                      "Base pricing rises quickly after LLM and telephony add-ons.",
                    ]}
                    d={[
                      "ct-r",
                      "Rs 13-28/min",
                      "Stacked provider costs can push totals far above base rates.",
                    ]}
                  />
                  <CompareRow
                    feature="India data residency"
                    sub="All data stored on India servers"
                    agni={[
                      "ct-g",
                      "yes",
                      "100% India-hosted with no cross-border data movement.",
                    ]}
                    b={[
                      "ct-y",
                      "partial",
                      "India-hosted with some external processing components.",
                    ]}
                    c={[
                      "ct-r",
                      "no",
                      "US/EU infrastructure with cross-border data flow.",
                    ]}
                    d={[
                      "ct-r",
                      "no",
                      "Global infrastructure without India-only residency.",
                    ]}
                  />
                  <CompareRow
                    feature="No dev team required"
                    sub="Business teams can deploy"
                    agni={[
                      "ct-g",
                      "managed",
                      "No-code and API paths for non-technical teams.",
                    ]}
                    b={[
                      "ct-r",
                      "devs only",
                      "API-first setup without a visual builder.",
                    ]}
                    c={[
                      "ct-r",
                      "devs only",
                      "Infrastructure layer requires internal engineering ownership.",
                    ]}
                    d={[
                      "ct-r",
                      "devs only",
                      "API-first approach with limited no-code depth.",
                    ]}
                  />
                  <CompareRow
                    feature="Telesales + collections"
                    sub="Objection handling and EMI recovery"
                    agni={[
                      "ct-g",
                      "purpose-built",
                      "India-trained emotion and dialect handling for recovery flows.",
                    ]}
                    b={[
                      "ct-y",
                      "partial",
                      "Generic call flows with limited sales intelligence.",
                    ]}
                    c={[
                      "ct-d",
                      "infrastructure",
                      "You build and maintain all sales logic in-house.",
                    ]}
                    d={[
                      "ct-d",
                      "infrastructure",
                      "Platform layer only with no vertical playbooks.",
                    ]}
                  />
                </tbody>
              </table>
            </div>
          </div>
          <div className="compare-footer reveal">
            <span className="compare-footer-note">
              based on public docs, real deployment costs &amp; competitive
              testing · 2025
            </span>
            <a href="https://app.ravan.ai/" className="btn-primary">
              start free
            </a>
          </div>
        </section>

        <div className="divider" />

        {/* CAPABILITIES TABLE */}
        <CapabilitiesSection />

        <div className="divider" />

        {/* IN THE NEWS */}
        <div className="section-light">
          <div className="sl-bg" aria-hidden="true">
            <span className="sl-blob sl-blob-1" />
            <span className="sl-blob sl-blob-2" />
            <span className="sl-blob sl-blob-3" />
            <span className="sl-blob sl-blob-4" />
          </div>
          <section className="news-section" id="news">
            <div className="news-header reveal">
              <span className="news-tag">press &amp; media</span>
              <h2>
                <em>Agni in the news.</em>
              </h2>
              <p>Global AI stages. Indian tech press. 10M+ social views.</p>
            </div>
            <div className="news-body reveal">
              <div className="news-yt-wrap">
                <LazyYoutubeEmbed
                  videoId="nh7EXXMDrCw"
                  title="Agni Voice AI — Featured Coverage"
                />
              </div>
              <div className="news-cards">
                <a
                  href="https://natlawreview.com/press-releases/global-ai-show-abu-dhabi-2025-concludes-defining-platform-driving-future"
                  className="news-card news-article"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="news-card-top">
                    <span className="news-outlet">National Law Review</span>
                    <span className="news-type-badge">press</span>
                  </div>
                  <p className="news-card-title">
                    Global AI Show Abu Dhabi 2025 — Defining Platform Driving
                    the Future of AI
                  </p>
                  <span className="news-read-more">read article →</span>
                </a>
                <a
                  href="https://www.instagram.com/reels/DVLdYy3gUWq/"
                  className="news-card news-reel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="news-card-top">
                    <span className="news-outlet news-ig">
                      <svg
                        className="news-ig-icon"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="12"
                        height="12"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      Instagram Reel
                    </span>
                    <span className="news-type-badge news-type-reel">reel</span>
                  </div>
                  <div className="news-reel-preview">
                    <div className="news-reel-play">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <span className="news-reel-label">Watch on Instagram</span>
                  </div>
                </a>
                <a
                  href="https://www.instagram.com/reels/DVnqcdfjP5b/"
                  className="news-card news-reel"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="news-card-top">
                    <span className="news-outlet news-ig">
                      <svg
                        className="news-ig-icon"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        width="12"
                        height="12"
                      >
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                      Instagram Reel
                    </span>
                    <span className="news-type-badge news-type-reel">reel</span>
                  </div>
                  <div className="news-reel-preview">
                    <div className="news-reel-play">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                      >
                        <polygon points="5 3 19 12 5 21 5 3" />
                      </svg>
                    </div>
                    <span className="news-reel-label">Watch on Instagram</span>
                  </div>
                </a>
              </div>
            </div>
          </section>
        </div>

        <div className="divider" />

        {/* CTA */}
        <section className="final-cta" id="contact">
          <h2 className="reveal">
            India&apos;s voice,
            <br />
            <em>finally.</em>
          </h2>
          <p className="reveal">
            Talk to Agni. In your language. On your terms.
          </p>
          <div className="cta-buttons reveal">
            <a href="https://app.ravan.ai/" className="btn-primary">
              start free — no credit card
            </a>
            <a
              href="https://docs.ravan.ai/"
              className="btn-ghost"
              target="_blank"
              rel="noopener"
            >
              view api docs
            </a>
          </div>
          <div className="phone-cta-wrap reveal">
            <span className="phone-cta-label">
              or call our AI agent directly
            </span>
            <a href="tel:+911149816893" className="phone-cta-btn">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.18 9.18 19.79 19.79 0 01.1 4.55 2 2 0 012.08 2.36h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L6.91 9.4a16 16 0 006.72 6.72l1.4-1.4a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z" />
              </svg>
              +91 11 4981 6893
            </a>
            <span className="phone-cta-note">
              Available 24/7 · Hindi, Hinglish, English
            </span>
          </div>
        </section>
      </main>

      {/* LANG CALL MODAL */}
      {callModal && (
        <LangCallModal
          langId={callModal.langId}
          langName={callModal.langName}
          langNative={callModal.langNative}
          onClose={() => setCallModal(null)}
          onConnected={callModal.onConnected}
        />
      )}

      {/* USE-CASE DEMO MODAL */}
      {ucCallModal && (
        <UCCallModal
          ucId={ucCallModal.ucId}
          ucLabel={ucCallModal.ucLabel}
          onClose={() => setUCCallModal(null)}
          onConnected={ucCallModal.onConnected}
        />
      )}

      {/* FOOTER */}
      <Footer />

      {/* LiveKit Demo */}
      <DemoWidgetScript />
      {/* Benchmark Charts */}
      <DeferredBenchCharts />
    </>
  );
}

/* ─── LangDemoBtn — opens the call modal, enforces rate limit ─── */
