"use client";

import { LANG_AGENTS } from "../../LandingData";
import { useLiveKitCall } from "../hooks/useLiveKitCall";
import { formatRateLimitReset } from "../utils/rateLimiter";
import { LANG_DEMO_LIMITER, RL_MAX } from "./callRateLimiters";

export default function LangCallModal({
  langId,
  langName,
  langNative,
  onClose,
  onConnected,
}) {
  const cfg = LANG_AGENTS[langId];
  const { status, muted, endCall, toggleMute } = useLiveKitCall({
    cfg,
    onClose,
    onConnected,
    audioClassName: "lang-modal-audio",
    endedCloseDelayMs: 1400,
  });

  const rl = LANG_DEMO_LIMITER.check();

  return (
    <div
      className="lang-modal-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) endCall();
      }}
    >
      <div className="lang-modal">
        <button
          className="lang-modal-close"
          onClick={endCall}
          aria-label="Close"
        >
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <span className="lang-modal-eyebrow">live demo · agni</span>
        <div className="lang-modal-native">{langNative}</div>
        <div className="lang-modal-name">{langName}</div>

        <div className="lang-modal-visual">
          {status === "connecting" && (
            <div className="lang-modal-dots">
              <span />
              <span />
              <span />
            </div>
          )}

          {status === "connected" && (
            <div className="lang-modal-wave">
              {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                <span key={i} style={{ animationDelay: `${i * 0.09}s` }} />
              ))}
            </div>
          )}

          {status === "error" && (
            <div className="lang-modal-err">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <circle cx="12" cy="12" r="10" />
                <line x1="15" y1="9" x2="9" y2="15" />
                <line x1="9" y1="9" x2="15" y2="15" />
              </svg>
            </div>
          )}

          {status === "ended" && (
            <div className="lang-modal-ended">
              <svg
                width="28"
                height="28"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
              >
                <polyline points="20 6 9 17 4 12" />
              </svg>
            </div>
          )}
        </div>

        <div
          className={`lang-modal-status-text${status === "error" ? " err" : ""}`}
        >
          {status === "connecting" && "Connecting to Agni…"}
          {status === "connected" && "● LIVE — speak now"}
          {status === "error" && "Connection failed — please try again"}
          {status === "ended" && "Call ended"}
        </div>

        {status === "connected" && (
          <div className="lang-modal-controls">
            <button
              className={`lang-modal-mute${muted ? " muted" : ""}`}
              onClick={toggleMute}
            >
              {muted ? (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <line x1="1" y1="1" x2="23" y2="23" />
                  <path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6M17 16.95A7 7 0 015 12v-2M12 19v4M8 23h8" />
                </svg>
              ) : (
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                >
                  <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
                </svg>
              )}
              <span>{muted ? "Unmute" : "Mute"}</span>
            </button>

            <button className="lang-modal-end" onClick={endCall}>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                <path d="M10.68 13.31a16 16 0 003.41 2.6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7 2 2 0 011.72 2v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.42 19.42 0 013.07 8.63 19.79 19.79 0 01.1 4.55 2 2 0 012.08 2.36h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 10.4" />
                <line x1="23" y1="1" x2="1" y2="23" />
              </svg>
              <span>End Call</span>
            </button>
          </div>
        )}

        <div className="lang-modal-footer">
          <div className="lang-rl-dots">
            {Array.from({ length: RL_MAX }).map((_, i) => (
              <span
                key={i}
                className={`lang-rl-dot${i < rl.count ? " used" : ""}`}
              />
            ))}
          </div>
          <span className="lang-modal-rl-text">
            {rl.count < RL_MAX
              ? `${rl.count} of ${RL_MAX} demos used today`
              : `Limit reached · Come back in ${formatRateLimitReset(rl.oldest)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
