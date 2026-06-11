export default function FeatureSection() {
  return (
     <section className="features-section blackout" id="features">
            <div className="features-header reveal">
              <h2>why this is<br /><em>different.</em></h2>
              <p>built from scratch for India. not retrofitted from a global platform. designed for how India actually talks.</p>
            </div>
            <div className="features-grid">
              {[
                { n: '01', title: 'Hinglish mastery', body: 'Global models fail 40% of the time on Indian accents. Agni is trained on millions of real Indian conversations — code-switching, regional dialects, natural pauses — all native.' },
                { n: '02', title: 'India-only servers', body: "Your data never leaves India. All processing, recording, and storage happens on India-hosted servers. DPDP-compliant by architecture, not afterthought." },
                { n: '03', title: 'DPDP + RBI + TRAI built-in', body: "Consent management, call windows, 2-year recording retention — all handled automatically. No compliance lawyer required. First call is already compliant." },
                { n: '04', title: 'Real Indian emotion', body: 'Agni doesn\'t just translate. It hesitates before a hard answer, laughs warmly, pauses naturally — the way Indians actually talk to each other.' },
              ].map((f, i) => (
                <div key={f.n} className={`feature-card reveal rd${i + 1}`}>
                  <span className="feature-num">{f.n}</span>
                  <h3>{f.title}</h3>
                  <p>{f.body}</p>
                </div>
              ))}
            </div>
          </section>
    
      
            );
          }