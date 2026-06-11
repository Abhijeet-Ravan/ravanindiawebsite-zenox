"use client";

import { useState } from "react";

function BenchmarkSection() {
  const [activeTab, setActiveTab] = useState("speed");
  const tabs = [
    { id: "speed", label: "Speed vs Quality" },
    { id: "emotion", label: "Language & Emotion" },
    { id: "cost", label: "Cost vs Capability" },
  ];
  return (
    <section className="bench-section blackout" id="benchmarks">
      <div className="bench-header">
        <h2 className="reveal">
          the
          <br />
          <em>numbers.</em>
        </h2>
        <p className="reveal">
          real benchmarks. India-specific. speed, language coverage, emotion
          depth, and cost — all measured.
        </p>
      </div>
      <div className="bench-tabs reveal">
        {tabs.map((t) => (
          <button
            key={t.id}
            className={`bench-tab${activeTab === t.id ? " active" : ""}`}
            onClick={() => setActiveTab(t.id)}
            data-bp={`bp-${t.id}`}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div className="bench-card reveal">
        {tabs.map((t) => (
          <div
            key={t.id}
            className={`bench-panel${activeTab === t.id ? " bp-active" : ""}`}
            id={`bp-${t.id}`}
          >
            <div className="bench-canvas-wrap">
              <span className="bench-ql bench-ql-tl">
                {t.id === "speed"
                  ? "Slow & Smart"
                  : t.id === "emotion"
                    ? "No Emotion, Many Langs"
                    : "Expensive & Limited"}
              </span>
              <span className="bench-ql bench-ql-tr">
                {t.id === "speed"
                  ? "Fast & Smart"
                  : t.id === "emotion"
                    ? "Emotional & Multilingual"
                    : "Cheap & Limited"}
              </span>
              <span className="bench-ql bench-ql-bl">
                {t.id === "speed"
                  ? "Slow & Basic"
                  : t.id === "emotion"
                    ? "No Emotion, Few Langs"
                    : "Expensive & Full-Stack"}
              </span>
              <span className="bench-ql bench-ql-br">
                {t.id === "speed"
                  ? "Fast & Basic"
                  : t.id === "emotion"
                    ? "Emotional, Few Langs"
                    : "Cheap & Full-Stack"}
              </span>
              <canvas id={`bc-${t.id}`} />
            </div>
            <div className="bench-legend" id={`bl-${t.id}`} />
          </div>
        ))}
        <div className="bench-tooltip" id="benchTT">
          <div className="btt-name" id="bttName" />
          <div id="bttRows" />
        </div>
      </div>
      <div className="bench-source">
        data based on public benchmarks, vendor docs &amp; real India deployment
        testing · 2025
      </div>
    </section>
  );
}

/* ─── LiveKit + Benchmark scripts as effect ───────────────────── */

export default BenchmarkSection;
