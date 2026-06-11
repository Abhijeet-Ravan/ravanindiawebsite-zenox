"use client";

import { useEffect, useState } from "react";
import { formatRateLimitReset } from "../utils/rateLimiter";
import { UC_DEMO_LIMITER } from "./callRateLimiters";
import LeadCaptureModal from "./LeadCaptureModal";

export default function UCTestBtn({
  ucId,
  ucLabel,
  onOpen,
  label = "Test this use case - talk to Agni",
  className = "",
}) {
  const [rl, setRL] = useState({ allowed: true, count: 0, oldest: null });
  const [leadModalOpen, setLeadModalOpen] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [isSubmittingLead, setIsSubmittingLead] = useState(false);

  useEffect(() => {
    const id = window.setTimeout(() => {
      setRL(UC_DEMO_LIMITER.check());
    }, 0);

    return () => window.clearTimeout(id);
  }, []);

  function handleClick() {
    const cur = UC_DEMO_LIMITER.check();

    if (!cur.allowed) {
      setRL(cur);
      return;
    }

    setLeadError("");
    setLeadModalOpen(true);
  }

  async function handleLeadSubmit({ name, phone }) {
    const trimmedName = String(name || "").trim();
    const trimmedPhone = String(phone || "").trim();

    setLeadError("");

    if (!trimmedName) {
      setLeadError("Please enter your name.");
      return;
    }

    if (!trimmedPhone) {
      setLeadError("Please enter your phone number.");
      return;
    }

    setIsSubmittingLead(true);

    try {
      const response = await fetch("/api/leadconnector/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: trimmedName,
          phone: trimmedPhone,
          ucId,
          ucLabel,
        }),
      });

      const data = await response.json().catch(() => null);

      if (!response.ok) {
        setLeadError(
          data?.error || "Could not save contact. Please try again.",
        );
        return;
      }

      setLeadModalOpen(false);
      onOpen({
        ucId,
        ucLabel,
        onConnected: () => {
          UC_DEMO_LIMITER.record();
          setRL(UC_DEMO_LIMITER.check());
        },
      });
    } catch (error) {
      setLeadError("Network error. Please try again.");
    } finally {
      setIsSubmittingLead(false);
    }
  }

  if (!rl.allowed) {
    return (
      <div className="uc-test-blocked">
        <span>
          Demo limit reached · Come back in {formatRateLimitReset(rl.oldest)}
        </span>
      </div>
    );
  }

  return (
    <>
      <button
        className={`uc-test-btn${className ? ` ${className}` : ""}`}
        onClick={handleClick}
      >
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
        {label}
      </button>

      {leadModalOpen ? (
        <LeadCaptureModal
          ucLabel={ucLabel}
          isSubmitting={isSubmittingLead}
          error={leadError}
          onClose={() => {
            if (!isSubmittingLead) {
              setLeadModalOpen(false);
              setLeadError("");
            }
          }}
          onSubmit={handleLeadSubmit}
        />
      ) : null}
    </>
  );
}
