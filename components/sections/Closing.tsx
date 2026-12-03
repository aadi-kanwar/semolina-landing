import { footer, links, site } from "@/lib/content";

export function Closing() {
  return (
    <section id="contact" className="closing" aria-labelledby="closing-title">
      <div className="container">
        <div className="sd-ask">
          <span className="sd-av sd-av-you" aria-hidden="true">You</span>
          <p className="sd-bubble"><span className="sr-only">Visitor says: </span>Okay. Let&apos;s try it.</p>
        </div>
        <h2 id="closing-title" className="display-l">Your AI agent can be answering customers tonight.</h2>
        <p className="body-l" style={{ marginTop: 24, color: "var(--text-inverse-body)", maxWidth: 640 }}>
          Start on the free plan in minutes, or book a 30-minute call and we&apos;ll set it up with you.
        </p>
        <div className="sd-row" style={{ marginTop: 36 }}>
          <a className="sd-btn sd-btn-gold" href={links.getStarted}>Start free</a>
          <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Book a 30-minute demo</a>
        </div>
        <p className="caption" style={{ marginTop: 16, color: "var(--text-inverse-muted)" }}>
          Free plan · no card required · talk to sales for Enterprise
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
            <p className="body-s" style={{ marginTop: 14, color: "var(--text-inverse-muted)", maxWidth: 300 }}>
              {site.name} is an AI customer support agent for website chat and phone calls.
            </p>
          </div>
          {footer.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4>{col.title}</h4>
              <ul>
                {col.items.map(([label, href]) => (
                  <li key={label}><a href={href}>{label}</a></li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="footer-bottom">
          <span>© 2026 Semolina Inc. All rights reserved.</span>
          <a href={links.signIn}>Log in</a>
        </div>
      </div>
    </footer>
  );
}
