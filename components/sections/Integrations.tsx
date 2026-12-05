import { Dialogue } from "@/components/Dialogue";
import { links, platforms, tools } from "@/lib/content";

export function Integrations() {
  return (
    <section id="integrations" className="container section" aria-labelledby="int-title">
      <Dialogue
        eyebrow="Integrations & agent marketplace"
        id="int-title"
        ask="Will it work with the tools and website I already have?"
        reply="Yes. Connect Shopify, Stripe, Slack and Vapi in a few clicks."
        sub="Shopify, Stripe, Slack and Vapi connect from the dashboard. The chat widget works on any website."
      />
      <div className="grid-3 proof">
        {tools.map((t) => (
          <div key={t.name} className="sd-card" style={{ padding: 22 }}>
            <h3 className="title-xs">{t.name}</h3>
            <p className="body-s" style={{ marginTop: 6 }}>{t.body}</p>
          </div>
        ))}
      </div>
      <div className="logo-strip" style={{ marginTop: "var(--space-7)" }}>
        <span className="sd-eyebrow">Add the chat widget to</span>
        {platforms.map((p) => <span key={p}>{p}</span>)}
      </div>
      <div className="grid-2" style={{ marginTop: "var(--space-7)" }}>
        <article className="sd-card sd-card-inverse">
          <p className="sd-eyebrow">Agent marketplace</p>
          <h3 className="title-m card-title">Skip the prompt writing</h3>
          <p className="body card-body" style={{ color: "var(--text-inverse-body)" }}>
            Install a ready-made support agent built by people who do this for a living, then make it yours.
          </p>
          <div className="on-inverse"><a className="arrow-link" href={links.marketplace}>Browse the marketplace →</a></div>
        </article>
        <article className="sd-card">
          <p className="sd-eyebrow">For creators</p>
          <h3 className="title-m card-title">Built an agent that works?</h3>
          <p className="body card-body">List it in the marketplace from your creator dashboard and let other teams install it.</p>
          <a className="arrow-link" href={links.marketplace}>Become a creator →</a>
        </article>
      </div>
    </section>
  );
}
