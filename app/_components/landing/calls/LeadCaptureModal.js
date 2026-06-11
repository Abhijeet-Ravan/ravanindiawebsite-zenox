"use client";

import { useState } from "react";
import { createPortal } from "react-dom";

export default function LeadCaptureModal({
  ucLabel,
  isSubmitting,
  error,
  onClose,
  onSubmit,
}) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    onSubmit({
      name,
      phone,
    });
  }

  if (typeof document === "undefined") return null;

  return createPortal(
    <div
      className="lead-capture-overlay"
      onClick={(event) => {
        if (event.target === event.currentTarget && !isSubmitting) {
          onClose();
        }
      }}
    >
      <div
        className="lead-capture-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="lead-capture-title"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          className="lead-capture-close"
          onClick={onClose}
          disabled={isSubmitting}
          aria-label="Close"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        <div className="lead-capture-eyebrow">Before browser call</div>

        <h2 id="lead-capture-title" className="lead-capture-title">
          Try {ucLabel}
        </h2>

        <p className="lead-capture-copy">
          Enter your details to start this specialized Agni agent.
        </p>

        <form className="lead-capture-form" onSubmit={handleSubmit}>
          <label className="lead-capture-label">
            Name
            <input
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Your name"
              disabled={isSubmitting}
              autoFocus
              className="lead-capture-input"
            />
          </label>

          <label className="lead-capture-label">
            Phone number
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+91 99999 99999"
              disabled={isSubmitting}
              inputMode="tel"
              className="lead-capture-input"
            />
          </label>

          {error ? <div className="lead-capture-error">{error}</div> : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="lead-capture-submit"
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            {isSubmitting ? "Saving..." : "Start browser call"}
          </button>
        </form>
      </div>
    </div>,
    document.body,
  );
}
