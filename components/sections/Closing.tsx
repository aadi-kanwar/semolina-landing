import { footer, links } from "@/lib/content";

export function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <div className="container">
        <div className="sd-ask">
          <span className="sd-av sd-av-you" aria-hidden="true">You</span>
          <p className="sd-bubble"><span className="sr-only">Visitor says: </span>Okay. Let&apos;s try it.</p>
        </div>
        <h2 id="closing-title" className="display-l">Your agent can be answering customers tonight.</h2>
        <p className="body-l" style={{ marginTop: 24, color: "var(--text-inverse-body)", maxWidth: 620 }}>
          Make customer service your competitive edge. Start on the free plan, or book a call and we&apos;ll walk through it with you.
        </p>
        <div className="sd-row" style={{ marginTop: 36 }}>
          <a className="sd-btn sd-btn-gold" href={links.getStarted}>Get started free</a>
          <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Book a 30-minute walkthrough</a>
        </div>
        <p className="caption" style={{ marginTop: 16, color: "var(--text-inverse-muted)" }}>
          No card needed for the free plan · Talk to sales for Enterprise
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="logo" href="#top"><span className="logo-tile" aria-hidden="true" style={{ color: "var(--ink)" }}>S</span>Semolina</a>
            <p className="compliance">GDPR · HIPAA · ISO 27001 · SOC 2</p>
          </div>
          {footer.map((col) => (
            <div key={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.items.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Semolina Inc. All rights reserved.</span>
          <span><span className="dot-live" aria-hidden="true">●</span> AI systems normal</span>
        </div>
      </div>
    </footer>
  );
}
