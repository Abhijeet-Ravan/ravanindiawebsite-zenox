"use client";

import { useEffect, useState } from "react";
import { LANG_AGENTS } from "../../LandingData";
import { formatRateLimitReset } from "../utils/rateLimiter";
import { LANG_DEMO_LIMITER, RL_MAX } from "./callRateLimiters";

export default function LangDemoBtn({ langId, langName, langNative, onOpen }) {
  const [rl, setRL] = useState({ allowed: true, count: 0, oldest: null });

  useEffect(() => {
    const id = window.setTimeout(() => {
      setRL(LANG_DEMO_LIMITER.check());
    }, 0);

    return () => window.clearTimeout(id);
  }, []);

  function handleClick() {
    const cur = LANG_DEMO_LIMITER.check();

    if (!cur.allowed) {
      setRL(cur);
      return;
    }

    onOpen({
      langId,
      langName,
      langNative,
      onConnected: () => {
        LANG_DEMO_LIMITER.record();
        setRL(LANG_DEMO_LIMITER.check());
      },
    });
  }

  if (!LANG_AGENTS[langId]?.agent_code) return null;

  if (!rl.allowed) {
    return (
      <div className="lang-rate-limited">
        <svg
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          className="lang-rl-clock"
        >
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
        <span className="lang-rl-msg">Demo limit reached</span>
        <span className="lang-rl-sub">
          Come back in {formatRateLimitReset(rl.oldest)}
        </span>
        <div className="lang-rl-dots">
          {Array.from({ length: RL_MAX }).map((_, i) => (
            <span
              key={i}
              className={`lang-rl-dot${i < rl.count ? " used" : ""}`}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="lang-demo-wrap">
      <button className="lang-talk-btn" onClick={handleClick}>
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
        <span>Talk to Agni in {langName}</span>
      </button>

      {rl.count > 0 && (
        <div className="lang-rl-tracker">
          <div className="lang-rl-dots">
            {Array.from({ length: RL_MAX }).map((_, i) => (
              <span
                key={i}
                className={`lang-rl-dot${i < rl.count ? " used" : ""}`}
              />
            ))}
          </div>
          <span className="lang-rl-label">
            {RL_MAX - rl.count} of {RL_MAX} demos left today
          </span>
        </div>
      )}
    </div>
  );
}
