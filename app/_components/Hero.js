"use client";
import Image from "next/image";
import React from "react";
import { CLIENT_LOGOS } from "./LandingData";

export default function Hero() {
  return (
    <section className="hero blackout">
      <p className="hero-tag">Live Voice AI · India Native · &lt;300ms</p>
      {/* <div className="hero-scripts" aria-hidden="true">
          <span className="hs">नमस्ते</span>
          <span className="hs-sep">·</span>
          <span className="hs">வணக்கம்</span>
          <span className="hs-sep">·</span>
          <span className="hs">నమస్తే</span>
          <span className="hs-sep">·</span>
          <span className="hs">ਸਤ ਸ੍ਰੀ ਅਕਾਲ</span>
          <span className="hs-sep">·</span>
          <span className="hs">নমস্কার</span>
          <span className="hs-sep">·</span>
          <span className="hs">નમસ્તે</span>
        </div> */}
      <h1>
        The AI that speaks
        <br />
        <em>Bharat.</em>
      </h1>
      <p className="hero-sub">
        Emotionally aware. Interruption aware. Ultra responsive.
        <br />
        Starting ₹2,999/mo.
      </p>
      <div className="hero-cta-row">
        {/* <a href="#demo" className="btn-primary">
          try the demo
        </a> */}
        <span className="hero-cta-tooltip-wrap">
          <a href="https://app.ravan.ai/" className="btn-primary">
            Experience Agni
          </a>
          <span className="hero-cta-tooltip" role="tooltip">
            no credit card required · free to start
          </span>
        </span>
      </div>

      <div className="hero-proof-row" aria-label="Agni product highlights">
        <span>10+ Indian languages</span>
        <span>50+ accents</span>
        <span>Emotion-aware calls</span>
      </div>

      {/* CLIENT LOGOS */}
      <HeroClients />

      <div className="listening-badge">
        <div className="listening-bars">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        agni is listening
      </div>
      <div className="hero-scroll">
        scroll
        <span className="scroll-line" />
      </div>
    </section>
  );
}

function HeroClients() {
  // Combine for infinite scroll effect
  const allLogos = [...CLIENT_LOGOS, ...CLIENT_LOGOS];

  return (
    <div className="hero-clients">
      <span className="hero-clients-label">
        trusted by World&apos;s fastest-growing companies
      </span>
      <div className="hero-clients-track" aria-label="Client logos">
        <div className="hero-clients-rail">
          {allLogos.map((logo, i) => (
            <span key={`${logo}-${i}`} className="hero-client-logo">
              <Image
                src={logo}
                alt="Client Logo"
                width={120} // Adjust this number to match your CSS design
                height={40} // Adjust this number to match your CSS design
                loading="lazy"
              />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
