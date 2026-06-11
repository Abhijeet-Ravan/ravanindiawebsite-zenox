export const metadata = {
  title: 'Agni India — Available in India Only',
  robots: { index: false },
};

export default function GeoBlocked() {
  return (
    <div style={{
      minHeight: '100vh', background: '#060606', color: '#f2ede6',
      display: 'flex', flexDirection: 'column', alignItems: 'center',
      justifyContent: 'center', textAlign: 'center', padding: '48px 24px',
      fontFamily: '"DM Sans", system-ui, sans-serif',
    }}>
      <p style={{
        fontFamily: '"JetBrains Mono", monospace', fontSize: '11px',
        color: '#e8572a', letterSpacing: '4px', textTransform: 'uppercase',
        marginBottom: '32px',
      }}>
        agni · india
      </p>
      <h1 style={{
        fontFamily: '"Instrument Serif", Georgia, serif', fontWeight: 400,
        fontSize: 'clamp(36px, 6vw, 72px)', lineHeight: 1.05,
        letterSpacing: '-2px', marginBottom: '24px',
      }}>
        Available in<br /><em style={{ fontStyle: 'italic', color: '#e8572a' }}>India only.</em>
      </h1>
      <p style={{
        fontSize: '17px', fontWeight: 300, color: '#b5ab9d',
        maxWidth: '440px', lineHeight: 1.7, marginBottom: '48px',
      }}>
        Agni is built exclusively for Indian businesses and Indian customers.
        Our service is currently available only within India.
      </p>
      <a
        href="https://ravan.ai"
        style={{
          display: 'inline-block', padding: '14px 36px',
          border: '1px solid rgba(242,237,230,0.2)', borderRadius: '4px',
          color: '#f2ede6', textDecoration: 'none', fontWeight: 400,
          fontSize: '14px', letterSpacing: '0.5px',
          transition: 'border-color 0.2s',
        }}
      >
        Visit Ravan.ai Global →
      </a>
      <p style={{
        marginTop: '80px', fontFamily: '"JetBrains Mono", monospace',
        fontSize: '9px', color: '#3d3830', letterSpacing: '2px',
        textTransform: 'uppercase',
      }}>
        india-only · dpdp compliant · data stays in india
      </p>
    </div>
  );
}
