"use client";

import { useRef } from "react";
import { useRevealObserver, useVoiceWaveform } from "./landing/hooks/visualEffects";

export default function LandingEffects() {
  const voiceRef = useRef(null);

  useRevealObserver();
  useVoiceWaveform(voiceRef);

  return (
    <>
      <canvas id="voice-canvas" ref={voiceRef} />
      <div className="scanlines" />
      <div className="grain" />
      <div className="flicker" />
    </>
  );
}
