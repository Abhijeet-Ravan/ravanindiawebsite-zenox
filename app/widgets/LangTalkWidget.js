"use client";

import { useState } from "react";
import { LANG_AGENTS } from "../_components/LandingData";
import { useLiveKitCall } from "../_components/landing/hooks/useLiveKitCall";

const AUDIO_CLASS_NAME = "lang-audio-el";

function MicrophoneIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      strokeWidth="1.5"
      stroke="currentColor"
      className="size-6"
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M12 18.75a6 6 0 0 0 6-6v-1.5m-6 7.5a6 6 0 0 1-6-6v-1.5m6 7.5v3.75m-3.75 0h7.5M12 15.75a3 3 0 0 1-3-3V4.5a3 3 0 1 1 6 0v8.25a3 3 0 0 1-3 3Z"
      />
    </svg>
  );
}

function LangTalkCallSession({ cfg, langName, onClose }) {
  const { status, muted, endCall, toggleMute } = useLiveKitCall({
    cfg,
    onClose,
    audioClassName: AUDIO_CLASS_NAME,
    endedCloseDelayMs: 0,
    lockBodyScroll: false,
  });

  if (status === "connecting") {
    return (
      <div className="lang-talk-status">
        <span className="lang-talk-dots">
          <span />
          <span />
          <span />
        </span>
        connecting…
      </div>
    );
  }

  if (status === "connected") {
    return (
      <div className="lang-talk-live">
        <span className="lang-live-pill">
          <span className="lang-live-dot" />
          LIVE · {langName}
        </span>
        <button type="button" className="lang-mute-btn" onClick={toggleMute}>
          {muted ? "Unmute" : "Mute"}
        </button>
        <button type="button" className="lang-end-btn" onClick={endCall}>
          End Call
        </button>
      </div>
    );
  }

  if (status === "ended") {
    return <div className="lang-talk-status">Ending call…</div>;
  }

  return (
    <div className="lang-talk-status lang-talk-err">
      <span>Connection failed.</span>
      <button type="button" className="lang-end-btn" onClick={onClose}>
        Try again
      </button>
    </div>
  );
}

export default function LangTalkWidget({ langId, langName }) {
  const [isCallOpen, setIsCallOpen] = useState(false);
  const cfg = LANG_AGENTS[langId];

  if (!cfg?.agent_code) return null;

  return (
    <div className="lang-talk-widget">
      {!isCallOpen ? (
        <button
          type="button"
          className="lang-talk-btn"
          onClick={() => setIsCallOpen(true)}
        >
          <MicrophoneIcon />
          Talk to Agni in {langName}
        </button>
      ) : (
        <LangTalkCallSession
          cfg={cfg}
          langName={langName}
          onClose={() => setIsCallOpen(false)}
        />
      )}
    </div>
  );
}
