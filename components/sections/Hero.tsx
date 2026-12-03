import { HeroWidget } from "@/components/HeroWidget";
import { integrations, links } from "@/lib/content";

export function Hero() {
  return (
    <section className="container" aria-labelledby="hero-title">
      <div className="hero">
        <div>
          <span className="sd-pill">AI customer support agent · chat &amp; voice</span>
          <h1 id="hero-title" className="display-xl">
            The AI support agent that <span className="sd-highlight">knows your business</span>
          </h1>
          <p className="body-l">
            Semolina learns from your documents and website, then answers customers on your website chat and phone line.
            It checks real orders and invoices, and brings in your team when a person should take over.
          </p>
          <div className="sd-row hero-ctas">
            <a className="sd-btn sd-btn-primary" href={links.getStarted}>Start free, no card needed</a>
            <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Book a 30-minute demo</a>
          </div>
          <p className="caption hero-meta">Free plan · live in an afternoon · works on any website</p>
        </div>
        <HeroWidget />
      </div>
      <div className="logo-strip" aria-label="Works with">
        <span className="sd-eyebrow">Works with</span>
        {integrations.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </section>
  );
}
