"use client";

import { useEffect, useRef, useState } from "react";
import { getPricingSummary } from "../../../pricing/pricingData";
import PlanLadder from "./PlanLadder";
import PricingExplanation from "./PricingExplanation";
import ResultCard from "./ResultCard";
import UsagePanel from "./UsagePanel";
import VolumePricingHeader from "./VolumePricingHeader";
import {
  DEFAULT_PRICING_MINUTES,
  TIER_ANIMATION_MS,
  clampMinutes,
  easeOutCubic,
  getTierTargetMinutes,
  prefersReducedMotion,
  snapToSliderStep,
} from "./pricing-slider-utils";

export default function VolumePricing() {
  const [minutes, setMinutes] = useState(DEFAULT_PRICING_MINUTES);
  const [isAnimatingTier, setIsAnimatingTier] = useState(false);
  const animationFrameRef = useRef(null);
  const animationTimeoutRef = useRef(null);
  const pricing = getPricingSummary(minutes);

  function stopTierAnimation() {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
      animationFrameRef.current = null;
    }

    if (animationTimeoutRef.current) {
      clearTimeout(animationTimeoutRef.current);
      animationTimeoutRef.current = null;
    }

    setIsAnimatingTier(false);
  }

  function handleMinutesChange(nextMinutes) {
    stopTierAnimation();
    setMinutes(clampMinutes(nextMinutes));
  }

  function animateToTier(tier) {
    const targetMinutes = getTierTargetMinutes(tier);
    const startMinutes = minutes;

    stopTierAnimation();

    if (prefersReducedMotion()) {
      setMinutes(targetMinutes);
      return;
    }

    if (targetMinutes === startMinutes) {
      setIsAnimatingTier(true);

      animationTimeoutRef.current = setTimeout(() => {
        setIsAnimatingTier(false);
        animationTimeoutRef.current = null;
      }, 260);

      return;
    }

    setIsAnimatingTier(true);

    const startedAt = performance.now();

    function tick(now) {
      const progress = Math.min((now - startedAt) / TIER_ANIMATION_MS, 1);
      const easedProgress = easeOutCubic(progress);
      const nextMinutes = snapToSliderStep(
        startMinutes + (targetMinutes - startMinutes) * easedProgress,
      );

      setMinutes(progress === 1 ? targetMinutes : nextMinutes);

      if (progress < 1) {
        animationFrameRef.current = requestAnimationFrame(tick);
        return;
      }

      animationFrameRef.current = null;
      setIsAnimatingTier(false);
    }

    animationFrameRef.current = requestAnimationFrame(tick);
  }

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }

      if (animationTimeoutRef.current) {
        clearTimeout(animationTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className={`vol-wrap${isAnimatingTier ? " is-animating-tier" : ""}`}>
      <div className="vol-top">
        <div className="vol-control-panel">
          <VolumePricingHeader />
          <UsagePanel
            minutes={minutes}
            onChange={handleMinutesChange}
            onUserInputStart={stopTierAnimation}
            pricing={pricing}
          />
          <PricingExplanation pricing={pricing} />
        </div>

        <ResultCard pricing={pricing} />
      </div>

      <PlanLadder activePlan={pricing.tier.name} onSelectTier={animateToTier} />
    </div>
  );
}
