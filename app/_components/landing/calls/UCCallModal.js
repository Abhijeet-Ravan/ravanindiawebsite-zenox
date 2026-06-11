"use client";

import { UC_AGENTS } from "../../LandingData";
import { useLiveKitCall } from "../hooks/useLiveKitCall";
import { formatRateLimitReset } from "../utils/rateLimiter";
import { RL_MAX, UC_DEMO_LIMITER } from "./callRateLimiters";

export default function UCCallModal({ ucId, ucLabel, onClose, onConnected }) {
  const cfg = UC_AGENTS[ucId];
  const { status, muted, endCall, toggleMute } = useLiveKitCall({
    cfg,
    onClose,
    onConnected,
    audioClassName: "uc-audio-el",
    endedCloseDelayMs: 1600,
  });

  const rl = UC_DEMO_LIMITER.check();

  return (
    <div
      className="uc-call-overlay"
      onClick={(e) => {
        if (e.target === e.currentTarget) endCall();
      }}
    >
      <div className="uc-call-modal">
        <button className="uc-call-x" onClick={endCall} aria-label="Close">
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="uc-call-eyebrow">Agni Demo Agent</div>
        <div className="uc-call-title">{ucLabel}</div>

        <div className="uc-call-avatar-wrap">
          <div
            className={`uc-call-pulse${status === "connected" ? " active" : ""}`}
          />
          <div
            className={`uc-call-pulse uc-call-pulse-2${status === "connected" ? " active" : ""}`}
          />
          <div className="uc-call-avatar">
            {status === "connecting" && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            )}

            {status === "connected" && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
            )}

            {(status === "ended" || status === "error") && (
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M10.68 13.31a16 16 0 003.41 2.6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7 2 2 0 011.72 2v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.42 19.42 0 013.07 8.63 19.79 19.79 0 01.1 4.55 2 2 0 012.08 2.36h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 10.4" />
                <line x1="23" y1="1" x2="1" y2="23" />
              </svg>
            )}
          </div>
        </div>

        <div className="uc-call-status-area">
          {status === "connecting" && (
            <>
              <div className="uc-call-dots">
                <span />
                <span />
                <span />
              </div>
              <span className="uc-call-status-txt">connecting…</span>
            </>
          )}

          {status === "connected" && (
            <>
              <div className="uc-call-bars">
                <span />
                <span />
                <span />
                <span />
                <span />
              </div>
              <span className="uc-call-status-txt live">live · speak now</span>
            </>
          )}

          {status === "ended" && (
            <span className="uc-call-status-txt ended">call ended</span>
          )}

          {status === "error" && (
            <span className="uc-call-status-txt err">
              connection failed — try again
            </span>
          )}
        </div>

        {status === "connected" && (
          <div className="uc-call-controls">
            <button
              className={`uc-call-mute${muted ? " muted" : ""}`}
              onClick={toggleMute}
            >
              {muted ? (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <line x1="1" y1="1" x2="23" y2="23" />
                  <path d="M9 9v3a3 3 0 005.12 2.12M15 9.34V4a3 3 0 00-5.94-.6" />
                  <path d="M17 16.95A7 7 0 015 12v-2M12 19v4M8 23h8" />
                </svg>
              ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                >
                  <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
                  <path d="M19 10v2a7 7 0 01-14 0v-2M12 19v4M8 23h8" />
                </svg>
              )}
              <span>{muted ? "Unmute" : "Mute"}</span>
            </button>

            <button className="uc-call-end" onClick={endCall}>
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              >
                <path d="M10.68 13.31a16 16 0 003.41 2.6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7 2 2 0 011.72 2v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.42 19.42 0 013.07 8.63 19.79 19.79 0 01.1 4.55 2 2 0 012.08 2.36h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 10.4" />
                <line x1="23" y1="1" x2="1" y2="23" />
              </svg>
              <span>End Call</span>
            </button>
          </div>
        )}

        <div className="uc-call-footer">
          <div className="lang-rl-dots">
            {Array.from({ length: RL_MAX }).map((_, i) => (
              <span
                key={i}
                className={`lang-rl-dot${i < rl.count ? " used" : ""}`}
              />
            ))}
          </div>
          <span className="uc-call-rl-txt">
            {rl.count < RL_MAX
              ? `${rl.count} of ${RL_MAX} demos used today`
              : `Limit reached · Come back in ${formatRateLimitReset(rl.oldest)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
