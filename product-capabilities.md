# Product Capabilities

## Purpose

This document defines the core product capabilities of Agni by Ravan.ai for use across the website redesign, messaging system, sales collateral, and implementation planning.

The goal is to position Agni as a serious enterprise voice AI platform, not just a conversational demo or generic AI calling tool.

---

## Product Definition

Agni by Ravan.ai is a real-time voice AI platform for building, deploying, monitoring, and integrating AI phone agents across business workflows.

Teams can create voice agents, connect them to business knowledge, equip them with tools, deploy them across inbound and outbound calls, monitor every conversation, and sync structured call outcomes back into their existing systems.

Agni is best understood as a **voice AI operations platform**.

---

## Core Platform Narrative

Agni follows a simple platform workflow:

```txt
Build agent
↓
Connect knowledge and tools
↓
Deploy across inbound or outbound calls
↓
Monitor calls, transcripts, outcomes, and costs
↓
Sync results into business systems
```

This should become the main product story across the redesigned website.

The website should not only say that Agni “sounds human.” It should show that Agni can be configured, deployed, measured, and integrated like enterprise infrastructure.

---

## Capability Map

### 1. Agent Builder

Agni allows teams to create and configure real-time voice AI agents.

Core capabilities:

- Create new AI phone agents.
- Write and manage system prompts.
- Select model, voice, accent, and emotional tone.
- Configure timezone context.
- Define welcome messages.
- Test agents through live web calls.
- Attach tools and functions.
- Connect knowledge bases.
- Configure call behavior and memory.
- Configure post-call analysis and extraction.
- Monitor active and inactive agents from the dashboard.

Website messaging angle:

> Build AI phone agents that understand your workflow, speak in your brand voice, and handle real conversations in real time.

Recommended website section:

**Build agents for every customer workflow**

Suggested bullets:

- Configure prompts, voices, accents, and call behavior.
- Test agents instantly before deployment.
- Create specialized agents for sales, support, collections, reminders, and operations.

---

### 2. Knowledge Base / RAG

Agni supports knowledge bases that let voice agents answer using business-specific information.

Core capabilities:

- Create knowledge bases for product, policy, pricing, FAQ, support, or internal process information.
- Add sources using text, URLs, and files.
- Index uploaded or linked content.
- Auto-refresh URL sources when enabled.
- Test retrieval in a playground before deployment.
- Connect a knowledge base to an agent.
- Let agents search the knowledge base during live calls.

Website messaging angle:

> Give agents accurate answers from your own business knowledge.

Recommended website section:

**Train agents on your company knowledge**

Suggested bullets:

- Upload FAQs, policies, catalogs, and pricing documents.
- Connect website URLs and keep them refreshed.
- Test answers before agents speak to customers.

---

### 3. Tools & Functions

Agni agents can perform actions during live conversations.

Core capabilities:

- End calls when objectives are completed.
- Transfer calls to static or dynamic phone numbers.
- Transfer callers to human agents.
- Apply transfer schedules and operating hours.
- Navigate IVR menus by pressing digits.
- Trigger custom server-side API functions.
- Trigger client-side functions.
- Use tools to complete real workflows, not just answer questions.

Website messaging angle:

> Agni does not just talk. It acts.

Recommended website section:

**Agents that take action**

Suggested bullets:

- Transfer complex calls to the right human team.
- Navigate IVR menus and call flows.
- Trigger APIs, update systems, and capture structured outcomes.

---

### 4. Outbound Campaigns

Agni supports outbound calling campaigns at scale.

Core capabilities:

- Create outbound campaigns.
- Assign an AI agent to a campaign.
- Choose caller ID / outbound phone number.
- Add contacts to call.
- Configure call windows by timezone, hours, and active days.
- Configure max concurrent calls.
- Configure retries and retry gap.
- Start, pause, resume, and monitor campaigns.
- Track campaign progress, success rate, contacted contacts, failed calls, pending calls, and live activity.
- Use campaign patterns for appointment reminders, lead qualification, surveys, and re-engagement.

Website messaging angle:

> Run outbound calling campaigns without scaling manual calling teams.

Recommended website section:

**Automate outbound calling at scale**

Suggested bullets:

- Qualify leads, confirm appointments, collect feedback, and follow up automatically.
- Control call windows, retries, and concurrency.
- Monitor campaign progress and outcomes in real time.

---

### 5. Inbound Calls

Agni supports inbound call routing through dispatch rules.

Core capabilities:

- Connect phone numbers to AI agents.
- Create inbound routes / dispatch rules.
- Assign one agent to one phone number.
- Route multiple numbers to different specialized agents.
- Configure timezone, active days, call windows, start date, and end date.
- Set max concurrent calls for inbound routes.
- View inbound route performance.
- Track completed calls, live calls, recent calls, routing details, and route schedules.

Website messaging angle:

> Let AI agents answer customer calls instantly, with routing rules your team controls.

Recommended website section:

**Handle inbound calls with AI agents**

Suggested bullets:

- Assign numbers to specialized AI agents.
- Route sales, support, billing, and campaign calls separately.
- Control business hours and live-call capacity.

---

### 6. Telephony & Phone Numbers

Agni provides telephony setup and phone number management options.

Core capabilities:

- Configure telephony providers.
- Use custom SIP providers.
- Bring your own Twilio account.
- Use managed Twilio setup.
- Configure Indian telephony where available.
- Import custom numbers.
- Buy or manage phone numbers.
- Connect numbers to inbound and outbound call flows.
- Use phone number APIs for provisioning and management.

Website messaging angle:

> Deploy with the telephony setup that matches your business.

Recommended website section:

**Flexible telephony for real business deployment**

Suggested bullets:

- Bring your own carrier through SIP.
- Use Twilio managed or bring-your-own Twilio.
- Connect purchased or imported numbers to AI agents.

---

### 7. Contact Management

Agni includes contact management for outbound and campaign workflows.

Core capabilities:

- Manage a global contact list.
- Add individual contacts manually.
- Import contacts through CSV.
- Export contacts for reporting.
- Search contacts.
- View detailed contact profiles.
- Track contact-level call attempts.
- View completed, failed, no-answer, average duration, and total call time.
- View contact metadata, campaign footprint, latest call, latest activity, activity history, calls, campaigns, and notes.
- Assign contacts to campaigns.

Website messaging angle:

> Keep contact data, campaign history, and call outcomes connected.

Recommended website section:

**Manage contacts and calling history in one place**

Suggested bullets:

- Import contact lists for campaigns.
- Track every attempt and outcome.
- Keep notes, activity, and campaign assignments tied to each contact.

---

### 8. Call History, Recordings & Transcripts

Agni provides a centralized ledger for calls across channels.

Core capabilities:

- View all call sessions in one place.
- Track web, inbound, and outbound calls.
- Filter by channel.
- View call status, duration, sentiment, agent, caller, and timestamp.
- Open a detailed call view.
- Review metadata and analysis.
- View credit usage and cost breakdown.
- View disconnect reason.
- View AI-generated post-call summaries.
- Read timestamped transcripts.
- Listen to call recordings.
- Search, filter, and export call data.

Website messaging angle:

> Every conversation becomes reviewable, auditable, and measurable.

Recommended website section:

**Full visibility into every AI conversation**

Suggested bullets:

- Review transcripts, recordings, summaries, and sentiment.
- Understand why calls ended.
- Track cost and credit usage per call.

---

### 9. Analytics

Agni includes platform analytics for monitoring performance and operational health.

Core capabilities:

- Track total calls.
- Track total minutes.
- Track success rate.
- Track average duration.
- Track active agents.
- Track caller sentiment.
- View usage trends.
- Compare successful and failed calls.
- View sentiment breakdowns.
- Compare agent performance.
- Analyze call duration by hour.
- Identify peak call hours.
- Filter and export data.

Website messaging angle:

> Measure performance across agents, campaigns, calls, and costs.

Recommended website section:

**Optimize voice operations with analytics**

Suggested bullets:

- Track volume, success rate, sentiment, and call duration.
- Compare agent performance across use cases.
- Spot routing, prompt, or integration issues from real call data.

---

### 10. Webhooks

Agni supports webhooks for real-time event delivery after calls.

Core capabilities:

- Configure webhook URLs.
- Receive call event callbacks.
- Receive `call.completed` events when a call ends.
- Send call data to customer systems.
- Include call metadata, transcript, recording URL, sentiment, summary, costs, disposition, goals, and next steps.
- Retry failed webhook deliveries.

Website messaging angle:

> Push call outcomes into the systems your team already uses.

Recommended website section:

**Turn calls into structured business data**

Suggested bullets:

- Send transcripts, recordings, summaries, and outcomes to your backend.
- Trigger workflows after every completed call.
- Sync AI call data with CRM, ATS, helpdesk, or BI systems.

---

### 11. API Platform

Agni exposes APIs for developers and system integrators.

Core API areas:

- Agent API
- Agent Tool API
- Phone Number & Telephony API
- Campaign API
- Contact API
- Calling API
- Appointment API
- GoHighLevel Integration API
- Cal.com Integration API
- RAG Knowledge Base API
- Webhooks
- Health checks

Core capabilities:

- Create and manage agents.
- Create and manage tools.
- Buy, import, and manage phone numbers.
- Create, start, pause, and resume campaigns.
- Add contacts to campaigns.
- Create and manage contacts.
- Start web or outbound calls.
- Fetch call sessions and call session details.
- Retrieve transcripts and recordings.
- Manage appointments through connected systems.
- Query knowledge bases.
- Monitor API health.

Website messaging angle:

> API-first where developers need control, dashboard-first where business teams need speed.

Recommended website section:

**Built for operators and developers**

Suggested bullets:

- Launch calls from your backend.
- Retrieve transcripts, recordings, and call metadata.
- Integrate agents into existing workflows using APIs and webhooks.

---

### 12. Integrations

Agni connects with external business tools and workflows.

Current documented integrations include:

- GoHighLevel
- Cal.com

GoHighLevel capabilities:

- Connect GHL account.
- Sync CRM contacts.
- Sync calendars.
- Automate appointments.
- Assign agents to calendars.
- Configure call transfer rules.
- Transfer calls to human agents.

Cal.com capabilities:

- Connect Cal.com at workspace or agent level.
- Use event types for scheduling workflows.
- Assign calendar accounts to agents.
- Manage appointment-related flows.

Website messaging angle:

> Connect AI calling to the systems where sales and support teams already work.

Recommended website section:

**Integrate with CRM and scheduling workflows**

Suggested bullets:

- Sync contacts and calendars.
- Automate appointment booking.
- Route calls to human teams when needed.

---

### 13. Billing & Usage Management

Agni uses a subscription plus usage-credit model.

Core capabilities:

- Select a monthly subscription plan.
- Purchase prepaid usage credits.
- Monitor available credits.
- View billing history.
- Download invoices and receipts.
- Monitor cost drivers.
- Use max call duration settings to control runaway usage.
- Use silence handling to avoid wasted credits.
- Use analytics to monitor consumption.

Website messaging angle:

> Control spend while scaling voice operations.

Recommended website section:

**Transparent usage and billing controls**

Suggested bullets:

- Monitor usage and available credits.
- Track call cost and credit breakdown.
- Use call settings to prevent wasted spend.

Important note:

Public website pricing must be aligned with the actual pricing source of truth before publishing. Do not mix INR and USD pricing unless the business intentionally supports region-specific pricing.

---

### 14. Trust, Security & Compliance

Agni documentation presents enterprise trust and security positioning.

Documented trust themes:

- Enterprise-grade security posture.
- SOC 2 Type II positioning.
- GDPR readiness.
- HIPAA compliance positioning.
- AWS infrastructure.
- Encryption at rest and in transit.
- Role-based access control.
- Audit trails.
- Data handling and privacy controls.
- Responsible AI guidance.

Website messaging angle:

> Built with enterprise security, privacy, and operational controls.

Recommended website section:

**Enterprise-ready security and controls**

Suggested bullets:

- Security and privacy controls for sensitive conversations.
- Access control, encryption, and auditability.
- Compliance-ready workflows for regulated teams.

Important note:

All compliance claims must be verified by leadership/legal before being used as headline claims. Use careful language unless documents, certificates, and current status are confirmed.

---

## Use Cases Enabled

Agni capabilities support multiple business workflows.

### Sales and lead qualification

Relevant capabilities:

- Outbound campaigns
- Contact lists
- Dynamic variables
- Agent prompts
- Tool calls
- Call summaries
- CRM/webhook sync

Example positioning:

> Qualify leads automatically, ask structured questions, and route high-intent prospects to sales teams.

---

### Customer support

Relevant capabilities:

- Inbound routing
- Knowledge base
- Human handoff
- Call transcripts
- Sentiment analysis
- Call history

Example positioning:

> Resolve common questions instantly and escalate complex calls with context.

---

### Collections and payment reminders

Relevant capabilities:

- Outbound campaigns
- Call windows
- Retry controls
- Contact history
- Post-call extraction
- Webhooks

Example positioning:

> Run compliant reminder and recovery workflows with controlled timing, retry logic, and complete audit history.

---

### Appointment reminders and scheduling

Relevant capabilities:

- Outbound campaigns
- Cal.com / GHL integrations
- Dynamic variables
- Rescheduling flows
- Call outcome tracking

Example positioning:

> Confirm appointments, reduce no-shows, and let customers reschedule during the call.

---

### Feedback and CSAT

Relevant capabilities:

- Outbound campaigns
- Structured questions
- Post-call extraction
- Sentiment analysis
- Webhooks
- Analytics

Example positioning:

> Collect richer feedback through voice and convert every response into structured data.

---

### Recruitment screening

Relevant capabilities:

- Outbound calls
- Dynamic variables
- Contact/candidate lists
- Post-call analysis
- Call transcripts
- Webhooks

Example positioning:

> Screen candidates at scale, capture structured answers, and route qualified candidates to recruiters.

---

### E-commerce and COD verification

Relevant capabilities:

- Outbound campaigns
- Dynamic variables
- Contact imports
- Call summaries
- Webhooks
- Integrations

Example positioning:

> Confirm COD orders, reduce failed deliveries, recover abandoned carts, and collect post-delivery feedback.

---

## What The Website Should Emphasize

The redesigned website should prioritize these platform messages:

### Primary message

Agni is a real-time voice AI platform for deploying phone agents across customer-facing workflows.

### Secondary messages

- Build and test agents quickly.
- Train agents on business knowledge.
- Equip agents with tools and human handoff.
- Deploy agents across inbound and outbound calls.
- Monitor transcripts, recordings, sentiment, outcomes, and cost.
- Integrate with APIs, webhooks, CRMs, and scheduling tools.
- Use analytics to improve performance over time.

### Avoid over-indexing on

- “Emotion-aware” as the only story.
- Flame/fire-heavy brand visuals.
- Demo-first messaging without platform depth.
- Casual startup CTAs.
- Unsupported claims such as “India-only servers” unless verified.

---

## Recommended Homepage Capability Sections

The homepage should include these sections:

### 1. Hero

Purpose:

Explain the product in 5 seconds.

Suggested headline:

> Voice AI agents for enterprise customer calls.

Suggested subheadline:

> Build, deploy, and monitor real-time AI phone agents for sales, support, collections, scheduling, feedback, and operations.

Primary CTA:

> Book a demo

Secondary CTA:

> View API docs

---

### 2. Platform Overview

Purpose:

Show the complete workflow.

Suggested section title:

> One platform for AI voice operations.

Suggested flow:

```txt
Build agents → Connect knowledge → Add tools → Launch calls → Track outcomes → Sync data
```

---

### 3. Agent Builder

Purpose:

Show configurability.

Suggested section title:

> Build agents for every workflow.

---

### 4. Knowledge + Tools

Purpose:

Show that agents are useful, not decorative.

Suggested section title:

> Give agents the knowledge and tools to resolve calls.

---

### 5. Inbound + Outbound

Purpose:

Show deployment breadth.

Suggested section title:

> Deploy across inbound and outbound calling.

---

### 6. Analytics + Call History

Purpose:

Show operational control.

Suggested section title:

> Monitor every call, outcome, and cost driver.

---

### 7. APIs + Webhooks

Purpose:

Show enterprise integration.

Suggested section title:

> Connect call intelligence to your systems.

---

### 8. Trust + Compliance

Purpose:

Reduce enterprise risk.

Suggested section title:

> Built for secure, auditable voice operations.

---

## Claims That Need Verification Before Website Use

The following claims should not be used prominently until verified:

| Claim                  | Risk                                                             |
| ---------------------- | ---------------------------------------------------------------- |
| India-only servers     | May conflict with broader infrastructure/data residency language |
| Sub-300ms latency      | Needs current benchmark proof                                    |
| 50+ accents            | Needs product/source confirmation                                |
| 100k+ daily calls      | Needs internal usage proof                                       |
| ₹8/min pricing         | Needs pricing source-of-truth confirmation                       |
| 43% cart recovery      | Needs case study or customer proof                               |
| 70% support automation | Needs case study or benchmark proof                              |
| SOC 2 Type II          | Must be backed by current report/certificate                     |
| HIPAA compliant        | Must be legally confirmed for current deployment scope           |

---

## Website Positioning Summary

Use this as the central product summary:

> Agni by Ravan.ai is a real-time voice AI operations platform. It helps teams build AI phone agents, connect them to business knowledge and tools, deploy them across inbound and outbound calls, monitor transcripts and outcomes, and integrate call data back into CRMs, calendars, helpdesks, ATS platforms, and internal systems.

Short version:

> Build, deploy, and monitor AI phone agents for real business workflows.

Even shorter:

> Enterprise voice AI agents for customer operations.

---

## Design Implication

The product is broad enough to justify a serious enterprise SaaS website.

The redesign should show:

- Product dashboards
- Agent builder screens
- Campaign workflows
- Call detail/transcript views
- Analytics charts
- Integration diagrams
- Compliance/trust sections
- Clear use-case cards

The redesign should avoid making the site feel like a single AI demo page. Agni has enough actual platform depth to be presented as business infrastructure.
