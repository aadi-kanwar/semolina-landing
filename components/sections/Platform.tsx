import { Dialogue } from "@/components/Dialogue";
import { SnippetTabs } from "@/components/SnippetTabs";
import { screens } from "@/lib/content";

function Mock({ kind }: { kind: (typeof screens)[number]["kind"] }) {
  if (kind === "kb")
    return (
      <div className="mock" aria-hidden="true">
        <div className="mock-row"><span>refund-policy.pdf</span><span className="tag tag-green">Trained</span></div>
        <div className="mock-row"><span>shipping-faq.md</span><span className="tag tag-green">Trained</span></div>
        <div className="mock-row"><span>semolina.com/docs</span><span className="tag tag-gold">Crawling</span></div>
      </div>
    );
  if (kind === "widget")
    return (
      <div className="mock" aria-hidden="true">
        <div className="msg-agent" style={{ background: "var(--surface-card)" }}>Hi! How can I help you?</div>
        <div className="sd-row" style={{ gap: 8 }}>
          <span className="tag" style={{ background: "var(--surface-card)" }}>Where is my order?</span>
          <span className="tag" style={{ background: "var(--surface-card)" }}>I need a refund</span>
        </div>
        <div className="msg-agent" style={{ background: "var(--surface-card)" }}>Order #4821 is out for delivery today</div>
      </div>
    );
  if (kind === "inbox")
    return (
      <div className="mock" aria-hidden="true">
        <div className="mock-row"><span>Where is my order #4821?</span><span className="tag">Unresolved</span></div>
        <div className="mock-row"><span>Refund for a duplicate charge</span><span className="tag tag-ink">Escalated</span></div>
      </div>
    );
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-row"><code>→ knowledge.search(&quot;refund policy&quot;)</code></div>
      <div className="mock-row"><code>→ shopify.getOrder(&quot;4821&quot;)</code></div>
      <div className="mock-row"><code>→ slack.alert(#support-escalations)</code></div>
      <div className="mock-row"><code>→ reply sent · 320ms</code></div>
    </div>
  );
}

export function Platform() {
  return (
    <>
      <section id="product" className="container section" aria-labelledby="product-title">
        <Dialogue
          id="product-title"
          ask="What do I actually get? Show me the product, not the roadmap."
          reply="Four screens. They do the whole job."
          sub="Knowledge base, widget, inbox, and actions — the entire product, not a roadmap."
        />
        <div className="grid-2 proof">
          {screens.map((s) => (
            <article key={s.title} className="sd-card">
              <div className="sd-eyebrow">{s.eyebrow}</div>
              <h3 className="title-s card-title">{s.title}</h3>
              <p className="body card-body">{s.body}</p>
              <Mock kind={s.kind} />
            </article>
          ))}
        </div>
      </section>

      <section id="go-live" className="container section" aria-labelledby="golive-title">
        <Dialogue
          id="golive-title"
          ask="How much developer time does install take?"
          reply="One script tag. No package, no build step."
          sub="The dashboard hands you the snippet already filled in with your organization ID, with copy-ready variants for HTML, React, Next.js, and plain JavaScript."
        />
        <div className="proof">
          <SnippetTabs />
        </div>
      </section>
    </>
  );
}
