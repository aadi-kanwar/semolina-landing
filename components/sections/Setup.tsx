import { Dialogue } from "@/components/Dialogue";
import { SnippetTabs } from "@/components/SnippetTabs";
import { links, steps } from "@/lib/content";

export function Setup() {
  return (
    <section id="how-it-works" className="container section" aria-labelledby="how-title">
      <Dialogue
        eyebrow="How it works"
        id="how-title"
        ask="I don't have time for a big setup project."
        reply="Good. Set up your AI support agent in an afternoon."
        sub="No implementation project and no consultants. Three steps in your dashboard and your AI agent is talking to real customers."
      />
      <div className="grid-3 proof">
        {steps.map((s) => (
          <article key={s.step} className="sd-card">
            <p className="sd-eyebrow">{s.step}</p>
            <h3 className="title-s card-title">{s.title}</h3>
            <ul className="step-list">
              {s.items.map((it) => <li key={it}>{it}</li>)}
            </ul>
          </article>
        ))}
      </div>
      <div className="setup-dev">
        <div>
          <h3 className="title-s">For whoever runs your website</h3>
          <p className="body" style={{ marginTop: 10 }}>
            One script tag, already filled in with your organization ID. Copy-ready for HTML, React, Next.js and plain
            JavaScript. Works on Shopify, WordPress, Wix, Framer or a site you built yourself.
          </p>
          <div className="sd-row" style={{ marginTop: 20 }}>
            <a className="sd-btn sd-btn-primary" href={links.getStarted}>Start free</a>
            <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Set it up with us →</a>
          </div>
        </div>
        <SnippetTabs />
      </div>
    </section>
  );
}
