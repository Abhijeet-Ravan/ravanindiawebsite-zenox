"use client";

import { useState } from "react";

const DEV_STEPS = [
  {
    ord: "step one",
    title: "Connect Account",
    desc: "Sign in to the Dashboard — live in under 2 minutes",
    num: "1",
    theme: "orange",
  },
  {
    ord: "step two",
    title: "Configure Agent",
    desc: "Choose a pre-built template or build from scratch",
    num: "2",
    theme: "purple",
  },
  {
    ord: "step three",
    title: "Click to Call",
    desc: "Trigger calls, campaigns or connect agent with your phone number",
    num: "3",
    theme: "pink",
  },
];

function CodeHighlight({ code, lang }) {
  function highlight(raw) {
    let s = raw
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    if (lang === "python") {
      s = s.replace(
        /"(?:[^"\\]|\\.)*"/g,
        (m) => `<span class="ch-str">${m}</span>`,
      );
      s = s.replace(/#.*$/gm, (m) => `<span class="ch-cmt">${m}</span>`);
      s = s.replace(
        /\b(import|def|return|print|if|else|for|in|not|and|or|True|False|None|class|from|with|as|pass)\b/g,
        (m) => `<span class="ch-kw">${m}</span>`,
      );
      s = s.replace(
        /(?<!\w)(\d+)(?!\w)/g,
        (m) => `<span class="ch-num">${m}</span>`,
      );
    } else {
      s = s.replace(/^(curl)\b/m, '<span class="ch-builtin">$1</span>');
      s = s.replace(
        /(?<= )(-[A-Za-z]+)/g,
        (m) => `<span class="ch-flag">${m}</span>`,
      );
      s = s.replace(
        /'(?:[^'\\]|\\.)*'/g,
        (m) => `<span class="ch-str">${m}</span>`,
      );
      s = s.replace(
        /"(\w+)":/g,
        (_, k) => `"<span class="ch-key">${k}</span>":`,
      );
    }
    return s;
  }
  return (
    <pre
      className="dev-code"
      dangerouslySetInnerHTML={{ __html: highlight(code) }}
    />
  );
}

function DevSection() {
  const [activeTab, setActiveTab] = useState("python");
  const CODE = {
    python: `import requests

url = "https://api.ravan.ai/v1/call"

payload = {
    "agent_id": "agent_01JXYZabc123",
    "recipient_number": "+919876543210",
    "from_number": "+918000000000",
    "user_data": {
        "name": "Rahul",
        "loan_amount": "50000"
    }
}

headers = {
    "Authorization": "Bearer <YOUR_API_KEY>",
    "Content-Type": "application/json"
}

response = requests.post(url, json=payload,
                         headers=headers)
print(response.text)`,
    curl: `curl -X POST 'https://api.ravan.ai/v1/call' \\
  -H 'Authorization: Bearer <YOUR_API_KEY>' \\
  -H 'Content-Type: application/json' \\
  -d '{
    "agent_id": "agent_01JXYZabc123",
    "recipient_number": "+919876543210",
    "user_data": {
      "name": "Rahul",
      "loan_amount": "50000"
    }
  }'`,
  };
  return (
    <section className="dev-section blackout" id="developers">
      <div className="dev-heading reveal">
        <span className="dev-eyebrow">for teams &amp; developers</span>
        <h2>
          No-code to full API.
          <br />
          <em>Your workflow.</em>
        </h2>
        <p>
          Deploy an AI agent in minutes without writing a line. Or integrate
          directly into your stack with the Agni REST API.
        </p>
      </div>
      <div className="dev-panels reveal">
        <div className="dev-panel">
          <div className="dev-panel-label">No-code setup</div>
          <div className="dev-steps-new">
            {DEV_STEPS.map((step, i) => (
              <div key={i} className="dev-step-wrap">
                <div className={`dev-step-card dev-step-card-${step.theme}`}>
                  <span className="dev-step-card-ord">{step.ord}</span>
                  <div className="dev-step-card-body">
                    <div className="dev-step-card-title">{step.title}</div>
                    <div className="dev-step-card-desc">{step.desc}</div>
                  </div>
                  <span className="dev-step-card-num">{step.num}</span>
                </div>
                {i < DEV_STEPS.length - 1 && (
                  <div className="dev-step-arrow">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M8 2L8 14M8 14L4 10M8 14L12 10"
                        stroke="rgba(242,237,230,0.2)"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </div>
            ))}
          </div>
          <a
            href="https://app.ravan.ai/"
            className="dev-panel-cta"
            target="_blank"
            rel="noopener"
          >
            Open dashboard →
          </a>
        </div>

        <div className="dev-panel">
          <div className="dev-panel-label">Developer API</div>
          <div className="dev-tabs">
            <button
              className={`dev-tab${activeTab === "python" ? " active" : ""}`}
              onClick={() => setActiveTab("python")}
            >
              Python
            </button>
            <button
              className={`dev-tab${activeTab === "curl" ? " active" : ""}`}
              onClick={() => setActiveTab("curl")}
            >
              cURL
            </button>
          </div>
          <CodeHighlight code={CODE[activeTab]} lang={activeTab} />
          <a
            href="https://docs.ravan.ai/"
            className="dev-panel-cta"
            target="_blank"
            rel="noopener"
          >
            Read API docs →
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── Demo Widget ─────────────────────────────────────────────── */
//

export default DevSection;
