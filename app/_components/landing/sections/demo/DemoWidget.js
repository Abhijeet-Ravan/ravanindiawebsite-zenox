"use client";
/* eslint-disable @next/next/no-img-element */

function DemoWidget() {
  return (
    <>
      <div className="widget-card" id="widgetCard">
        <span className="version-label">AGNI V3 · INDIA</span>
        <div className="demo-trial-badge" id="demoTrialBadge">
          10 free tests today
        </div>

        <div className="orb-container" id="orbContainer">
          <div className="orb-glow" />
          <div className="fire-image" id="fireImage">
            <img
              src="https://storage.googleapis.com/msgsndr/LK2LrQP5tkIZ3ahmumnr/media/698928520708e4d8649f0642.png"
              alt="Agni"
              crossOrigin="anonymous"
            />
          </div>
          <div className="video-container" id="videoContainer">
            <video id="agentVideo" playsInline muted />
          </div>
          <div className="orb-shell" />
          <div className="loading-ring" id="loadingRing" />
          <div className="audio-ring" id="audioRing">
            <canvas id="audioCanvas" />
          </div>
        </div>

        <div className="tap-text" id="tapText">
          tap to talk
        </div>
        <div className="tagline" id="tagline">
          experience agni — no signup needed
        </div>
        <span className="status-text" id="statusText" />

        <div className="call-controls" id="callControls">
          <button className="mute-btn" id="muteBtn" title="Mute microphone">
            <svg
              className="mic-on"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
            <svg
              className="mic-off"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path
                d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"
                opacity="0.4"
              />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" opacity="0.4" />
              <line x1="12" y1="19" x2="12" y2="23" opacity="0.4" />
              <line x1="8" y1="23" x2="16" y2="23" opacity="0.4" />
              <line x1="1" y1="1" x2="23" y2="23" strokeWidth="2.5" />
            </svg>
          </button>
          <button className="end-call-btn" id="endCallBtn">
            End Call
          </button>
        </div>

        <div className="live-badge" id="liveBadge">
          <span className="live-dot" />
          LIVE
        </div>

        {/* Daily limit overlay */}
        <div className="demo-limit-overlay" id="demoLimitOverlay">
          <div className="dlo-icon">
            <svg
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10" />
              <polyline points="12 6 12 12 16 14" />
            </svg>
          </div>
          <p className="dlo-title">Daily limit reached</p>
          <p className="dlo-sub">
            You&apos;ve used all 5 free tests today.
            <br />
            Resets at midnight IST.
          </p>
          <a href="https://app.ravan.ai/" className="dlo-cta">
            Get unlimited access →
          </a>
        </div>

        <div className="scanlines" />
      </div>

      <div className="demo-chips">
        <span className="demo-chip">Hindi · Hinglish · Tamil + 8 more</span>
        <span className="demo-chip">
          <span className="demo-chip-dot" />
          {"<"}300ms latency
        </span>
        <span className="demo-chip">Emotion-aware AI</span>
        <span className="demo-chip">No signup needed</span>
      </div>
    </>
  );
}

/* ─── Compare Row helper ──────────────────────────────────────── */

export default DemoWidget;
