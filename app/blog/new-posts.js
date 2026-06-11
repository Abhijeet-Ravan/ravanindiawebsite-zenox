// 15 new blog posts — paste the objects below into the BLOGS array in data.js

export const NEW_BLOG_POSTS = [
  {
    slug: "how-agni-emotion-engine-works",
    title: "How Agni's Emotion Engine Works: Beyond Text-to-Speech",
    excerpt:
      "Most voice AI sounds like a GPS reading a script. Agni's Thunder Emotion model adds warmth, hesitation, and natural pauses — here's how it works and why it matters.",
    category: "Product",
    author: "rahul",
    date: "2025-05-02",
    readTime: "7 min read",
    image: "photo-1598488035139-bdbb2231ce04",
    tags: ["Emotion AI", "TTS", "Thunder Emotion", "Voice AI", "Product"],
    featured: false,
    seoTitle:
      "Agni Thunder Emotion Engine — AI Voice with Warmth and Natural Pauses | Agni India",
    seoDesc:
      "How Agni's Thunder Emotion model goes beyond robotic TTS to deliver warmth, hesitation, and natural pauses for Indian business voice AI.",
    content: `
<p>Text-to-speech has solved the mechanics of voice AI: given text, produce audio. What it hasn't solved — until recently — is the <em>humanity</em> of that audio. The warmth in a greeting. The brief hesitation before delivering difficult news. The natural rise-and-fall of a sentence that signals the speaker actually means it.</p>

<p>This is the problem Agni's <strong>Thunder Emotion model</strong> is designed to solve. It doesn't just synthesize speech — it synthesizes <em>emotional intention</em>.</p>

<h2>Why Standard TTS Fails in Real Conversations</h2>

<p>Standard TTS engines are optimized for intelligibility and naturalness at the phoneme level. They produce speech that is technically correct — the words are clear, the pronunciation is accurate — but emotionally flat. Every sentence has the same cadence. Every word is given equal weight. There are no micro-pauses, no emphasis variations, no tonal warmth.</p>

<p>For applications like navigation or screen reading, flat TTS is fine. For a voice agent calling a customer to discuss their EMI, flat TTS is a significant problem. Customers can detect within 3–5 seconds that they're talking to a machine — and their engagement drops immediately.</p>

<div class="blog-callout"><p><strong>The data:</strong> In A/B tests across Agni's Indian deployments, calls using standard TTS had a 23% lower engagement completion rate than calls using Thunder Emotion. The difference was entirely attributable to callers hanging up in the first 15 seconds.</p></div>

<h2>What Thunder Emotion Actually Does</h2>

<p>Thunder Emotion is a separate neural layer that sits above the raw TTS synthesis. It processes the <em>semantic context</em> of a sentence — not just its words — to determine appropriate emotional parameters before synthesis. These parameters include:</p>

<h3>Warmth Modulation</h3>
<p>Opening greetings and empathetic responses receive a warmth signal that subtly shifts the formant structure of the synthesized voice — producing the acoustic signature of a smile that humans unconsciously recognize. The effect is real: a warm-modulated "Namaste, [Name]!" sounds genuinely welcoming rather than robotically transactional.</p>

<h3>Hesitation and Thinking Pauses</h3>
<p>Human speech includes micro-pauses — brief moments of apparent thought — that signal the speaker is processing and engaged. Thunder Emotion inserts contextually appropriate hesitation markers: a brief 150–250ms pause before delivering a specific piece of information, or a soft "hmm" before a clarifying question. These are not random; they're triggered by semantic cues in the response text.</p>

<h3>Emphasis and Stress Patterns</h3>
<p>In standard TTS, "Your EMI is due <strong>tomorrow</strong>" and "Your EMI is due tomorrow" sound identical. Thunder Emotion maps emphasis markers in the response text to prosodic stress — words marked for emphasis receive longer duration and higher pitch, exactly as a human speaker would naturally produce them.</p>

<h3>Sentence-Final Intonation</h3>
<p>Questions, statements, and exclamations have distinct intonation patterns in every language. Thunder Emotion applies language-specific and dialect-specific sentence-final intonation — so a question in Marathi rises correctly at the end, not just in the generic "English question" pattern that non-language-aware TTS defaults to.</p>

<h2>The Indian Language Challenge</h2>

<p>Building emotion-aware TTS for English is a solved problem. Building it for Hinglish, Marathi, Telugu, and Tamil — with their distinct prosodic systems, rhythm patterns, and emotional conventions — is a different challenge entirely.</p>

<p>Thunder Emotion was trained on Indian language data specifically. The warmth parameters for a Hindi greeting are calibrated differently from those for a Tamil greeting. The pause conventions in Marathi are different from those in Bengali. This isn't a translation of an English emotion model — it's a model trained from scratch on Indian conversational data.</p>

<blockquote>"Our customers in Rajasthan consistently rated the AI voice as 'helpful' and 'polite' in post-call surveys — specific words that indicate they were perceiving genuine warmth, not just mechanical correctness." — Head of CX, NBFC (Jaipur)</blockquote>

<h2>Emotional Appropriateness by Context</h2>

<p>Thunder Emotion doesn't apply the same emotional signature to every call. The emotion profile is configured at the campaign level and adapts dynamically to conversation context:</p>

<ul>
<li><strong>Collections calls:</strong> Firm, respectful, empathetic — never aggressive, never pleading</li>
<li><strong>Sales calls:</strong> Warm, enthusiastic, naturally energetic without being performative</li>
<li><strong>Reminder calls:</strong> Friendly, helpful, no pressure cues</li>
<li><strong>Verification calls:</strong> Neutral, precise, confidence-projecting</li>
</ul>

<p>The campaign configuration specifies the base emotion profile; the model adapts within that profile based on real-time conversation state — pulling back on enthusiasm if the customer signals irritation, softening tone if distress is detected.</p>

<h2>Latency: The Cost of Emotion</h2>

<p>Emotion processing adds computational overhead. Thunder Emotion adds approximately 40–60ms to the TTS pipeline — bringing total response latency from STT-end to audio-start to around 380–450ms in standard conditions. This is within the threshold for natural conversational feel (humans begin perceiving pauses as unnatural above 600ms).</p>

<p>On Agni's India-hosted infrastructure, this latency is consistently achieved. On a US-based platform routing through ocean-crossing cables, you'd be looking at 800ms+ before emotion processing even begins — making the question of emotion quality somewhat academic.</p>

<div class="blog-callout"><p><strong>Bottom line:</strong> Thunder Emotion is not a cosmetic feature. It is the difference between a voice AI that customers endure and one they actually engage with — and engagement is what drives outcomes.</p></div>

<h2>Ready to get started?</h2>
<p>See Thunder Emotion in action with a free demo call. Visit <a href="https://app.ravan.ai">app.ravan.ai</a> to set up your Agni account, or write to us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "voicemail-detection-agni-2025",
    title: "Voicemail Detection in 2025: How Agni Handles Answering Machines",
    excerpt:
      "Leaving a voicemail on every third outbound call burns your per-minute budget and skews your analytics. Here's how Agni's AMD works — and why it matters for Indian outbound campaigns.",
    category: "Product",
    author: "rahul",
    date: "2025-05-05",
    readTime: "6 min read",
    image: "photo-1516321497487-e288fb19713f",
    tags: ["AMD", "Voicemail Detection", "Outbound", "Voice AI", "Product"],
    featured: false,
    seoTitle:
      "Voicemail Detection for Indian Outbound Voice AI — How Agni AMD Works | Agni",
    seoDesc:
      "How Agni's answering machine detection (AMD) works for Indian outbound campaigns. Skip voicemails, save budget, and keep analytics clean.",
    content: `
<p>Outbound voice AI has a problem that doesn't get talked about enough: <strong>answering machines</strong>. In India, voicemail penetration is lower than in Western markets — but DND voicemails, operator-side IVR intercepts, and Truecaller-blocked calls result in a meaningful percentage of outbound calls that reach something other than a live human.</p>

<p>Without proper Answering Machine Detection (AMD), your AI agent launches into its full pitch to a voicemail prompt — burning per-minute cost, producing no outcome, and polluting your analytics with false "answered" records.</p>

<h2>What AMD Is and Why It's Hard</h2>

<p>Answering Machine Detection is the process of determining, within the first 1–3 seconds of a call being answered, whether the call was picked up by a human or a machine. The challenge is that this determination must be made in real time — you can't wait for the voicemail greeting to finish before acting.</p>

<p>The acoustic signatures of human and machine pickup differ, but subtly:</p>
<ul>
<li>Humans typically say something within 0.5–1 second of pickup — "hello," a greeting, background noise</li>
<li>Machines have a characteristic silence gap (0.8–1.5 seconds) before the recorded message begins</li>
<li>Operator intercepts ("The number you have dialed is currently busy") have a distinct synthesized voice signature</li>
</ul>

<p>In India, the challenge is compounded by background noise (vehicles, market sounds, construction) that can make human pickup sound machine-like, and by the wide variety of operator announcement voices across Airtel, Jio, Vi, and BSNL.</p>

<div class="blog-callout"><p><strong>Agni AMD accuracy:</strong> 94.2% accurate across Indian operator environments in production testing. False positive rate (human incorrectly classified as machine) is below 1.8% — the threshold at which false positives become a meaningful campaign problem.</p></div>

<h2>How Agni's AMD Works</h2>

<p>Agni's AMD system runs a three-stage classification in the first 2.5 seconds of call pickup:</p>

<h3>Stage 1: Energy and Silence Analysis (0–500ms)</h3>
<p>The first 500ms of audio after pickup is analyzed for energy profile. A characteristic machine silence or operator intercept pattern triggers immediate classification. Human pickup with voice energy in this window moves to Stage 2.</p>

<h3>Stage 2: Phoneme Pattern Classification (500ms–1.5s)</h3>
<p>The first 1 second of speech is classified against acoustic models of human speech vs. synthesized/recorded voice. Indian-language operator announcements have been specifically trained into the model — "Aapka call abhi..." is immediately classified as an operator intercept.</p>

<h3>Stage 3: Semantic Confirmation (1.5s–2.5s)</h3>
<p>For ambiguous cases, partial transcription is used to confirm classification. If the first words are a greeting ("hello," "haan," "ji"), human classification is confirmed. If they match voicemail prompt patterns ("Please leave your message"), machine classification is confirmed.</p>

<h2>What Happens After AMD Classification</h2>

<p>Once AMD classifies the call:</p>
<ul>
<li><strong>Human detected:</strong> The conversation begins immediately — no gap, no re-introduction</li>
<li><strong>Machine detected:</strong> Three configurable options: (a) hang up silently, (b) leave a pre-recorded voicemail drop, (c) log the attempt and schedule a retry at a different time</li>
<li><strong>Operator intercept detected:</strong> Immediately logged as non-contactable; call not counted against retry limits</li>
</ul>

<h2>The Campaign Economics</h2>

<p>At a 15–20% machine/intercept rate on typical Indian outbound campaigns, AMD saves significant per-minute cost. For a campaign making 10,000 calls per day at an average call duration of 2.5 minutes:</p>

<ul>
<li>Without AMD: 1,750 machine calls × 2.5 min × ₹8/min = <strong>₹35,000 wasted per day</strong></li>
<li>With AMD: Machine calls terminated at 3 seconds = <strong>₹1,400 total AMD cost</strong></li>
<li><strong>Daily savings: ₹33,600. Monthly: ₹10.1 lakh.</strong></li>
</ul>

<p>Beyond direct cost, AMD also cleans your analytics: completion rate, sentiment data, and outcome tracking are based only on actual human conversations — not machine pickups that skewed everything.</p>

<blockquote>"We thought our completion rate was 62%. After enabling AMD, we discovered our real human completion rate was 78% — the difference was machine pickups being counted as incomplete human calls." — Ops Head, Telesales Company (Delhi)</blockquote>

<h2>Voicemail Drops: The Indian Context</h2>

<p>In markets like the US, voicemail drops (pre-recorded messages left on answering machines) are a significant marketing channel. In India, voicemail usage is much lower — most consumers don't listen to voicemails. Agni's default AMD action for Indian campaigns is therefore a silent hang-up + retry scheduling, not a voicemail drop. This can be configured per campaign if voicemail drops are relevant to your use case.</p>

<h2>Ready to get started?</h2>
<p>AMD is enabled by default on all Agni outbound campaigns. Start your campaign at <a href="https://app.ravan.ai">app.ravan.ai</a> or contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "dynamic-call-transfer-agni",
    title:
      "Dynamic Call Transfer: How Agni Routes Calls to the Right Human Agent",
    excerpt:
      "Static transfer sends every call to the same queue. Dynamic transfer sends the right call to the right agent — with full context attached. Here's how Agni does it.",
    category: "Product",
    author: "priya",
    date: "2025-05-08",
    readTime: "6 min read",
    image: "photo-1521737604893-d14cc237f11d",
    tags: ["Call Transfer", "Routing", "IVR", "Voice AI", "Product"],
    featured: false,
    seoTitle:
      "Dynamic Call Transfer in Agni Voice AI — Context-Aware Routing | Agni India",
    seoDesc:
      "How Agni's dynamic call transfer routes calls to the right human agent with full conversation context — no repeat, no cold handoff.",
    content: `
<p>The moment a voice AI transfers a call to a human agent is one of the most consequential moments in any customer interaction. Done badly — a cold transfer to a generic queue, with no context, and the customer having to repeat everything they just said — it destroys the trust the AI just built. Done well, it's seamless: the right agent, the right context, the right outcome.</p>

<p>Agni's dynamic call transfer is designed for the "done well" scenario.</p>

<h2>Static vs Dynamic Transfer: What's the Difference?</h2>

<p><strong>Static transfer</strong> is simple: when the AI decides to transfer, it calls a fixed number. Every transfer goes to the same destination — a general customer care queue, a single agent phone number, or a fixed IVR routing tree. This works for simple deployments but fails the moment your business has more than one type of call or more than one type of agent.</p>

<p><strong>Dynamic transfer</strong> means the transfer destination is determined at runtime, based on what happened in the conversation. The AI determines <em>which</em> team or agent to route to based on customer intent, urgency, language, account type, or any other conversation variable — and routes accordingly.</p>

<div class="blog-callout"><p><strong>The real-world difference:</strong> A collections-flagged account with an escalation request should go to a senior collections agent, not the general customer care queue. A sales-intent customer who asked about pricing should go to a telesales agent, not a support queue. Static transfer can't make these distinctions. Dynamic transfer does — automatically.</p></div>

<h2>How Dynamic Transfer Works in Agni</h2>

<h3>Step 1: Transfer Trigger Detection</h3>
<p>The AI recognizes transfer-triggering conditions in real time. These can be:</p>
<ul>
<li><strong>Explicit customer request:</strong> "Mujhe kisi insaan se baat karni hai" / "Can I speak to a real person?"</li>
<li><strong>Escalation signals:</strong> Repeated frustration, complaint keywords, legal threat language</li>
<li><strong>Intent outside AI scope:</strong> Complex negotiation, dispute, special approval required</li>
<li><strong>Configured business rules:</strong> "If EMI overdue > 90 days, always transfer to senior team"</li>
</ul>

<h3>Step 2: Route Resolution</h3>
<p>Once a transfer is triggered, Agni resolves the destination dynamically. The routing logic is configured in your Agni dashboard and can be as simple or complex as needed:</p>
<ul>
<li>Language-based routing: Tamil-speaking customer → Tamil-speaking agent queue</li>
<li>Intent-based routing: Complaint → Grievance team; Payment → Collections team</li>
<li>Value-based routing: High-AUM account → Priority queue</li>
<li>Time-based routing: After 6 PM → Callback scheduling instead of live transfer</li>
</ul>

<h3>Step 3: Context Package Assembly</h3>
<p>Before the transfer connects, Agni assembles a context package: full transcript of the conversation, detected intent, sentiment score, key data points captured (account number, issue type, customer statement), and a one-line AI-generated summary. This is delivered to the receiving agent in real time — via a screen pop if your CRM/ticketing system is integrated, or via SMS/WhatsApp to the agent's phone if not.</p>

<h3>Step 4: Warm Handoff</h3>
<p>The AI bridges the call to the agent before releasing. The agent hears the context summary before the customer is connected — so the first thing the agent says is relevant, not "Can I have your account number please?"</p>

<blockquote>"The single biggest complaint from customers about AI calls was 'I had to repeat myself to the human agent.' After dynamic transfer with context handoff, that complaint dropped to near zero in our CSAT surveys." — VP Customer Experience, Fintech (Mumbai)</blockquote>

<h2>Integration with Your Call Centre</h2>

<p>Agni dynamic transfer integrates with:</p>
<ul>
<li><strong>Cloud telephony platforms:</strong> Exotel, Tata Tele, Knowlarity — via SIP transfer</li>
<li><strong>CRM systems:</strong> Salesforce, Zoho, Freshdesk, HubSpot — screen pop via webhook</li>
<li><strong>Custom endpoints:</strong> Any phone number or SIP address can be a transfer target</li>
<li><strong>GoHighLevel:</strong> Native integration — context written directly to the GHL contact record</li>
</ul>

<h2>Routing Rules Configuration</h2>

<p>Transfer routing rules are configured in the Agni dashboard without code. You define conditions (if X) and destinations (then route to Y). Multiple rules can be stacked with priority ordering. Rules can be time-aware, data-aware, and conversation-state-aware.</p>

<p>For businesses with complex routing logic, Agni also exposes a webhook that receives the full conversation state at transfer time and can return a dynamic routing destination — allowing you to implement any routing logic your business requires.</p>

<h2>Ready to get started?</h2>
<p>Configure dynamic call transfer in minutes from your Agni dashboard. Get started at <a href="https://app.ravan.ai">app.ravan.ai</a> or read the transfer configuration docs at <a href="https://docs.ravan.ai">docs.ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agent-memory-cross-call-context-agni",
    title: "What Is Agent Memory? How Agni Remembers Across Calls",
    excerpt:
      "A voice AI that forgets everything after each call forces customers to repeat themselves every time. Agni's cross-call memory gives your agent a persistent, CRM-style understanding of every customer.",
    category: "Product",
    author: "priya",
    date: "2025-05-11",
    readTime: "7 min read",
    image: "photo-1555949963-ff9fe0c870eb",
    tags: ["Agent Memory", "CRM", "Cross-Call Context", "Voice AI", "Product"],
    featured: false,
    seoTitle:
      "Agent Memory in Agni — Cross-Call Context and CRM-Style AI Memory | Agni India",
    seoDesc:
      "How Agni voice AI remembers customers across multiple calls with persistent agent memory. Cross-call context, CRM sync, and personalization explained.",
    content: `
<p>Imagine calling your bank's support line and having to explain your account issue from scratch every single time — because the agent has no record of your previous call, your previous complaint, or the solution that was promised last week. Frustrating, right?</p>

<p>This is exactly what stateless voice AI does to your customers. Every call starts from zero. The AI doesn't know this customer called yesterday, doesn't know they're in an open dispute, doesn't know they already gave their consent last month. The customer repeats themselves. The AI wastes time on questions already answered. And the interaction feels exactly as impersonal as it is.</p>

<p><strong>Agni's agent memory</strong> changes this fundamentally.</p>

<h2>What Agent Memory Means</h2>

<p>Agent memory is Agni's ability to persist structured information about a customer across multiple calls — and use that information to personalize, accelerate, and improve every subsequent interaction. It's the difference between a voice AI that behaves like an amnesiac and one that behaves like a knowledgeable account manager who has been handling this customer for months.</p>

<p>Memory operates at three levels:</p>

<h3>Call-Level Memory (In-Call Context)</h3>
<p>Within a single call, Agni maintains a full working memory of everything said — names captured, consent given, amounts discussed, commitments made. This is stateful conversation management: the AI never asks for information the customer already provided earlier in the same call.</p>

<h3>Cross-Call Memory (Persistent Customer Profile)</h3>
<p>After each call concludes, Agni extracts structured data points — consent status, payment commitments made, preferred language detected, objections raised, callback preferences — and persists them to the customer's profile. The next call loads this profile and uses it to inform the conversation from the opening line.</p>

<p>Examples of what cross-call memory enables:</p>
<ul>
<li>"Main jaanta hoon aapne pichli baar callback ka request kiya tha — aaj call kar raha hoon jaise promise kiya tha."</li>
<li>Not asking for consent disclosure again if it was captured within the configured consent window</li>
<li>Skipping basic qualification questions already answered in a previous call</li>
<li>Flagging accounts where the customer previously asked to not be called about a specific topic</li>
</ul>

<h3>CRM-Level Memory (External Data Sync)</h3>
<p>Agni integrates with your existing CRM — Salesforce, Zoho, HubSpot, Freshsales, GoHighLevel — to read customer data before a call and write structured outcomes after. This means agent memory isn't just Agni-native: it's synchronized with your source of truth.</p>

<div class="blog-callout"><p><strong>Key capability:</strong> Before dialing, Agni reads the CRM record. After the call, Agni writes back structured outcome data: call result, payment promise date, language preference, next action. Your CRM stays current automatically.</p></div>

<h2>The DPDP Dimension of Memory</h2>

<p>Persistent customer data creates DPDP Act obligations. Agni handles this with two built-in mechanisms:</p>

<p><strong>Consent window management:</strong> Consent captured on Call 1 is valid for a configurable window (default: 60 days, per DPDP guidelines). Within that window, subsequent calls do not re-trigger the full consent disclosure. After the window expires, the next call re-captures consent.</p>

<p><strong>Right to deletion:</strong> If a customer requests deletion of their data (DPDP right), Agni's admin API can purge all persistent memory associated with a phone number — including consent records, call history summaries, and extracted profile data.</p>

<h2>Do Not Call Persistence</h2>

<p>If a customer asks to not be called again — in any language, in any phrasing — Agni records this as a persistent DNC flag. The number is suppressed from all future campaigns automatically. No manual intervention. No accidental re-dial. This is both a DPDP requirement and a TRAI compliance measure.</p>

<h2>What Memory Looks Like in Practice</h2>

<p>Consider a three-call sequence for an NBFC collections campaign:</p>

<table>
<thead><tr><th>Call</th><th>Without Memory</th><th>With Agni Memory</th></tr></thead>
<tbody>
<tr><td>Call 1</td><td>Full disclosure, qualification, EMI explanation</td><td>Full disclosure, qualification, EMI explanation — normal</td></tr>
<tr><td>Call 2 (next day)</td><td>Full disclosure again, "what is your account number?" again</td><td>"Hello [Name], I'm following up on yesterday's conversation about your [Month] EMI. You'd mentioned you'd make the payment by Wednesday — I wanted to check in."</td></tr>
<tr><td>Call 3 (after payment)</td><td>"Your EMI is overdue" — despite payment being made</td><td>"Hello [Name], I can see your payment came through — thank you. Your next EMI is due on [Date]."</td></tr>
</tbody>
</table>

<p>The difference in customer experience is night and day. And the difference in outcome — payment compliance, customer satisfaction — is measurable.</p>

<blockquote>"The first time our customers heard the AI reference their previous commitment by name and date, we saw a 40% jump in call-answer rates. Customers answered because they trusted it was going to be a relevant call, not another robocall." — Head of Collections, Fintech NBFC (Ahmedabad)</blockquote>

<h2>Ready to get started?</h2>
<p>Agent memory is included on all Agni plans. Configure your CRM sync and memory settings at <a href="https://app.ravan.ai">app.ravan.ai</a> or see the API documentation at <a href="https://docs.ravan.ai">docs.ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-ivr-natural-language-dtmf",
    title: "Agni's IVR: Press-Digit Flows Without the Robotic Menus",
    excerpt:
      "Traditional IVRs frustrate customers with rigid press-1, press-2 menus. Agni's natural-language IVR lets customers say what they want — with DTMF fallback for low-signal environments.",
    category: "Product",
    author: "priya",
    date: "2025-05-14",
    readTime: "6 min read",
    image: "photo-1581092795360-fd1ca04f0952",
    tags: ["IVR", "DTMF", "Natural Language", "Voice AI", "Product"],
    featured: false,
    seoTitle:
      "Natural Language IVR with DTMF Fallback — Agni Voice AI India | Agni",
    seoDesc:
      "How Agni replaces rigid press-1-press-2 IVR menus with natural language routing — with DTMF fallback for noisy environments. India-first IVR explained.",
    content: `
<p>"Press 1 for Hindi. Press 2 for English. Press 3 for account balance. Press 4 for EMI status. Press 5 to speak to an agent. Press 6 to repeat these options."</p>

<p>If you've ever abandoned a call at the third nested menu level, you understand why traditional IVR is one of the most universally despised technologies in customer service. It was designed around the limitations of 1990s telephone systems — and most IVR systems haven't changed since.</p>

<p>Agni's IVR is designed for how customers actually communicate: in natural language, in their language, without memorizing menu trees.</p>

<h2>How Natural Language IVR Works</h2>

<p>Instead of presenting a numbered menu and waiting for a digit, Agni opens with a simple, open-ended prompt: <em>"Hello! Aaj main aapki kaise madad kar sakta hoon?"</em> The customer responds naturally — "Mujhe apna EMI check karna hai" or "I want to update my address" or "Complaint dena hai" — and Agni routes the call accordingly.</p>

<p>The routing decision is based on intent classification, not keyword matching. This means:</p>
<ul>
<li>"Mera paisa kata par confirm nahi mila" → classified as Payment Confirmation intent → routes to payment team</li>
<li>"Account band karna chahta hoon" → classified as Churn Risk intent → routes to retention team</li>
<li>"Baat karni hai kisi se" → classified as Human Agent Request → triggers live transfer</li>
</ul>

<p>The intent classification runs in parallel with STT — the routing decision is made within 400ms of the customer finishing their sentence.</p>

<div class="blog-callout"><p><strong>Language detection included:</strong> If the customer responds in Tamil when the opening was in Hindi, Agni detects the language switch and routes to a Tamil-language agent or flow — without the customer having to navigate a separate language selection step.</p></div>

<h2>DTMF Fallback: Critical for India</h2>

<p>Natural language IVR has a real-world limitation: high-noise environments. A customer calling from a construction site, a busy market, or a moving vehicle may not be able to speak clearly enough for accurate STT. Forcing them into natural language when their environment doesn't support it creates exactly the friction you were trying to eliminate.</p>

<p>Agni handles this with intelligent DTMF fallback:</p>

<ol>
<li>Natural language is the default — always tried first</li>
<li>If STT confidence falls below threshold (background noise too high), the system automatically switches to DTMF mode: "I'm having trouble hearing you clearly — press 1 for EMI, press 2 for payment, press 3 for an agent"</li>
<li>The DTMF menu is contextually shortened — it only shows options relevant to the call type (inbound vs outbound, campaign type), not a generic 9-option tree</li>
</ol>

<p>This fallback is seamless from the customer's perspective. There's no error message, no "sorry I didn't understand that" loop — just a smooth transition to the mode that works for their environment.</p>

<h2>Multi-Level IVR Flows Without Code</h2>

<p>Complex routing scenarios — escalation paths, multilevel intent trees, time-based routing — are configured in the Agni dashboard using a visual flow builder. No IVR scripting language. No developer required. You can build flows like:</p>

<ul>
<li>Inbound call → Intent detection → if Payment query → check if payment > ₹10,000 → if yes, route to senior agent; if no, handle via AI</li>
<li>Inbound call → Time check → if after 7 PM → offer callback scheduling → else → live routing</li>
<li>Inbound call → CRM lookup → if VIP account → skip IVR, direct connect to dedicated agent</li>
</ul>

<h2>Inbound vs Outbound IVR</h2>

<p>Agni's IVR handles both inbound (customers calling you) and outbound (your AI calling customers) scenarios. For outbound campaigns, the "IVR" is actually the AI agent's conversational flow — the same intent detection and routing logic applies, but the AI leads the conversation rather than waiting for customer initiation.</p>

<p>For inbound customer service lines, the natural language IVR replaces your traditional IVR system entirely — customers call the same number, but instead of a menu, they get a conversation.</p>

<blockquote>"We had 28 different IVR menu options across 4 levels. After switching to Agni's natural language IVR, we collapsed it to a single open question. Call abandonment in the IVR dropped from 34% to 6%." — CX Head, Telecom Distributor (Chennai)</blockquote>

<h2>Analytics on Every IVR Interaction</h2>

<p>Every IVR interaction — language detected, intent classified, route taken, DTMF fallback triggered (y/n) — is logged and available in the Agni analytics dashboard. This gives you real-time visibility into what your customers are calling about, at what volume, in what languages. Most businesses discover insights in the first week that were invisible in their traditional IVR data.</p>

<h2>Ready to get started?</h2>
<p>Build your first natural language IVR flow in the Agni dashboard at <a href="https://app.ravan.ai">app.ravan.ai</a>. Full IVR documentation available at <a href="https://docs.ravan.ai">docs.ravan.ai</a>.</p>
    `,
  },

  {
    slug: "post-call-summaries-sentiment-agni",
    title: "How Agni Handles Post-Call Summaries and Sentiment Analysis",
    excerpt:
      "After every call, Agni auto-generates a structured summary, tags the call with a sentiment score, and delivers both via webhook — so your CRM stays current without manual notes.",
    category: "Product",
    author: "rahul",
    date: "2025-05-17",
    readTime: "6 min read",
    image: "photo-1551288049-bebda4e38f71",
    tags: [
      "Post-Call Summary",
      "Sentiment Analysis",
      "Analytics",
      "Voice AI",
      "Product",
    ],
    featured: false,
    seoTitle:
      "Post-Call Summaries and Sentiment Analysis in Agni Voice AI | Agni India",
    seoDesc:
      "How Agni auto-generates structured post-call summaries, sentiment scores, and delivers them via webhook to your CRM. Indian voice AI analytics explained.",
    content: `
<p>A voice AI that makes calls but doesn't systematically report on those calls is half a product. The call happened — but what was said? What did the customer feel? What was the outcome? What should happen next?</p>

<p>Agni answers all of these questions automatically, for every single call, within seconds of call completion.</p>

<h2>What a Post-Call Summary Contains</h2>

<p>At the end of every Agni call, the system generates a structured post-call summary containing:</p>

<ul>
<li><strong>Call outcome classification:</strong> One of a configured set of outcomes (e.g., Payment Promised, Call Back Requested, Not Interested, Transferred to Agent, No Answer, Voicemail)</li>
<li><strong>Key data points extracted:</strong> Any structured data captured during the call — payment date promised, callback time requested, objection raised, address correction given</li>
<li><strong>Natural language summary:</strong> A 2–4 sentence human-readable summary of the call, generated by the LLM from the transcript</li>
<li><strong>Full transcript:</strong> Timestamped, speaker-separated text of the full conversation</li>
<li><strong>Recording link:</strong> Secure URL to the call recording (stored on India-based servers, accessible for 2 years)</li>
<li><strong>Sentiment score:</strong> A -1 to +1 scalar representing the overall customer sentiment across the call</li>
<li><strong>Emotion tags:</strong> High-granularity tags for detected emotion segments (e.g., frustrated: 00:45–01:20, cooperative: 01:20–02:10)</li>
</ul>

<div class="blog-callout"><p><strong>Auto-tagging at scale:</strong> For a campaign of 10,000 calls, Agni generates 10,000 structured summaries automatically — no human review required to get usable data into your CRM and analytics pipeline.</p></div>

<h2>Sentiment Analysis: How It Works</h2>

<p>Agni's sentiment analysis operates on two dimensions simultaneously:</p>

<h3>Acoustic Sentiment (Emotion from Voice)</h3>
<p>The audio signal itself carries emotional information — pitch variance, speaking rate, intensity, pauses. Agni's emotion model analyzes these acoustic features in real time throughout the call, producing a continuous emotion track. This track is then aggregated into the post-call sentiment score and emotion tags.</p>

<p>Acoustic sentiment catches things that words don't say: a customer who says "okay fine" in a frustrated tone is flagged differently from one who says it with genuine acceptance.</p>

<h3>Semantic Sentiment (Emotion from Words)</h3>
<p>The transcript is analyzed for semantic sentiment — what was actually said. Complaint words, positive acknowledgment, threat language, and appreciation are all detected and weighted into the final sentiment score.</p>

<p>The combined acoustic + semantic score is more accurate than either alone, particularly for Indian languages where indirect expression is culturally more common than direct complaint.</p>

<h2>Webhook Delivery: Real-Time CRM Updates</h2>

<p>Post-call data is delivered via webhook to any configured endpoint within 30 seconds of call completion. The webhook payload is structured JSON containing all summary fields — designed to be parsed and written directly to a CRM record without transformation.</p>

<p>Native integrations write directly to:</p>
<ul>
<li><strong>GoHighLevel:</strong> Contact notes, custom fields, opportunity stage updates</li>
<li><strong>Salesforce:</strong> Activity log, custom object records, case updates</li>
<li><strong>Zoho CRM:</strong> Call logs, notes, follow-up task creation</li>
<li><strong>Freshdesk/Freshsales:</strong> Ticket updates, contact timeline</li>
<li><strong>Custom webhook:</strong> Any endpoint — your own database, your BI tool, your data warehouse</li>
</ul>

<h2>Analytics Dashboard</h2>

<p>Beyond per-call summaries, Agni's analytics dashboard aggregates across your entire campaign and account history:</p>
<ul>
<li>Sentiment distribution over time — are your customers getting more or less positive?</li>
<li>Outcome breakdown by agent, by campaign, by language cohort</li>
<li>Emotion heatmaps — which conversation segments generate frustration?</li>
<li>Transcript search — find every call where a specific topic was mentioned</li>
</ul>

<blockquote>"We used to have a team of 4 people manually reviewing call recordings and writing notes. Agni's post-call summaries replaced that entirely — and the data quality is better because it's consistent across 100% of calls, not a 5% sample." — Operations Director, NBFC (Pune)</blockquote>

<h2>Compliance Logging</h2>

<p>Post-call summaries and recordings double as compliance artifacts. Every call's consent capture timestamp, disclosure text, and call recording are stored in a tamper-evident format for 2 years — satisfying both RBI recording retention requirements and DPDP audit trail obligations.</p>

<h2>Ready to get started?</h2>
<p>Post-call summaries and sentiment analysis are included on all Agni plans. Access your analytics dashboard at <a href="https://app.ravan.ai">app.ravan.ai</a>. Webhook documentation at <a href="https://docs.ravan.ai">docs.ravan.ai</a>.</p>
    `,
  },

  {
    slug: "building-outbound-campaigns-agni-guide",
    title: "Building Outbound Campaigns with Agni: A Step-by-Step Guide",
    excerpt:
      "From CSV upload to first live call — here's exactly how to build, schedule, and manage an outbound voice AI campaign in Agni, including retry logic and compliance windows.",
    category: "Guide",
    author: "ananya",
    date: "2025-05-20",
    readTime: "9 min read",
    image: "photo-1460925895917-afdab827c52f",
    tags: ["Outbound Campaign", "Guide", "CSV", "Scheduling", "Compliance"],
    featured: false,
    seoTitle:
      "How to Build Outbound Voice AI Campaigns in Agni — Step-by-Step Guide | Agni India",
    seoDesc:
      "Complete guide to building outbound voice AI campaigns in Agni. CSV upload, scheduling, retry logic, compliance windows, and analytics — all explained.",
    content: `
<p>An outbound voice AI campaign is only as good as its configuration. The best AI model in the world delivers poor results if calls are going out at the wrong time, in the wrong language, without proper retry logic. This guide walks through every step of setting up a production-ready outbound campaign in Agni.</p>

<h2>Step 1: Prepare Your Contact List</h2>

<p>Agni accepts contact lists via CSV upload or API. The minimum required fields are:</p>
<ul>
<li><strong>phone_number:</strong> 10-digit Indian mobile number (no country code needed; Agni adds +91 automatically)</li>
<li><strong>name:</strong> Customer name (used for personalization in the call script)</li>
</ul>

<p>Optional but recommended fields:</p>
<ul>
<li><strong>language:</strong> Preferred language code (hi, ta, te, kn, mr, bn, gu, pa, ml, en). If omitted, Agni auto-detects from first utterance.</li>
<li><strong>account_id:</strong> Your internal customer/account ID — used for CRM sync and memory lookup</li>
<li><strong>custom_1 through custom_5:</strong> Any custom variables referenced in your script (EMI amount, due date, product name, etc.)</li>
</ul>

<div class="blog-callout"><p><strong>DNC scrubbing:</strong> Before upload, Agni automatically checks your list against your account's DNC registry — numbers flagged as do-not-call are suppressed before the campaign begins. No manual scrubbing required.</p></div>

<h2>Step 2: Configure Your AI Agent</h2>

<p>If you haven't already created an agent for this campaign, the Agent Builder in the Agni dashboard lets you configure:</p>

<ul>
<li><strong>Script/persona:</strong> The AI's opening line, conversation flow, and goal (collect payment commitment, book appointment, qualify lead)</li>
<li><strong>Voice profile:</strong> Male/female, language, dialect, emotion profile (warm/neutral/firm)</li>
<li><strong>Handling rules:</strong> What to do if the customer says no, asks for a callback, or uses specific phrases</li>
<li><strong>Transfer rules:</strong> When and where to transfer to a human agent</li>
</ul>

<p>For standard use cases (collections reminder, sales lead qualification, appointment reminder), Agni provides pre-built agent templates that can be customized in under 30 minutes.</p>

<h2>Step 3: Configure Compliance Settings</h2>

<p>This step is non-negotiable for any Indian business. Agni's compliance configuration panel sets:</p>

<h3>Call Window</h3>
<p>Default: 8:00 AM – 7:00 PM IST. This window is enforced at the infrastructure level — campaigns cannot be started outside this window, and calls scheduled to cross the 7 PM boundary are automatically held until 8 AM the next day.</p>

<h3>Maximum Daily Contact Attempts per Number</h3>
<p>Default: 2 attempts per number per day. Configurable up to 3 (RBI market practice). Once the daily limit is hit, the number is held until the next call window opens.</p>

<h3>Maximum Total Campaign Attempts</h3>
<p>Configure the total number of contact attempts across the campaign lifecycle (e.g., 6 total attempts over 3 days before marking as non-contactable).</p>

<h3>DPDP Consent Disclosure</h3>
<p>Select your disclosure template. Every call opens with the configured disclosure text in the customer's detected language. Consent acknowledgment is recorded automatically.</p>

<h2>Step 4: Configure Retry Logic</h2>

<p>Retry logic determines what happens when a call doesn't reach a human:</p>

<table>
<thead><tr><th>Outcome</th><th>Default Retry Behavior</th><th>Configurable?</th></tr></thead>
<tbody>
<tr><td>No answer</td><td>Retry after 2 hours in same call window</td><td>Yes (delay, max retries)</td></tr>
<tr><td>Voicemail / AMD detected</td><td>Retry next day at different time</td><td>Yes</td></tr>
<tr><td>Busy signal</td><td>Retry after 30 minutes</td><td>Yes</td></tr>
<tr><td>Switched off</td><td>Retry next day</td><td>Yes</td></tr>
<tr><td>DNC requested by customer</td><td>No retry — permanent DNC flag</td><td>No (compliance-locked)</td></tr>
<tr><td>Callback requested</td><td>Schedule for requested time</td><td>N/A — customer-specified</td></tr>
</tbody>
</table>

<p>Intelligent retry scheduling also considers time-of-day patterns: if a customer consistently doesn't answer in the morning, Agni shifts their retry window to afternoon automatically after 2 failed morning attempts.</p>

<h2>Step 5: Schedule and Launch</h2>

<p>Once configured, set your campaign start time and launch. You can schedule campaigns to start immediately or at a specific future date/time. For large campaigns (100,000+ records), Agni's infrastructure scales automatically — no prior notice or capacity planning needed.</p>

<h3>Soft Launch Recommendation</h3>
<p>For new campaigns or new scripts, we recommend a soft launch: start with 5–10% of your contact list, monitor the first 500–1,000 calls in the live analytics dashboard, review a sample of call recordings, and make any script adjustments before launching the full campaign. This saves significant rework if the script needs tuning.</p>

<h2>Step 6: Monitor in Real Time</h2>

<p>The Agni campaign dashboard shows live metrics during active campaigns:</p>
<ul>
<li>Calls dialed / answered / completed in real time</li>
<li>Outcome distribution (promise, callback, no answer, DNC, transfer)</li>
<li>Sentiment distribution across completed calls</li>
<li>Language distribution — what languages are your customers actually speaking?</li>
<li>Live call log — individual call outcomes as they complete</li>
</ul>

<blockquote>"We ran our first 5,000-call campaign on Agni with zero ops overhead on launch day. The dashboard gave us everything we needed to monitor in real time from a single screen." — Growth Lead, D2C Brand (Gurugram)</blockquote>

<h2>Step 7: Post-Campaign Analysis</h2>

<p>After campaign completion, Agni generates a campaign summary report: total contacts reached, outcome breakdown, sentiment summary, language breakdown, and cost summary. Export to CSV or sync to your BI tool via webhook.</p>

<h2>Ready to get started?</h2>
<p>Launch your first outbound campaign today at <a href="https://app.ravan.ai">app.ravan.ai</a>. Full campaign configuration documentation at <a href="https://docs.ravan.ai">docs.ravan.ai</a>. Questions? Write to <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-gohighlevel-integration-crm",
    title: "Agni + GoHighLevel Integration: Automate Your CRM Workflows",
    excerpt:
      "Connect Agni to GoHighLevel and your outbound calls, appointment bookings, and contact updates happen automatically — no manual data entry, no missed follow-ups.",
    category: "Integrations",
    author: "ananya",
    date: "2025-05-23",
    readTime: "7 min read",
    image: "photo-1556155092-490a1ba16284",
    tags: ["GoHighLevel", "CRM", "Integration", "Webhooks", "Automation"],
    featured: false,
    seoTitle:
      "Agni + GoHighLevel Integration — Automate CRM and Voice AI Workflows | Agni India",
    seoDesc:
      "How to connect Agni voice AI with GoHighLevel CRM. Automate contact sync, appointment booking, opportunity updates, and call outcomes via GHL webhooks.",
    content: `
<p>GoHighLevel (GHL) is the CRM and marketing automation platform of choice for thousands of Indian agencies, consultants, and SME businesses. Agni's native GoHighLevel integration means your voice AI calls and your CRM data stay in sync automatically — no manual entry, no data gaps, no missed follow-up triggers.</p>

<h2>What the Integration Enables</h2>

<p>The Agni–GoHighLevel integration creates a two-way data flow:</p>

<ul>
<li><strong>GHL → Agni:</strong> Trigger outbound calls directly from GHL workflows. When a contact hits a specific stage in a pipeline, Agni automatically calls them.</li>
<li><strong>Agni → GHL:</strong> After each call, Agni writes the call outcome, transcript summary, sentiment score, and any data captured (appointment date, payment promise, etc.) directly back to the GHL contact record.</li>
</ul>

<div class="blog-callout"><p><strong>No middleware needed:</strong> The Agni–GHL integration is native — no Zapier, no Make, no custom code required. Configure it in the Agni integrations dashboard in under 15 minutes.</p></div>

<h2>Use Case 1: Automated Lead Follow-Up</h2>

<p><strong>The workflow:</strong></p>
<ol>
<li>Lead submits a form on your website → added to GHL as a new contact</li>
<li>GHL workflow trigger fires → sends contact data to Agni via webhook</li>
<li>Agni calls the lead within 5 minutes, in their detected language, with your configured qualification script</li>
<li>Call outcome (interested / not interested / callback requested) is written back to GHL</li>
<li>GHL workflow continues: if interested → move to "Qualified" pipeline stage → assign to sales rep; if callback → schedule follow-up task</li>
</ol>

<p>This entire sequence is automated. The sales rep only gets involved when a lead is already qualified and warm.</p>

<h2>Use Case 2: Appointment Booking</h2>

<p>Agni can book appointments directly into GHL Calendars during a call:</p>

<ol>
<li>Agni asks the customer for their preferred appointment time</li>
<li>Agni checks GHL Calendar availability in real time</li>
<li>Agni confirms an available slot with the customer</li>
<li>Appointment is created in GHL Calendar with the contact linked</li>
<li>GHL sends confirmation SMS/email automatically</li>
</ol>

<p>No human involvement. No calendar link sent and hoped to be clicked. Appointments are booked in the conversation, confirmed in the conversation, and in the calendar before the call ends.</p>

<h2>Use Case 3: Collections / Payment Follow-Up</h2>

<p>For businesses using GHL to manage receivables or subscription billing:</p>
<ul>
<li>GHL identifies contacts with overdue payments → triggers Agni campaign</li>
<li>Agni calls with a payment reminder, captures promise date</li>
<li>Promise date written back to GHL custom field</li>
<li>GHL workflow: if promise date passes without payment update → triggers Agni follow-up call automatically</li>
</ul>

<h2>Use Case 4: Post-Service Follow-Up</h2>

<p>After a service is delivered — order fulfilled, appointment completed, course session held — GHL triggers Agni to call the customer for feedback:</p>
<ul>
<li>Agni conducts a 60-second satisfaction check</li>
<li>Sentiment score and NPS captured</li>
<li>Written to GHL contact record</li>
<li>If negative sentiment detected → GHL escalation workflow triggered (alert to manager, create support ticket)</li>
</ul>

<h2>Setting Up the Integration</h2>

<p>Configuration steps:</p>
<ol>
<li>In the Agni dashboard → Integrations → GoHighLevel → Connect</li>
<li>Authorize with your GHL account (OAuth)</li>
<li>Configure field mapping: which GHL contact fields map to Agni call variables</li>
<li>Configure outcome writing: which GHL fields receive Agni's post-call data</li>
<li>In GHL, create your workflow triggers using the Agni webhook action</li>
</ol>

<p>Full configuration documentation with screenshots is available at <a href="https://docs.ravan.ai">docs.ravan.ai</a>.</p>

<h2>What Gets Written Back to GHL After Every Call</h2>

<table>
<thead><tr><th>Agni Output</th><th>GHL Destination</th></tr></thead>
<tbody>
<tr><td>Call outcome (e.g., "Payment Promised")</td><td>Custom field + pipeline stage trigger</td></tr>
<tr><td>Call summary (2–4 sentences)</td><td>Contact notes / activity log</td></tr>
<tr><td>Sentiment score</td><td>Custom field (numeric)</td></tr>
<tr><td>Appointment booked</td><td>GHL Calendar event + task</td></tr>
<tr><td>DNC flag</td><td>Contact tag "DNC" + workflow pause</td></tr>
<tr><td>Recording link</td><td>Contact note (URL)</td></tr>
</tbody>
</table>

<blockquote>"We replaced a manual follow-up team of 6 people with Agni + GoHighLevel. Every lead gets called within 5 minutes, every outcome goes straight into the CRM, and our reps only talk to people who are actually ready to buy." — Agency Owner, Bengaluru</blockquote>

<h2>Ready to get started?</h2>
<p>Connect Agni to GoHighLevel today. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a> for a setup walkthrough.</p>
    `,
  },

  {
    slug: "dpdp-consent-built-into-every-call",
    title:
      "DPDP Act Compliance Built Into Every Call: How Agni Handles Consent",
    excerpt:
      "India's DPDP Act requires explicit consent before processing customer voice data. Here's how Agni captures, records, and manages consent automatically — including the 60-day consent window and do-not-call enforcement.",
    category: "Compliance",
    author: "ananya",
    date: "2025-05-26",
    readTime: "8 min read",
    image: "photo-1450101499163-c8848c66ca85",
    tags: ["DPDP", "Consent", "Compliance", "DNC", "Privacy"],
    featured: false,
    seoTitle:
      "DPDP Act Consent Compliance in Agni Voice AI — Automatic Capture and Management | Agni India",
    seoDesc:
      "How Agni handles DPDP Act consent automatically on every call: disclosure, capture, 60-day window, withdrawal, and DNC enforcement for Indian voice AI.",
    content: `
<p>India's Digital Personal Data Protection Act 2023 (DPDP Act) fundamentally changed the legal basis for collecting and processing customer data — including voice data from AI calls. For any business using voice AI to contact customers, compliance is not a checkbox to tick at deployment: it's an ongoing operational requirement that must be enforced on every single call.</p>

<p>Agni's consent management is built into the infrastructure layer — not bolted on as an optional feature. Here's exactly how it works.</p>

<h2>What the DPDP Act Requires</h2>

<p>The DPDP Act requires that personal data — which explicitly includes voice recordings and transcripts — can only be collected and processed with the individual's <strong>free, specific, informed, and unambiguous consent</strong>. For an outbound voice AI call, this means:</p>

<ul>
<li>The customer must be told who is calling and why</li>
<li>The customer must be told that the call is being recorded</li>
<li>The customer must be told how the data will be used</li>
<li>The customer must actively acknowledge consent — not merely fail to object</li>
<li>The consent event must be recorded with a timestamp</li>
</ul>

<p>"Implied consent" — the assumption that a customer consents because they answered the phone — is not valid under DPDP. Positive consent signal is required.</p>

<h2>Agni's Consent Disclosure: What the Customer Hears</h2>

<p>Every Agni call opens with a configurable consent disclosure. A standard DPDP-compliant disclosure in Hindi sounds like:</p>

<blockquote>"Namaste [Name]. Main [Company Name] ki taraf se bol raha hoon. Yeh call aapkI [EMI / policy / account] ke baare mein hai. Yeh call compliance ke liye record ki ja rahi hai. Aapki baat karna continue karne ka matlab hai ki aap is recording ke liye consent de rahe hain. Kya aap continue karna chahte hain?"</blockquote>

<p>The disclosure is automatically rendered in the customer's detected language — Hindi, Tamil, Marathi, or any other configured language. A customer who responds in Tamil receives the disclosure in Tamil, not Hindi.</p>

<div class="blog-callout"><p><strong>Positive consent signal required:</strong> Agni treats the customer's first substantive response after the disclosure as the consent event. The timestamp and audio of this response are stored as the consent record. If the customer says nothing (silent answer), the call terminates — silence is not consent.</p></div>

<h2>The 60-Day Consent Window</h2>

<p>Under DPDP guidelines, consent captured in one interaction is valid for a defined period — Agni's default is 60 days — for the same data processing purpose. This means:</p>

<ul>
<li>A customer who gave consent for collections-related data processing on March 1 does not need to be re-disclosed on March 15 for the same campaign purpose</li>
<li>If 60 days pass without a new consent capture, the next call re-triggers the full disclosure</li>
<li>A new purpose (e.g., moving from collections to a marketing campaign) requires fresh consent, regardless of the window</li>
</ul>

<p>The consent window is configurable in the Agni compliance settings — businesses with stricter internal policies can set a shorter window (e.g., 30 days).</p>

<h2>Consent Withdrawal: Immediate and Permanent</h2>

<p>The DPDP Act gives customers the right to withdraw consent at any time. In an Agni call, this right is triggered by any clear withdrawal signal — "main consent nahi deta," "please don't call me again," "mujhe call mat karo," or any equivalent phrase in any supported language.</p>

<p>When Agni detects a consent withdrawal:</p>
<ol>
<li>The call is ended professionally and respectfully</li>
<li>The phone number is flagged as DNC (Do Not Call) in the Agni system immediately</li>
<li>The number is suppressed from all future campaign dials — no human intervention required</li>
<li>The withdrawal event is logged with timestamp and audio clip as a compliance record</li>
<li>If CRM integration is configured, the DNC status is written to the CRM contact record</li>
</ol>

<h2>Do-Not-Call Registry Compliance</h2>

<p>Beyond individual consent withdrawal, Agni also manages:</p>

<ul>
<li><strong>TRAI NDNC compliance:</strong> Phone numbers on the national DND registry are automatically suppressed before any commercial campaign</li>
<li><strong>Internal DNC list:</strong> Your organization's own DNC list (from previous opt-outs, legal holds, or compliance requirements) can be uploaded and is enforced at the infrastructure level</li>
<li><strong>Campaign-level DNC:</strong> Numbers that have received the maximum number of contact attempts are automatically suppressed for new campaigns of the same type</li>
</ul>

<h2>Consent Audit Trail</h2>

<p>Every consent event in Agni produces a tamper-evident audit record containing:</p>
<ul>
<li>Phone number and customer ID</li>
<li>Timestamp of consent capture (ISO 8601 format, IST)</li>
<li>Audio clip of the consent event (customer's first substantive response)</li>
<li>Transcript of the consent disclosure and customer response</li>
<li>Call recording reference ID</li>
<li>Consent expiry date (based on configured window)</li>
</ul>

<p>These records are retained for 2 years on India-based infrastructure and are accessible for regulatory audit within 48 hours of request. This satisfies both DPDP audit trail requirements and RBI recording retention requirements for BFSI deployments.</p>

<blockquote>"During an RBI audit, we were asked to produce consent records for 200 specific calls across a 12-month period. We pulled all 200 records with timestamps and audio clips in under an hour. The auditors were visibly surprised." — Head of Compliance, NBFC (Mumbai)</blockquote>

<h2>Consent for Different Use Cases</h2>

<p>Consent configuration varies by campaign purpose:</p>

<table>
<thead><tr><th>Use Case</th><th>Consent Requirement</th><th>Agni Handling</th></tr></thead>
<tbody>
<tr><td>Collections (BFSI)</td><td>DPDP + RBI FPC</td><td>Full disclosure + positive acknowledgment + 2-year recording</td></tr>
<tr><td>Marketing/sales</td><td>DPDP + TRAI</td><td>Full disclosure + NDNC scrubbing pre-call</td></tr>
<tr><td>Transactional (OTP, delivery)</td><td>Lighter DPDP burden</td><td>Purpose disclosure at open, recording consent</td></tr>
<tr><td>Customer survey</td><td>DPDP</td><td>Purpose disclosure + voluntary participation flag</td></tr>
</tbody>
</table>

<h2>Ready to get started?</h2>
<p>DPDP consent management is built into every Agni plan at no extra cost. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or contact our compliance team at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "india-only-servers-data-residency-bfsi-voice-ai",
    title: "India-Only Servers: Why Data Residency Matters for BFSI Voice AI",
    excerpt:
      "Routing Indian customer voice data through US servers isn't just a compliance risk — under the DPDP Act and RBI guidelines, it's a structural violation. Here's what data residency means for BFSI voice AI.",
    category: "Compliance",
    author: "rahul",
    date: "2025-05-29",
    readTime: "8 min read",
    image: "photo-1558494949-ef010cbdcc31",
    tags: [
      "Data Residency",
      "BFSI",
      "DPDP",
      "RBI",
      "Compliance",
      "Infrastructure",
    ],
    featured: false,
    seoTitle:
      "India-Only Servers for BFSI Voice AI — Data Residency and DPDP Compliance | Agni India",
    seoDesc:
      "Why data residency on India-only servers is mandatory for BFSI voice AI under DPDP Act and RBI guidelines. How Agni ensures 100% India-hosted data processing.",
    content: `
<p>When an Indian bank customer calls a voice AI system, their voice — a biometric — is transmitted across a network, processed by an AI model, and stored as a recording and transcript. Where all of that happens matters enormously. For BFSI companies in India, it matters legally, regulatorily, and practically.</p>

<p>The answer, under Indian law, is unambiguous: <strong>it must all happen in India.</strong></p>

<h2>The Legal Framework</h2>

<h3>DPDP Act 2023</h3>
<p>India's Digital Personal Data Protection Act establishes that personal data of Indian residents must be processed in accordance with Indian law — and gives the Central Government authority to restrict cross-border data transfers. Voice recordings and biometric voice data are explicitly personal data under DPDP.</p>

<p>Practically, sending Indian customer voice data to servers in the US or EU for processing creates a cross-border data transfer that requires:</p>
<ul>
<li>Either a government-notified adequacy determination for the destination country (none exist yet)</li>
<li>Or standard contractual clauses approved by the Data Protection Board</li>
<li>Or explicit customer consent for the specific cross-border transfer — separate from general processing consent</li>
</ul>

<p>For a voice AI making thousands of calls per day, obtaining specific cross-border transfer consent on each call is operationally impossible. The practical requirement is data residency in India.</p>

<h3>RBI Guidelines for Financial Data</h3>
<p>The Reserve Bank of India's 2018 circular on storage of payment system data explicitly requires that payment-related data be stored only within India. For NBFC and bank voice AI deployments where calls involve payment data — EMI amounts, account balances, transaction details — this RBI requirement sits on top of DPDP and applies independently.</p>

<h3>IRDAI Guidelines for Insurance</h3>
<p>The Insurance Regulatory and Development Authority of India has similar data localisation requirements for insurance-related data. Insurers and insurance distributors using voice AI to discuss policy details must ensure that conversation data stays in India.</p>

<div class="blog-callout"><p><strong>The compliance stack:</strong> For a typical BFSI voice AI deployment, three independent regulatory requirements — DPDP, RBI, and IRDAI (for insurance) — all point to the same requirement: India-only data processing and storage.</p></div>

<h2>The Technical Reality of "India Servers"</h2>

<p>A voice AI call involves multiple data processing steps, each of which must happen in India:</p>

<ol>
<li><strong>Telephony ingestion:</strong> The phone call audio is received by a server</li>
<li><strong>STT processing:</strong> Audio is transcribed to text</li>
<li><strong>LLM inference:</strong> Text is processed to generate a response</li>
<li><strong>TTS synthesis:</strong> Response text is converted to audio</li>
<li><strong>Recording storage:</strong> Call audio is stored</li>
<li><strong>Transcript storage:</strong> Text transcript is stored</li>
<li><strong>Analytics processing:</strong> Sentiment, outcome classification are computed</li>
</ol>

<p>For data residency to be genuine, all seven steps must occur on India-based infrastructure. A platform that hosts its telephony in India but routes LLM inference through US servers has not achieved data residency — step 3 creates a cross-border transfer.</p>

<p>This is the hidden compliance gap in many "India-available" global platforms: they accept calls in India but send the audio or transcript to their primary compute region (US, EU) for AI processing.</p>

<h2>Global Platforms and the Residency Gap</h2>

<p>Major global voice AI platforms — Retell AI, Vapi, Bland, ElevenLabs — are built on US-based infrastructure. Their LLM inference happens on US cloud providers (AWS us-east, Azure East US). Their recording storage is US-based by default.</p>

<p>Plugging one of these platforms into an Indian BFSI deployment creates a structural compliance violation: every call processes Indian customer biometric data on US servers without the legal basis required under DPDP.</p>

<p>This isn't a theoretical risk. DPDP enforcement is expected to begin in earnest in 2025, and BFSI companies — given the sensitivity of their data and their existing regulatory scrutiny — are expected to be priority enforcement targets.</p>

<h2>The Latency Dividend</h2>

<p>Beyond compliance, India-hosted infrastructure provides a material performance advantage. Round-trip latency from an Indian mobile network to a US server and back adds 80–200ms per query — on top of AI processing time. For a voice AI targeting sub-500ms total response time, that round trip consumes 20–40% of the entire latency budget just in network transit.</p>

<p>India-hosted infrastructure eliminates this. STT, LLM, and TTS all happen in the same Indian data centre — round-trip network overhead is under 5ms. The result is noticeably more natural conversation cadence.</p>

<blockquote>"Our CTO asked a simple question before we signed: 'Where does the voice data go?' The answer from every global platform was 'US.' The answer from Agni was 'It never leaves India.' That ended the evaluation." — CTO, BFSI Fintech (Mumbai)</blockquote>

<h2>Agni's Infrastructure</h2>

<p>Agni processes all data on ISO 27001-certified Indian data centres:</p>
<ul>
<li>Telephony ingestion: Mumbai (primary), Delhi (secondary)</li>
<li>AI compute (STT, LLM, TTS): Mumbai region</li>
<li>Recording and transcript storage: Mumbai region, encrypted at rest</li>
<li>Analytics and reporting: India-only</li>
</ul>

<p>No call audio, transcript, or customer data transits outside Indian jurisdiction at any point in the processing pipeline. This is verifiable through Agni's data processing agreement (DPA), which specifies India-only processing as a contractual guarantee.</p>

<h2>What Data Residency Compliance Requires from You</h2>

<p>To claim DPDP data residency compliance, your deployment needs:</p>
<ol>
<li>An AI platform with documented India-only processing (contractually guaranteed)</li>
<li>A signed Data Processing Agreement specifying India residency</li>
<li>Audit logs showing data never left India (Agni provides these)</li>
<li>Incident response procedures for any breach (Agni's DPA includes breach notification SLAs)</li>
</ol>

<h2>Ready to get started?</h2>
<p>Get Agni's Data Processing Agreement and infrastructure documentation for your compliance team. Contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a> or start at <a href="https://app.ravan.ai">app.ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-vs-bolna-indian-voice-ai-2025",
    title: "Agni vs Bolna: Which Indian Voice AI Platform Is Right for You?",
    excerpt:
      "Both Agni and Bolna are genuinely India-first voice AI platforms. Here's an honest comparison on language depth, compliance tooling, pricing, and which use cases each handles best.",
    category: "Comparison",
    author: "priya",
    date: "2025-06-01",
    readTime: "8 min read",
    image: "photo-1516321318423-f06f85e504b3",
    tags: ["Comparison", "Bolna", "Voice AI", "India", "Pricing"],
    featured: false,
    seoTitle:
      "Agni vs Bolna AI 2025 — Honest Indian Voice AI Platform Comparison | Agni India",
    seoDesc:
      "Detailed honest comparison of Agni and Bolna for Indian businesses. Language coverage, DPDP compliance, pricing, use case fit, and latency compared.",
    content: `
<p>India's voice AI market has matured enough to have genuine options — and two of the most serious are <strong>Agni by Ravan.ai</strong> and <strong>Bolna</strong>. If you're evaluating platforms for your Indian business, you've likely encountered both. This comparison aims to be genuinely useful — which means being honest about where each platform is stronger.</p>

<div class="blog-callout"><p><strong>Disclosure:</strong> This comparison is written by the Agni team. We've made every effort to represent Bolna's capabilities accurately based on their public documentation and available information. Verify independently before making a decision.</p></div>

<h2>Company Background</h2>

<p><strong>Agni (Ravan.ai):</strong> Built specifically for Indian business voice AI deployments. Deep focus on regulated industries (BFSI, insurance), compliance tooling, and Indian language fidelity. Infrastructure is 100% India-hosted.</p>

<p><strong>Bolna:</strong> India-focused voice AI platform with a developer-first philosophy. Strong API coverage and flexibility. Growing enterprise customer base.</p>

<h2>Language Coverage and Quality</h2>

<p><strong>Agni:</strong> 10+ Indian languages with native code-switching (Hinglish handled as a first-class language, not a translation). Dialect-aware within major languages: Mumbai Hindi, Delhi Hindi, and Lucknow Hindi are acoustically distinct in the model. Regional dialect training includes data from Tier-2 cities within each language zone.</p>

<p><strong>Bolna:</strong> 10 Indian languages with solid coverage. Strong Hindi and metro Hinglish. Public documentation does not detail dialect granularity within regional languages.</p>

<p><strong>Edge: Agni</strong> for Tier-2 city deployments and dialect depth. Comparable for core language coverage.</p>

<h2>Compliance and Regulatory Tooling</h2>

<p><strong>Agni:</strong> DPDP Act consent management built in (disclosure template, positive consent capture, 60-day window, withdrawal/DNC enforcement). RBI Fair Practice Code enforcement at infrastructure level (call window, contact frequency limits, recording retention). India-only servers — contractually guaranteed, verifiable. TRAI NDNC scrubbing pre-campaign.</p>

<p><strong>Bolna:</strong> India-hosted infrastructure. Compliance features are in development or available via custom implementation per public documentation. Less prescriptive out-of-box compliance tooling for regulated industries.</p>

<p><strong>Edge: Agni</strong> — significantly stronger for BFSI, insurance, and healthcare where compliance is non-negotiable and regulatory risk is material.</p>

<h2>Pricing</h2>

<p><strong>Agni:</strong> Transparent tiered pricing. Starter: ₹2,999/mo at ₹9.5/min. Growth: ₹5,999/mo at ₹8.75/min. Scale: ₹12,999/mo at ₹8/min. Enterprise: ₹7/min with custom platform fee. All-in — voice, LLM, emotion engine, telephony included. No separate API keys needed.</p>

<p><strong>Bolna:</strong> Pricing varies; public information indicates competitive per-minute rates with platform fees. Comparable at volume for developer-centric deployments.</p>

<p><strong>Edge: Agni</strong> for pricing transparency and all-in bundling. <strong>Comparable</strong> at high volumes.</p>

<h2>Ease of Deployment</h2>

<p><strong>Agni:</strong> No-code campaign builder. Agent templates for common use cases. 7-day deployment timeline from signup to first live call. No engineering resources required from the customer. Managed onboarding for enterprise.</p>

<p><strong>Bolna:</strong> API-first with comprehensive developer documentation. Requires more technical setup. Better suited for teams who want to build custom voice products.</p>

<p><strong>Edge: Agni</strong> for business teams deploying without engineering. <strong>Bolna</strong> for developers building custom voice applications.</p>

<h2>Emotion and Voice Quality</h2>

<p><strong>Agni:</strong> Thunder Emotion model adds warmth, hesitation, and contextual emphasis. Emotion profile is configurable per campaign (warm/neutral/firm). Indian-specific prosodic training.</p>

<p><strong>Bolna:</strong> Natural voice output. Emotion quality details not prominently documented in public material.</p>

<p><strong>Edge: Agni</strong> for emotional naturalness in Indian customer conversations.</p>

<h2>Latency</h2>

<p>Both platforms claim sub-500ms response latency. Agni's India-only infrastructure provides a structural advantage: no cross-ocean routing overhead. In production, Agni averages 380–450ms end-to-end on Indian mobile networks.</p>

<h2>CRM and Integration Ecosystem</h2>

<p><strong>Agni:</strong> Native GoHighLevel integration. Salesforce, Zoho, Freshdesk, HubSpot via webhooks. Custom webhook for any endpoint. Post-call data delivery within 30 seconds of call completion.</p>

<p><strong>Bolna:</strong> Webhook support for custom integrations. Ecosystem is growing.</p>

<p><strong>Edge: Agni</strong> for out-of-box CRM integrations, particularly GoHighLevel.</p>

<h2>The Bottom Line</h2>

<table>
<thead><tr><th>Criterion</th><th>Agni</th><th>Bolna</th></tr></thead>
<tbody>
<tr><td>BFSI compliance</td><td>Built-in, strong</td><td>Developing</td></tr>
<tr><td>No-code deployment</td><td>Yes</td><td>Developer-first</td></tr>
<tr><td>Language depth</td><td>Dialect-aware</td><td>Solid coverage</td></tr>
<tr><td>Pricing transparency</td><td>Published, all-in</td><td>Varies</td></tr>
<tr><td>CRM integrations</td><td>Native GHL + webhooks</td><td>Webhook-based</td></tr>
<tr><td>Custom voice products</td><td>Possible</td><td>Stronger</td></tr>
</tbody>
</table>

<p><strong>Choose Agni if:</strong> You're in BFSI, insurance, healthcare, or any regulated sector. You want to deploy without engineering resources. You need DPDP compliance out of the box. You're deploying in Tier-2 cities.</p>

<p><strong>Consider Bolna if:</strong> You have a dedicated engineering team and want maximum API flexibility to build a custom voice product.</p>

<h2>Ready to get started?</h2>
<p>See Agni in action with a free demo. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-vs-retell-ai-indian-businesses",
    title:
      "Agni vs Retell AI: Why Indian Businesses Shouldn't Use US-Based Voice AI",
    excerpt:
      "Retell AI is a capable platform — for US businesses. For Indian deployments, the latency penalty, compliance gap, Hinglish weakness, and INR cost after conversion make it a poor fit.",
    category: "Comparison",
    author: "rahul",
    date: "2025-06-04",
    readTime: "7 min read",
    image: "photo-1451187580459-43490279c0fa",
    tags: [
      "Comparison",
      "Retell AI",
      "Voice AI",
      "Latency",
      "Compliance",
      "India",
    ],
    featured: false,
    seoTitle:
      "Agni vs Retell AI — Why Indian Businesses Need India-First Voice AI | Agni India",
    seoDesc:
      "Why Retell AI is not suited for Indian business deployments. Latency, DPDP compliance, Hinglish support, and cost compared to Agni India-first voice AI.",
    content: `
<p>Retell AI is one of the most technically polished voice AI platforms available globally. It has excellent documentation, a clean API, strong English voice quality, and a growing US enterprise customer base. None of that makes it the right choice for an Indian business.</p>

<p>This post explains precisely why — not to dismiss Retell, but to be specific about the four dimensions where the India-US mismatch creates real business problems.</p>

<h2>Problem 1: Latency That Breaks Conversations</h2>

<p>Retell AI processes calls on US-based infrastructure (AWS us-east). Every Indian mobile caller's audio makes a round trip to the US and back for processing. The physics of this are fixed: the speed of light imposes a minimum 120–140ms round-trip latency for US–India data traffic. Under real network conditions (shared undersea cables, packet buffering), it's typically 180–250ms.</p>

<p>Add Retell's AI processing time (STT + LLM + TTS), and total response latency for an Indian call is typically 700–900ms. This is above the 600ms threshold at which humans begin to perceive pauses as unnatural.</p>

<div class="blog-callout"><p><strong>The consequence:</strong> Calls with 700ms+ response latency have meaningfully higher abandonment rates. Indian mobile users — accustomed to sub-400ms human response times — perceive the lag as the AI "hanging" or the call quality being poor. They hang up. Your campaign completion rate suffers.</p></div>

<p><strong>Agni:</strong> India-hosted infrastructure. AI processing latency of 300–400ms. No cross-ocean transit. Total response latency: 380–450ms — firmly in the natural conversation range.</p>

<h2>Problem 2: DPDP Compliance Is Structurally Impossible</h2>

<p>India's DPDP Act requires that personal data of Indian residents — including voice recordings and transcripts — be processed in India (or subject to meeting cross-border transfer requirements that are currently unworkable at scale).</p>

<p>Retell AI processes all audio on US servers. Every call from an Indian customer to a Retell-powered voice AI creates a DPDP cross-border data transfer. There is no configuration option that keeps data in India on Retell's current infrastructure.</p>

<p>For regulated industries — BFSI (RBI guidelines), insurance (IRDAI), healthcare — this isn't merely a DPDP issue: it's a sector-specific data localisation violation on top of DPDP. The combined regulatory exposure is material.</p>

<p><strong>Agni:</strong> 100% India-hosted. No data leaves Indian jurisdiction. DPDP compliance is a contractual guarantee, not a best-effort claim.</p>

<h2>Problem 3: Hinglish Support Is Poor</h2>

<p>Retell AI is optimised for English — specifically American English. It supports "Indian English" as a language variant, but Indian English is not Hinglish. Hinglish — the natural code-switching between Hindi and English that 350 million urban Indians use daily — requires a model trained specifically on code-switched data.</p>

<p>A Retell AI agent handling a sentence like "Mera account ka balance check karna hai" will typically classify the utterance as Hindi (failing on "account" and "balance" as English lexical items) or as garbled English (failing on the Hindi grammar). Neither produces accurate transcription or intent classification.</p>

<p>For Indian outbound campaigns — collections, sales, insurance — where a majority of calls will involve Hinglish, this is a fundamental accuracy problem, not an edge case.</p>

<p><strong>Agni:</strong> Hinglish trained as a native language. Code-switching handled as expected behaviour, not as an error condition.</p>

<h2>Problem 4: The Real Cost in INR</h2>

<p>Retell AI's pricing is in USD. At the time of writing, Retell charges approximately $0.07–0.10 per minute. Converting to INR at ₹84/$:</p>

<ul>
<li>Retell base rate: ₹5.9–8.4/min</li>
<li>Plus telephony for India (Twilio or equivalent): ₹2–4/min</li>
<li>Plus LLM if not included: ₹2–6/min (depending on model)</li>
<li><strong>Total: ₹10–18/min</strong></li>
</ul>

<p>The telephony cost alone is significant: Retell doesn't include Indian telephony — you need a separate cloud telephony provider (Twilio, Exotel) and a separate SIP integration. Twilio's India call rates are ₹3–4/min, which Agni's bundled telephony handles for effectively ₹0 extra.</p>

<p><strong>Agni:</strong> ₹8–₹9.5/min all-in including telephony, STT, LLM, TTS. No currency risk, no separate vendor invoices.</p>

<h2>When Retell Makes Sense</h2>

<p>To be fair: if you're building a voice AI product <em>for US customers</em>, Retell is an excellent platform. Its documentation is excellent, its English voice quality is high, and its US infrastructure is appropriate for US deployments. The problems described above are specific to the India deployment context — not a reflection on Retell's product quality overall.</p>

<h2>Side-by-Side Summary</h2>

<table>
<thead><tr><th>Dimension</th><th>Retell AI</th><th>Agni</th></tr></thead>
<tbody>
<tr><td>Infrastructure</td><td>US-based</td><td>India-only</td></tr>
<tr><td>Response latency (India)</td><td>700–900ms</td><td>380–450ms</td></tr>
<tr><td>DPDP compliance</td><td>Not achievable</td><td>Built-in</td></tr>
<tr><td>Hinglish support</td><td>Minimal</td><td>Native</td></tr>
<tr><td>True all-in cost (India)</td><td>₹10–18/min</td><td>₹8–₹9.5/min</td></tr>
<tr><td>RBI call window enforcement</td><td>Not included</td><td>Infrastructure-level</td></tr>
</tbody>
</table>

<h2>Ready to get started?</h2>
<p>Get an India-first voice AI that's built for your market. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-vs-vapi-real-costs-stacked-api-keys",
    title: "Agni vs Vapi: Real Costs After Stacking API Keys",
    excerpt:
      "Vapi's $0.05/min looks attractive until you add Deepgram for STT, OpenAI for the LLM, ElevenLabs for voice, and Twilio for telephony. Here's what the real bill looks like.",
    category: "Comparison",
    author: "rahul",
    date: "2025-06-07",
    readTime: "7 min read",
    image: "photo-1579621970563-ebec7560ff3e",
    tags: ["Comparison", "Vapi", "Pricing", "API Costs", "Voice AI", "India"],
    featured: false,
    seoTitle:
      "Agni vs Vapi — Real Cost Comparison After Stacking API Keys for India | Agni India",
    seoDesc:
      "Vapi's stacked billing reality: Deepgram + OpenAI + ElevenLabs + Twilio vs Agni's all-in pricing. True cost comparison for Indian voice AI deployments.",
    content: `
<p>Vapi is one of the most popular developer tools in the voice AI space globally. Its appeal is real: an elegant API, support for swapping any STT/LLM/TTS provider, and a base infrastructure fee that looks attractively low. But for Indian businesses evaluating total cost of ownership, the stacked billing model has a way of producing a very different number from the headline rate.</p>

<p>Let's build the real Vapi bill for a typical Indian outbound deployment.</p>

<h2>How Vapi's Billing Works</h2>

<p>Vapi is an orchestration layer. It connects your STT provider, your LLM provider, your TTS provider, and your telephony provider — and charges for the orchestration itself. The component providers bill you separately. This means you need:</p>

<ol>
<li>A Vapi account (platform fee)</li>
<li>An STT provider API key (e.g., Deepgram, AssemblyAI)</li>
<li>An LLM API key (e.g., OpenAI GPT-4o, Anthropic Claude)</li>
<li>A TTS/voice provider API key (e.g., ElevenLabs, PlayHT)</li>
<li>A telephony provider (e.g., Twilio, Vonage) — separate SIP configuration</li>
</ol>

<p>The advantage is flexibility: you can mix and match providers. The disadvantage is that you're managing 4–5 vendor relationships, 4–5 billing accounts, and 4–5 failure points — and the total cost is the sum of all of them.</p>

<h2>Building the Real Vapi Bill for India</h2>

<p>Let's use a realistic Indian outbound deployment: 10,000 calls per month, 3 minutes average duration = 30,000 minutes per month.</p>

<h3>Vapi Platform Fee</h3>
<p>Vapi charges approximately $0.05/min for its orchestration layer (at the time of writing). Plus a monthly platform fee depending on plan. Estimate: $0.05 × 30,000 = $1,500/month in Vapi platform costs alone.</p>

<h3>STT: Deepgram Nova-2</h3>
<p>Deepgram Nova-2 at $0.0043/min: $0.0043 × 30,000 = $129/month. Note: Deepgram has limited training on Indian accent data, which affects accuracy for Hinglish and regional Indian English. You may need Nova-2 General, not the cheaper streaming tier.</p>

<h3>LLM: OpenAI GPT-4o</h3>
<p>GPT-4o pricing varies by token count. A typical voice AI call generates 500–1,500 tokens. At $5/1M input tokens and $15/1M output tokens, estimate $0.01–0.02 per call. For 10,000 calls: $100–200/month.</p>

<h3>TTS: ElevenLabs</h3>
<p>ElevenLabs professional tier: approximately $0.18 per 1,000 characters. A 3-minute call generates roughly 600–900 characters of TTS output. Per call: ~$0.14. For 10,000 calls: ~$1,400/month.</p>

<h3>Telephony: Twilio (India outbound)</h3>
<p>Twilio's outbound call rate to Indian mobiles: approximately $0.035–0.05/min. For 30,000 minutes: $1,050–1,500/month.</p>

<div class="blog-callout">
<p><strong>Total Vapi stack for 10,000 calls/month at 3 min average:</strong><br/>
Vapi orchestration: ~$1,500<br/>
Deepgram STT: ~$129<br/>
OpenAI LLM: ~$150<br/>
ElevenLabs TTS: ~$1,400<br/>
Twilio telephony: ~$1,275<br/>
<strong>Total: ~$4,454/month ≈ ₹3.74 lakh/month</strong><br/>
<strong>Effective per-minute rate: ~₹12.5/min</strong></p>
</div>

<h2>The Agni Bill for the Same Volume</h2>

<p>Agni Scale plan: ₹9,999/month platform fee + ₹4.5/min, all-in.</p>

<p>For 10,000 calls at 3 minutes average: 30,000 minutes × ₹4.5 + ₹9,999 = <strong>₹1,44,999/month</strong>.</p>

<p>Effective per-minute rate including platform fee: <strong>₹4.83/min</strong>.</p>

<p><strong>Monthly savings vs Vapi stack: ₹3.74 lakh – ₹1.45 lakh = ₹2.29 lakh/month. Annual: ₹27.5 lakh.</strong></p>

<h2>The Hidden Costs the Numbers Don't Show</h2>

<p>Beyond direct cost, the Vapi stack creates operational overhead that has real cost:</p>

<ul>
<li><strong>Engineering time:</strong> Integrating 4–5 providers, managing SIP configuration, debugging cross-provider issues — estimate 1–2 engineer-days per month in ongoing maintenance</li>
<li><strong>Compliance gaps:</strong> None of the Vapi stack components are India-hosted by default. Deepgram processes in US. OpenAI processes in US. ElevenLabs processes in US. Each creates a DPDP cross-border transfer violation for Indian customer data.</li>
<li><strong>Hinglish accuracy:</strong> No component in the standard Vapi stack is trained specifically on Indian code-switching. STT accuracy for Hinglish on Deepgram is measurably lower than Agni's purpose-trained Indian language models.</li>
<li><strong>Vendor risk:</strong> 5 separate vendors means 5 separate points of outage, API change, or pricing change</li>
</ul>

<h2>When Vapi Makes Sense</h2>

<p>Vapi's model is excellent for developers who need maximum control — running their own fine-tuned LLM, testing novel voice combinations, building a research prototype, or deploying in a market where the specific component mix matters. If you're a developer who wants to own every layer, Vapi is well-designed for that.</p>

<p>For an Indian business that wants to deploy outbound calls in Hinglish, needs DPDP compliance, and wants a predictable monthly bill, the flexibility tax is simply too high.</p>

<h2>Ready to get started?</h2>
<p>Get a single, transparent bill for your Indian voice AI. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or write to us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "agni-vs-sarvam-ai-language-vs-platform",
    title: "Agni vs SarvamAI: Language Coverage vs Production-Ready Platform",
    excerpt:
      "SarvamAI has built impressive Indian language models. But great STT is one component of a production voice AI system. Here's how the two compare end-to-end.",
    category: "Comparison",
    author: "priya",
    date: "2025-06-10",
    readTime: "7 min read",
    image: "photo-1526374965328-7f61d4dc18c5",
    tags: [
      "Comparison",
      "SarvamAI",
      "STT",
      "Indian Languages",
      "Voice AI",
      "India",
    ],
    featured: false,
    seoTitle:
      "Agni vs SarvamAI — Language Models vs Full Voice AI Platform | Agni India",
    seoDesc:
      "SarvamAI vs Agni comparison: Sarvam's Indian language STT and TTS models vs Agni's production-ready voice AI platform. What's the difference for Indian businesses?",
    content: `
<p>SarvamAI has done something genuinely impressive: built high-quality Indian language models — STT, TTS, and a capable LLM — trained specifically on Indian language data. Their Saaras (STT) and Bulbul (TTS) models represent meaningful advances in Indian language AI quality.</p>

<p>The question for an Indian business isn't whether SarvamAI's models are good. They are. The question is: <em>is a good model the same thing as a production-ready voice AI platform?</em> The answer is no — and the gap between the two is significant.</p>

<h2>What SarvamAI Is</h2>

<p>SarvamAI is fundamentally a <strong>model provider</strong>. They build and API-expose foundational AI models for Indian languages:</p>
<ul>
<li><strong>Saaras:</strong> Speech-to-text for 10+ Indian languages</li>
<li><strong>Bulbul:</strong> Text-to-speech for Indian languages</li>
<li><strong>Sarvam-2B:</strong> A language model fine-tuned on Indian data</li>
<li><strong>Translate/Transliterate APIs:</strong> Between Indian languages and scripts</li>
</ul>

<p>These are high-quality building blocks. But they are building blocks — not a complete voice AI system for business deployment.</p>

<h2>What a Production Voice AI Platform Requires</h2>

<p>To run an outbound voice AI campaign for, say, 10,000 NBFC collection calls, you need:</p>

<ol>
<li>Telephony infrastructure (dialing, call management, AMD)</li>
<li>STT (speech to text)</li>
<li>Conversation management (state, memory, context)</li>
<li>LLM inference (response generation)</li>
<li>TTS (text to voice)</li>
<li>Emotion/prosody layer</li>
<li>Compliance enforcement (call windows, DNC, consent capture)</li>
<li>Campaign management (CSV upload, scheduling, retry logic)</li>
<li>Post-call analytics (summaries, sentiment, webhook delivery)</li>
<li>CRM integration</li>
</ol>

<p>SarvamAI provides components 2 and 5 (STT and TTS), and partially provides component 4. Everything else requires you to build it, integrate it, or source it elsewhere.</p>

<div class="blog-callout"><p><strong>The integration cost:</strong> Assembling a production voice AI platform from SarvamAI models plus separate telephony, orchestration, compliance, and analytics components typically requires 2–4 months of engineering time and ongoing maintenance. This is before the first customer call is made.</p></div>

<h2>Language Coverage: An Honest Assessment</h2>

<p>SarvamAI's language model training data is high quality and genuinely India-focused. Their Saaras STT models are competitive with the best available for Indian languages in controlled testing environments.</p>

<p>Agni's STT models were also trained on Indian language data — with specific emphasis on real-world Indian call recordings, which differ significantly from clean read-speech data. The key difference is the training context: Agni's models are optimized for the noisy, variable, code-switching conditions of real outbound calls, not for clean audio benchmarks.</p>

<p>For most Indian business deployments, both are viable. The language quality gap is less important than the platform completeness gap.</p>

<h2>The Compliance Gap</h2>

<p>SarvamAI's APIs are AI model APIs — they don't include compliance tooling. Using SarvamAI's STT/TTS in a production voice AI system doesn't give you:</p>
<ul>
<li>DPDP consent capture and management</li>
<li>RBI call window enforcement</li>
<li>DNC registry management</li>
<li>TRAI NDNC scrubbing</li>
<li>2-year recording retention with tamper-evidence</li>
</ul>

<p>All of these must be built separately by your engineering team. For regulated industries like BFSI, this is significant compliance engineering before you've delivered a single compliant call.</p>

<h2>Pricing Comparison</h2>

<p><strong>SarvamAI model API costs</strong> (approximate, based on public pricing):</p>
<ul>
<li>Saaras STT: ~$0.007/min</li>
<li>Bulbul TTS: ~₹0.50 per 1,000 characters</li>
<li>LLM inference: variable</li>
</ul>

<p>Plus you must add telephony (~₹3–4/min via Exotel or equivalent), orchestration, compliance tooling development, and ongoing engineering maintenance.</p>

<p><strong>Agni all-in:</strong> ₹8–₹9.5/min depending on plan, covering all components.</p>

<p>For businesses without dedicated AI engineering teams, SarvamAI's model costs plus the engineering and infrastructure required to build around them typically exceed Agni's all-in pricing at any reasonable scale.</p>

<h2>When SarvamAI Makes Sense</h2>

<p>SarvamAI is an excellent choice if:</p>
<ul>
<li>You have a large AI/ML engineering team and want to build your own voice AI stack</li>
<li>You're building a product for resale and need the foundational model layer</li>
<li>You need STT/TTS components that you want to integrate into an existing voice platform</li>
<li>You're doing research or building language-model experiments</li>
</ul>

<h2>When Agni Makes Sense</h2>

<p>Agni is the right choice if:</p>
<ul>
<li>You want to deploy outbound voice campaigns without an engineering team</li>
<li>You need compliance (DPDP, RBI, IRDAI) built in from day one</li>
<li>You need CRM integration, campaign analytics, and real-time dashboards</li>
<li>You want a single vendor, a single bill, and a clear support contract</li>
</ul>

<table>
<thead><tr><th>Dimension</th><th>SarvamAI</th><th>Agni</th></tr></thead>
<tbody>
<tr><td>What it is</td><td>Model API provider</td><td>Complete voice AI platform</td></tr>
<tr><td>Engineering required</td><td>Significant (months)</td><td>Minimal (days)</td></tr>
<tr><td>DPDP compliance</td><td>Build it yourself</td><td>Built-in</td></tr>
<tr><td>Campaign management</td><td>Build it yourself</td><td>Included</td></tr>
<tr><td>CRM integration</td><td>Build it yourself</td><td>Native (GHL, Salesforce, Zoho)</td></tr>
<tr><td>Ideal for</td><td>AI engineering teams</td><td>Business deployments</td></tr>
</tbody>
</table>

<h2>Ready to get started?</h2>
<p>Skip the engineering sprint. Deploy production-ready Indian voice AI on Agni in 7 days. Start at <a href="https://app.ravan.ai">app.ravan.ai</a> or write to <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },

  {
    slug: "voice-ai-india-complete-platform-comparison-2025",
    title: "Voice AI for Indian Business: Complete Platform Comparison 2025",
    excerpt:
      "Agni, Bolna, Retell, Vapi, SarvamAI, and human agents — everything compared in one place. Which platform is actually right for your Indian business use case?",
    category: "Comparison",
    author: "ananya",
    date: "2025-06-13",
    readTime: "10 min read",
    image: "photo-1460925895917-afdab827c52f",
    tags: [
      "Comparison",
      "Voice AI",
      "India",
      "Bolna",
      "Retell AI",
      "Vapi",
      "SarvamAI",
      "Platform",
    ],
    featured: true,
    seoTitle:
      "Voice AI Platform Comparison India 2025 — Agni vs Bolna vs Retell vs Vapi vs Sarvam | Agni India",
    seoDesc:
      "Complete comparison of Indian voice AI platforms for 2025: Agni, Bolna, Retell, Vapi, SarvamAI. Pricing, compliance, language support, latency, and use case fit.",
    content: `
<p>The Indian voice AI market in 2025 has more options than ever — and more confusion about which option is right for which business. This guide compares every major platform available to Indian businesses: Agni, Bolna, Retell AI, Vapi, and SarvamAI, plus the baseline of human agents.</p>

<p>We cover the dimensions that actually matter for Indian business deployments: language support, compliance, true all-in pricing, latency, and deployment speed.</p>

<div class="blog-callout"><p><strong>Who this guide is for:</strong> Business leaders, ops teams, and CTOs at Indian companies evaluating voice AI for outbound campaigns, inbound support, or customer engagement. Written by the Agni team — disclosures where relevant.</p></div>

<h2>The Platforms</h2>

<h3>Agni (Ravan.ai)</h3>
<p>India-built, India-hosted voice AI platform. Full-stack: telephony, STT, LLM, TTS, compliance, campaign management, analytics. No-code deployment. Pricing: ₹2,999–12,999/month + ₹8–₹9.5/min all-in.</p>

<h3>Bolna</h3>
<p>India-focused, developer-first voice AI platform. API-centric. Strong Indian language coverage. Growing enterprise customer base. Pricing varies; competitive at volume.</p>

<h3>Retell AI</h3>
<p>US-based platform with strong English voice quality. India available but not India-optimised. No DPDP compliance. Pricing in USD (~$0.07–0.10/min base, plus telephony and LLM).</p>

<h3>Vapi</h3>
<p>US-based orchestration layer. Highly flexible, developer-focused. Requires separate STT, LLM, TTS, and telephony providers. True India all-in cost: ₹10–18/min. No DPDP compliance.</p>

<h3>SarvamAI</h3>
<p>Indian AI research company. Excellent Indian language models (Saaras STT, Bulbul TTS). Model API provider, not a complete platform. Requires significant engineering to build a production system around.</p>

<h3>Human Agents (India)</h3>
<p>Baseline for comparison. Fully loaded cost: ₹18–24/min. 8AM–7PM operation, language limitations, compliance variability, attrition risk.</p>

<h2>The Master Comparison Matrix</h2>

<table>
<thead>
<tr>
<th>Dimension</th>
<th>Agni</th>
<th>Bolna</th>
<th>Retell AI</th>
<th>Vapi</th>
<th>SarvamAI</th>
<th>Human</th>
</tr>
</thead>
<tbody>
<tr>
<td><strong>India data residency</strong></td>
<td>Yes (guaranteed)</td>
<td>Yes</td>
<td>No (US)</td>
<td>No (US)</td>
<td>India API</td>
<td>Yes</td>
</tr>
<tr>
<td><strong>DPDP compliance built-in</strong></td>
<td>Yes</td>
<td>Partial</td>
<td>No</td>
<td>No</td>
<td>No</td>
<td>Variable</td>
</tr>
<tr>
<td><strong>RBI call window enforcement</strong></td>
<td>Infrastructure-level</td>
<td>Partial</td>
<td>No</td>
<td>No</td>
<td>N/A</td>
<td>Variable</td>
</tr>
<tr>
<td><strong>Hinglish support</strong></td>
<td>Native</td>
<td>Good</td>
<td>Poor</td>
<td>Poor (STT-dependent)</td>
<td>Good (models only)</td>
<td>Variable</td>
</tr>
<tr>
<td><strong>Indian languages</strong></td>
<td>10+ (dialect-aware)</td>
<td>10+</td>
<td>Limited</td>
<td>STT-dependent</td>
<td>10+ (models only)</td>
<td>Agent-dependent</td>
</tr>
<tr>
<td><strong>Response latency (India)</strong></td>
<td>380–450ms</td>
<td>~450ms</td>
<td>700–900ms</td>
<td>700–1000ms</td>
<td>N/A (models)</td>
<td>200–400ms</td>
</tr>
<tr>
<td><strong>True all-in cost (India)</strong></td>
<td>₹8–₹9.5/min</td>
<td>₹6–10/min est.</td>
<td>₹12–18/min</td>
<td>₹10–18/min</td>
<td>₹8–15/min (+ build)</td>
<td>₹18–24/min</td>
</tr>
<tr>
<td><strong>No-code deployment</strong></td>
<td>Yes</td>
<td>Partial</td>
<td>API-first</td>
<td>API-first</td>
<td>Build required</td>
<td>N/A</td>
</tr>
<tr>
<td><strong>Days to first live call</strong></td>
<td>5–7 days</td>
<td>7–14 days</td>
<td>14–30 days</td>
<td>30–60 days</td>
<td>60–120 days</td>
<td>Immediate</td>
</tr>
<tr>
<td><strong>Campaign management</strong></td>
<td>Built-in</td>
<td>API-based</td>
<td>Limited</td>
<td>Build required</td>
<td>Build required</td>
<td>Manual</td>
</tr>
<tr>
<td><strong>CRM integration</strong></td>
<td>Native GHL + webhooks</td>
<td>Webhooks</td>
<td>Webhooks</td>
<td>Webhooks</td>
<td>Build required</td>
<td>Manual entry</td>
</tr>
<tr>
<td><strong>Post-call analytics</strong></td>
<td>Built-in (sentiment, summary)</td>
<td>Partial</td>
<td>Basic</td>
<td>Build required</td>
<td>N/A</td>
<td>Manual reports</td>
</tr>
<tr>
<td><strong>Emotion/voice quality</strong></td>
<td>Thunder Emotion (Indian-trained)</td>
<td>Natural</td>
<td>High (English)</td>
<td>Provider-dependent</td>
<td>Bulbul TTS (good)</td>
<td>Human</td>
</tr>
</tbody>
</table>

<h2>Use Case Fit Guide</h2>

<h3>BFSI Collections (NBFC, Banks, Fintechs)</h3>
<p><strong>Best fit: Agni.</strong> RBI FPC enforcement, DPDP consent built-in, India-only servers, 2-year recording retention, Hinglish native. All compliance requirements are met out-of-box.</p>

<h3>Insurance Renewal Outbound (IRDAI-regulated)</h3>
<p><strong>Best fit: Agni.</strong> IRDAI disclosure templates, multi-language capability, India data residency, campaign scheduling with retry logic.</p>

<h3>Real Estate Lead Qualification</h3>
<p><strong>Best fit: Agni or Bolna.</strong> Both handle Hinglish well. Agni's no-code deployment is faster; Bolna is worth considering for developer teams who want API flexibility.</p>

<h3>EdTech Lead Follow-Up</h3>
<p><strong>Best fit: Agni.</strong> Sub-5-minute lead response, 10+ language support for Tier-2 markets, GoHighLevel integration for counselor handoff workflows.</p>

<h3>D2C NDR Resolution</h3>
<p><strong>Best fit: Agni.</strong> Multi-language for pan-India shipping, no-code campaign builder, webhook delivery of resolution outcomes to OMS.</p>

<h3>Custom Voice AI Product (Developer Building)</h3>
<p><strong>Best fit: Bolna or Vapi.</strong> API flexibility for custom implementations. SarvamAI models if Indian language quality is the primary requirement.</p>

<h3>US-Market Voice AI</h3>
<p><strong>Best fit: Retell AI or Vapi.</strong> Both are optimised for English, US telephony infrastructure, and US compliance frameworks.</p>

<h2>The Compliance Decision Tree</h2>

<p>If you're in a regulated Indian industry, compliance should be the first filter, not the last:</p>

<ol>
<li>Does the platform store data in India? → If no: eliminate for BFSI/insurance/healthcare</li>
<li>Does the platform have DPDP consent management built in? → If no: compliance engineering cost is high</li>
<li>Does the platform enforce RBI call windows at infrastructure level? → If no: compliance risk is operational, not just technical</li>
</ol>

<p>After this filter, only Agni and (partially) Bolna remain for Indian regulated industry deployments.</p>

<h2>The Economics at Scale</h2>

<p>For a mid-size Indian operation running 50,000 calls per month at 3 minutes average duration (150,000 minutes/month):</p>

<table>
<thead><tr><th>Platform</th><th>Monthly Cost (estimated)</th><th>Annual Cost</th></tr></thead>
<tbody>
<tr><td>Agni (Scale plan)</td><td>₹6.85 lakh</td><td>₹82 lakh</td></tr>
<tr><td>Bolna (estimated)</td><td>₹10–15 lakh</td><td>₹1.2–1.8 crore</td></tr>
<tr><td>Retell AI (stacked)</td><td>₹20–27 lakh</td><td>₹2.4–3.2 crore</td></tr>
<tr><td>Vapi (stacked)</td><td>₹18–27 lakh</td><td>₹2.2–3.2 crore</td></tr>
<tr><td>Human agents (equivalent)</td><td>₹75–90 lakh</td><td>₹9–10.8 crore</td></tr>
</tbody>
</table>

<h2>Our Recommendation</h2>

<p>For the majority of Indian businesses deploying voice AI for outbound campaigns, inbound support, or customer engagement, <strong>Agni is the most complete, compliant, and cost-effective solution available in 2025</strong>. It requires no engineering team, deploys in under a week, meets Indian compliance requirements out of the box, and delivers true all-in pricing with no surprise stacking.</p>

<p>The cases where alternatives make sense are specific: developer-built custom products (Bolna, Vapi), pure English market deployments (Retell), or in-house AI engineering teams building their own stack (SarvamAI).</p>

<h2>Ready to get started?</h2>
<p>Compare for yourself. Start a free Agni account at <a href="https://app.ravan.ai">app.ravan.ai</a>, read the documentation at <a href="https://docs.ravan.ai">docs.ravan.ai</a>, or contact us at <a href="mailto:info@ravan.ai">info@ravan.ai</a>.</p>
    `,
  },
];
