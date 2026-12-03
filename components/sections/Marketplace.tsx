import { Dialogue } from "@/components/Dialogue";
import { links, tools } from "@/lib/content";

export function Marketplace() {
  return (
    <section id="marketplace" className="container section" aria-labelledby="mkt-title">
      <Dialogue
        id="mkt-title"
        ask="Do I have to write the agent's prompt myself?"
        reply="No. Install one, or connect what you run."
      />
      <div className="grid-2 proof">
        <article className="sd-card sd-card-inverse">
          <div className="sd-eyebrow">Agent marketplace</div>
          <h3 className="title-m card-title">Install a ready-made agent</h3>
          <p className="body card-body" style={{ color: "var(--text-inverse-body)" }}>
            The marketplace is full of support agents built by people who do this for a living. Install one into your
            workspace and skip the prompt writing.
          </p>
          <div className="on-inverse"><a className="arrow-link" href={links.marketplace}>Go to marketplace →</a></div>
        </article>
        <article className="sd-card">
          <div className="sd-eyebrow">For creators</div>
          <h3 className="title-m card-title">Publish your own</h3>
          <p className="body card-body">
            Built an agent that works? List it in the marketplace from the creator dashboard and let other teams install it.
          </p>
          <a className="arrow-link" href={links.marketplace}>Become a creator →</a>
        </article>
      </div>
      <div className="grid-3" style={{ marginTop: "var(--space-5)" }}>
        {tools.map((t) => (
          <div key={t.name} className="sd-card" style={{ padding: 22 }}>
            <div className="sd-row" style={{ justifyContent: "space-between" }}>
              <h3 className="title-xs">{t.name}</h3>
              <span className="caption"><span className="dot-live" aria-hidden="true">●</span> Connect</span>
            </div>
            <p className="body-s" style={{ marginTop: 6 }}>{t.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
