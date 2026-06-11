"use client";

import Link from "next/link";
import { useState } from "react";
import "./roi.css";
import Nav from "../_components/Nav";
import Footer from "../_components/Footer";

const INDUSTRY_BENCHMARKS = {
  collections: {
    label: "NBFC / Collections",
    manualOutcomeRate: 0.55,
    agniOutcomeRate: 0.77,
    manualCostPerCall: 45,
    agniCostPerCall: 6,
    callsPerAgent: 80,
    avgTicketSize: 12000,
    outcomeLabel: "EMIs recovered",
    valueLabel: "recovered value",
    benchmarkNote:
      "Modeled on India collections teams running RBI-compliant reminder and recovery flows.",
  },
  telesales: {
    label: "Telesales / Lead Gen",
    manualOutcomeRate: 0.08,
    agniOutcomeRate: 0.24,
    manualCostPerCall: 38,
    agniCostPerCall: 6,
    callsPerAgent: 70,
    avgTicketSize: 8000,
    outcomeLabel: "qualified demos",
    valueLabel: "pipeline value",
    benchmarkNote:
      "Assumes multilingual lead qualification similar to Indian education, finance, and SaaS outbound teams.",
  },
  support: {
    label: "Customer Support",
    manualOutcomeRate: 0.32,
    agniOutcomeRate: 0.7,
    manualCostPerCall: 32,
    agniCostPerCall: 5,
    callsPerAgent: 100,
    avgTicketSize: 0,
    outcomeLabel: "queries resolved",
    valueLabel: "",
    benchmarkNote:
      "Based on high-volume inbound support where Agni handles repetitive requests before human escalation.",
  },
  insurance: {
    label: "Insurance Renewals",
    manualOutcomeRate: 0.41,
    agniOutcomeRate: 0.73,
    manualCostPerCall: 40,
    agniCostPerCall: 6,
    callsPerAgent: 75,
    avgTicketSize: 4000,
    outcomeLabel: "policy renewals",
    valueLabel: "renewal value",
    benchmarkNote:
      "Built around Indian renewal reminder flows with scheduled follow-ups and payment collection.",
  },
  realestate: {
    label: "Real Estate",
    manualOutcomeRate: 0.04,
    agniOutcomeRate: 0.2,
    manualCostPerCall: 50,
    agniCostPerCall: 6,
    callsPerAgent: 60,
    avgTicketSize: 15000,
    outcomeLabel: "site visits booked",
    valueLabel: "visit pipeline value",
    benchmarkNote:
      "Assumes portal leads, fast response time, and bilingual qualification before sales handoff.",
  },
};

const CASE_STUDIES = [
  {
    industry: "NBFC / Mumbai",
    saving: "\u20B948L / month",
    detail: "40% higher recovery rate. 120 agents -> 25 specialists.",
    link: "/case-studies/nbfc-emi-collections",
  },
  {
    industry: "EdTech / Bengaluru",
    saving: "3x conversion",
    detail: "\u20B91,600 -> \u20B9400 cost per qualified lead.",
    link: "/case-studies/edtech-telesales",
  },
  {
    industry: "Telecom / Hyderabad",
    saving: "\u20B95L / month",
    detail: "50 agents -> 15. CSAT from 68 to 91.",
    link: "/case-studies/telecom-customer-support",
  },
  {
    industry: "Logistics / Delhi",
    saving: "71% NDR resolution",
    detail: "\u20B918 -> \u20B93 per call. 52% lower RTO.",
    link: "/case-studies/logistics-delivery-support",
  },
];

function formatCurrency(value) {
  const abs = Math.abs(value);
  const sign = value < 0 ? "-" : "";

  if (abs >= 10000000)
    return `${sign}\u20B9${(abs / 10000000).toFixed(abs >= 100000000 ? 0 : 1)} Cr`;
  if (abs >= 100000)
    return `${sign}\u20B9${(abs / 100000).toFixed(abs >= 1000000 ? 0 : 1)} L`;
  if (abs >= 1000) return `${sign}\u20B9${Math.round(abs / 1000)}K`;
  return `${sign}\u20B9${Math.round(abs)}`;
}

function formatNumber(value) {
  return new Intl.NumberFormat("en-IN").format(Math.round(value));
}

function formatPercent(value) {
  return `${Math.round(value * 100)}%`;
}

function pluralize(count, singular, plural = `${singular}s`) {
  return count === 1 ? singular : plural;
}

function titleCase(value) {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function ROICalculator() {
  const [industry, setIndustry] = useState("collections");
  const [agents, setAgents] = useState(10);
  const [callsPerDay, setCallsPerDay] = useState(500);
  const [months, setMonths] = useState(12);

  const bm = INDUSTRY_BENCHMARKS[industry];
  const manualAgentSalary = 25000;
  const workingDaysPerMonth = 26;
  const capacityPerAgentPerMonth = bm.callsPerAgent * workingDaysPerMonth;
  const totalCallsPerMonth = callsPerDay * workingDaysPerMonth;
  const currentCapacityPerMonth = agents * capacityPerAgentPerMonth;
  const handledCallsManual = Math.min(
    totalCallsPerMonth,
    currentCapacityPerMonth,
  );
  const uncoveredCalls = Math.max(0, totalCallsPerMonth - handledCallsManual);
  const spareCapacity = Math.max(
    0,
    currentCapacityPerMonth - totalCallsPerMonth,
  );
  const coverageRate =
    totalCallsPerMonth > 0 ? handledCallsManual / totalCallsPerMonth : 0;
  const coveragePercent = Math.round(coverageRate * 100);
  const coverageBarWidth = Math.min(100, Math.max(coveragePercent, 6));
  const requiredAgents = Math.ceil(
    totalCallsPerMonth / capacityPerAgentPerMonth,
  );
  const extraAgentsNeeded = Math.max(0, requiredAgents - agents);

  const salaryCostPerCall = manualAgentSalary / capacityPerAgentPerMonth;
  const manualOverheadPerCall = Math.max(
    0,
    bm.manualCostPerCall - salaryCostPerCall,
  );
  const manualCurrentSpend = Math.round(
    agents * manualAgentSalary + handledCallsManual * manualOverheadPerCall,
  );
  const manualFullCoverageSpend = Math.round(
    requiredAgents * manualAgentSalary +
      totalCallsPerMonth * manualOverheadPerCall,
  );

  const agniPlan =
    totalCallsPerMonth >= 10000
      ? { label: "growth", fee: 9999 }
      : totalCallsPerMonth >= 2000
        ? { label: "starter", fee: 3999 }
        : { label: "launch", fee: 1999 };
  const agniVariableCost = totalCallsPerMonth * bm.agniCostPerCall;
  const agniTotalCost = Math.round(agniVariableCost + agniPlan.fee);

  const monthlySaving = Math.round(manualFullCoverageSpend - agniTotalCost);
  const totalSaving = monthlySaving * months;
  const roiPercent =
    agniTotalCost > 0 ? Math.round((monthlySaving / agniTotalCost) * 100) : 0;
  const paybackDays =
    monthlySaving > 0
      ? Math.max(1, Math.round(agniPlan.fee / (monthlySaving / 30)))
      : null;

  const manualCurrentOutcomes = Math.round(
    handledCallsManual * bm.manualOutcomeRate,
  );
  const manualFullCoverageOutcomes = Math.round(
    totalCallsPerMonth * bm.manualOutcomeRate,
  );
  const agniOutcomes = Math.round(totalCallsPerMonth * bm.agniOutcomeRate);
  const incrementalOutcomes = Math.max(0, agniOutcomes - manualCurrentOutcomes);
  const extraRevenue =
    bm.avgTicketSize > 0 ? incrementalOutcomes * bm.avgTicketSize : 0;
  const outcomeLiftPercent =
    bm.manualOutcomeRate > 0
      ? Math.round(
          ((bm.agniOutcomeRate - bm.manualOutcomeRate) / bm.manualOutcomeRate) *
            100,
        )
      : 0;

  const savingsDirection = monthlySaving >= 0 ? "savings" : "additional cost";
  const impactMetricValue =
    bm.avgTicketSize > 0
      ? `+${formatCurrency(extraRevenue)}`
      : `+${formatNumber(incrementalOutcomes)}`;
  const impactMetricLabel =
    bm.avgTicketSize > 0
      ? `${bm.valueLabel} / month`
      : `more ${bm.outcomeLabel} / month`;
  const capacityHeadline =
    extraAgentsNeeded > 0
      ? `Need ${extraAgentsNeeded} more ${pluralize(extraAgentsNeeded, "agent")} to keep up manually.`
      : "Your current team can already cover the projected call load.";
  const capacityCopy =
    extraAgentsNeeded > 0
      ? `At this volume, your ${agents}-agent team covers ${coveragePercent}% of demand. To match the same load with humans, you would need ${requiredAgents} agents.`
      : `The current team can cover the demand, but Agni still lowers run-rate cost and improves outcomes from ${formatPercent(
          bm.manualOutcomeRate,
        )} to ${formatPercent(bm.agniOutcomeRate)}.`;

  return (
    <div className="roi-page">
      <Nav />

      <main className="roi-main">
        <div className="roi-hero">
          <p className="roi-eyebrow">ROI Calculator</p>
          <h1>
            Model the real
            <br />
            <em>business case.</em>
          </h1>
          <p className="roi-sub">
            This version is built for the question Indian operators actually
            ask:
            <strong>
              {" "}
              how much will Agni save us if we want to cover the whole call
              load?
            </strong>
          </p>

          <div className="roi-hero-strip">
            <div className="roi-hero-chip">
              <span>monthly call load</span>
              <strong>{formatNumber(totalCallsPerMonth)} calls</strong>
            </div>
            <div className="roi-hero-chip">
              <span>human coverage today</span>
              <strong>{coveragePercent}%</strong>
            </div>
            <div className="roi-hero-chip">
              <span>estimated Agni plan</span>
              <strong>{titleCase(agniPlan.label)}</strong>
            </div>
          </div>
        </div>

        <div className="roi-layout">
          <div className="roi-inputs">
            <div className="roi-inputs-intro">
              <h2 className="roi-inputs-title">Model your current setup</h2>
              <p className="roi-inputs-body">
                Tune volume, staffing, and horizon. We apply industry-specific
                India benchmarks for productivity, cost per call, and outcome
                rate.
              </p>
            </div>

            <div className="roi-field">
              <label className="roi-label" htmlFor="roi-industry">
                Industry / workflow
              </label>
              <div className="roi-select-wrap">
                <select
                  id="roi-industry"
                  className="roi-select"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                >
                  {Object.entries(INDUSTRY_BENCHMARKS).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="roi-field">
              <label className="roi-label" htmlFor="roi-calls">
                <span>Calls per day</span>
                <span className="roi-label-val">
                  {formatNumber(callsPerDay)} / day
                </span>
              </label>
              <input
                id="roi-calls"
                type="range"
                className="roi-range"
                min="100"
                max="10000"
                step="100"
                value={callsPerDay}
                onChange={(e) => setCallsPerDay(Number(e.target.value))}
              />
              <div className="roi-range-labels">
                <span>100</span>
                <span>10,000+</span>
              </div>
              <p className="roi-helper">
                Assumes {workingDaysPerMonth} working days per month.
              </p>
            </div>

            <div className="roi-field">
              <label className="roi-label" htmlFor="roi-agents">
                <span>Current calling agents</span>
                <span className="roi-label-val">{agents} agents</span>
              </label>
              <input
                id="roi-agents"
                type="range"
                className="roi-range"
                min="1"
                max="200"
                step="1"
                value={agents}
                onChange={(e) => setAgents(Number(e.target.value))}
              />
              <div className="roi-range-labels">
                <span>1</span>
                <span>200+</span>
              </div>
              <p className="roi-helper">
                At this benchmark, {agents} {pluralize(agents, "agent")} can
                handle up to {formatNumber(currentCapacityPerMonth)} calls /
                month.
              </p>
            </div>

            <div className="roi-field">
              <label className="roi-label" htmlFor="roi-months">
                <span>Projection period</span>
                <span className="roi-label-val">
                  {months} {pluralize(months, "month")}
                </span>
              </label>
              <input
                id="roi-months"
                type="range"
                className="roi-range"
                min="1"
                max="24"
                step="1"
                value={months}
                onChange={(e) => setMonths(Number(e.target.value))}
              />
              <div className="roi-range-labels">
                <span>1 month</span>
                <span>24 months</span>
              </div>
              <p className="roi-helper">
                Useful for budget conversations and annual planning.
              </p>
            </div>

            <div className="roi-input-summary">
              <span className="roi-assumptions-label">scenario snapshot</span>
              <div className="roi-summary-grid">
                <div className="roi-summary-item">
                  <span>Monthly load</span>
                  <strong>{formatNumber(totalCallsPerMonth)}</strong>
                </div>
                <div className="roi-summary-item">
                  <span>Agents needed manually</span>
                  <strong>{requiredAgents}</strong>
                </div>
                <div className="roi-summary-item">
                  <span>Coverage today</span>
                  <strong>{coveragePercent}%</strong>
                </div>
                <div className="roi-summary-item">
                  <span>Agni plan</span>
                  <strong>{titleCase(agniPlan.label)}</strong>
                </div>
              </div>
            </div>

            <div className="roi-assumptions">
              <span className="roi-assumptions-label">
                benchmark assumptions
              </span>
              <div className="roi-assumption-row">
                <span>Manual cost per call</span>
                <span>{`\u20B9${bm.manualCostPerCall}`}</span>
              </div>
              <div className="roi-assumption-row">
                <span>Agni cost per call</span>
                <span>{`\u20B9${bm.agniCostPerCall}`}</span>
              </div>
              <div className="roi-assumption-row">
                <span>Calls per agent / day</span>
                <span>{bm.callsPerAgent}</span>
              </div>
              <div className="roi-assumption-row">
                <span>Outcome rate lift</span>
                <span>
                  {formatPercent(bm.manualOutcomeRate)} {"->"}{" "}
                  {formatPercent(bm.agniOutcomeRate)}
                </span>
              </div>
              <div className="roi-assumption-row">
                <span>Avg agent salary</span>
                <span>{"\u20B925,000 / mo"}</span>
              </div>
              <p className="roi-assumptions-note">{bm.benchmarkNote}</p>
            </div>
          </div>

          <div className="roi-results">
            <div className="roi-results-header">
              <span className="roi-results-label">
                Savings vs fully staffing humans for the same load
              </span>
            </div>

            <div
              className={`roi-big-number${monthlySaving < 0 ? " roi-big-number-negative" : ""}`}
            >
              <span className="roi-big-val">{formatCurrency(totalSaving)}</span>
              <span className="roi-big-lbl">
                Projected {savingsDirection} over {months}{" "}
                {pluralize(months, "month")} if you cover this volume with Agni
                instead of hiring enough people to run it manually.
              </span>
            </div>

            <div className="roi-metric-grid">
              <div
                className={`roi-metric${monthlySaving < 0 ? " roi-metric-negative" : ""}`}
              >
                <span className="roi-metric-val">
                  {formatCurrency(monthlySaving)}
                </span>
                <span className="roi-metric-lbl">monthly savings</span>
              </div>
              <div
                className={`roi-metric${roiPercent < 0 ? " roi-metric-negative" : ""}`}
              >
                <span className="roi-metric-val">{roiPercent}%</span>
                <span className="roi-metric-lbl">ROI vs human scaling</span>
              </div>
              <div className="roi-metric">
                <span className="roi-metric-val">
                  {paybackDays ? `${paybackDays}d` : "review"}
                </span>
                <span className="roi-metric-lbl">payback period</span>
              </div>
              <div className="roi-metric roi-metric-accent">
                <span className="roi-metric-val">{impactMetricValue}</span>
                <span className="roi-metric-lbl">{impactMetricLabel}</span>
              </div>
            </div>

            <div
              className={`roi-capacity-card${extraAgentsNeeded > 0 ? " roi-capacity-alert" : " roi-capacity-good"}`}
            >
              <div className="roi-capacity-copy">
                <span className="roi-capacity-label">capacity check</span>
                <h3>{capacityHeadline}</h3>
                <p>{capacityCopy}</p>
              </div>
              <div className="roi-capacity-meter">
                <div className="roi-capacity-meter-head">
                  <span>Human coverage today</span>
                  <strong>{coveragePercent}%</strong>
                </div>
                <div className="roi-capacity-track" aria-hidden="true">
                  <span
                    style={{ "--roi-coverage-width": `${coverageBarWidth}%` }}
                  />
                </div>
                <div className="roi-capacity-meter-foot">
                  <span>{formatNumber(handledCallsManual)} calls covered</span>
                  <span>
                    {uncoveredCalls > 0
                      ? `${formatNumber(uncoveredCalls)} calls uncovered`
                      : `${formatNumber(spareCapacity)} calls spare capacity`}
                  </span>
                </div>
              </div>
            </div>

            <div className="roi-breakdown-grid">
              <div className="roi-breakdown-card">
                <span className="roi-breakdown-label">current team</span>
                <h3>
                  {agents} {pluralize(agents, "agent")} today
                </h3>
                <div className="roi-breakdown-rows">
                  <div className="roi-breakdown-row">
                    <span>Payroll</span>
                    <strong>
                      {formatCurrency(agents * manualAgentSalary)}
                    </strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>Calls handled / month</span>
                    <strong>{formatNumber(handledCallsManual)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>{bm.outcomeLabel} / month</span>
                    <strong>{formatNumber(manualCurrentOutcomes)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>Estimated monthly spend</span>
                    <strong>{formatCurrency(manualCurrentSpend)}</strong>
                  </div>
                </div>
              </div>

              <div className="roi-breakdown-card">
                <span className="roi-breakdown-label">
                  manual at full coverage
                </span>
                <h3>
                  {requiredAgents} {pluralize(requiredAgents, "agent")} needed
                </h3>
                <div className="roi-breakdown-rows">
                  <div className="roi-breakdown-row">
                    <span>Extra hires required</span>
                    <strong>{extraAgentsNeeded}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>Calls covered / month</span>
                    <strong>{formatNumber(totalCallsPerMonth)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>{bm.outcomeLabel} / month</span>
                    <strong>{formatNumber(manualFullCoverageOutcomes)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>Estimated monthly spend</span>
                    <strong>{formatCurrency(manualFullCoverageSpend)}</strong>
                  </div>
                </div>
              </div>

              <div className="roi-breakdown-card roi-breakdown-card-accent">
                <span className="roi-breakdown-label">with agni</span>
                <h3>{titleCase(agniPlan.label)} plan + usage</h3>
                <div className="roi-breakdown-rows">
                  <div className="roi-breakdown-row">
                    <span>Platform fee</span>
                    <strong>{formatCurrency(agniPlan.fee)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>Usage / month</span>
                    <strong>{formatCurrency(agniVariableCost)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>{bm.outcomeLabel} / month</span>
                    <strong>{formatNumber(agniOutcomes)}</strong>
                  </div>
                  <div className="roi-breakdown-row">
                    <span>All-in monthly spend</span>
                    <strong>{formatCurrency(agniTotalCost)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div className="roi-summary-note">
              <strong>
                {formatNumber(incrementalOutcomes)} more {bm.outcomeLabel}
              </strong>{" "}
              every month from better reach plus a modeled {outcomeLiftPercent}%
              outcome-rate lift.
            </div>

            <div className="roi-disclaimer">
              Estimates use India-specific operating assumptions and
              case-study-style conversion deltas. GST, manager overhead, and
              tooling bundles outside calling are not included.
            </div>

            <div className="roi-cta-block">
              <a href="https://app.ravan.ai/" className="btn-primary">
                start free - see it live
              </a>
              <a href="https://ravan.ai/book" className="btn-ghost">
                talk to sales
              </a>
            </div>
          </div>
        </div>

        <div className="roi-testimonials">
          <div className="roi-t-label">
            benchmarked against real India deployments
          </div>
          <div className="roi-t-grid">
            {CASE_STUDIES.map((study) => (
              <Link
                key={study.industry}
                href={study.link}
                className="roi-t-card"
              >
                <span className="roi-t-industry">{study.industry}</span>
                <span className="roi-t-saving">{study.saving}</span>
                <span className="roi-t-detail">{study.detail}</span>
                <span className="roi-t-link">read full story</span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
