import { HeroWidget } from "@/components/HeroWidget";
import { integrations, links } from "@/lib/content";

export function Hero() {
  return (
    <section className="container" aria-labelledby="hero-title">
      <div className="hero">
        <div>
          <span className="sd-pill">Chat &amp; voice agents · live in one script tag</span>
          <h1 id="hero-title" className="display-xl">
            The support agent that knows your product <span className="sd-highlight">on day one</span>
          </h1>
          <p className="body-l">
            Upload your docs, paste one script tag, and Semolina answers on chat and voice — looking up real orders and
            invoices, and handing the thread to a human the moment it should.
          </p>
          <div className="sd-row hero-ctas">
            <a className="sd-btn sd-btn-primary" href={links.getStarted}>Try Semolina free for 14 days</a>
            <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Talk to a human →</a>
          </div>
          <p className="caption hero-meta">Embeds anywhere · acts through the tools you already run</p>
        </div>
        <HeroWidget />
      </div>
      <div className="logo-strip" aria-label="Works with">
        {integrations.map((i) => (
          <span key={i}>{i}</span>
        ))}
      </div>
    </section>
  );
}
