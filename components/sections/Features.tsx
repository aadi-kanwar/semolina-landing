import { Dialogue } from "@/components/Dialogue";
import { extras, features, links, sampleCampaigns, sampleStats } from "@/lib/content";

function Mock({ kind }: { kind: (typeof features)[number]["kind"] }) {
  if (kind === "kb")
    return (
      <div className="mock" aria-hidden="true">
        <div className="mock-row"><span>refund-policy.pdf</span><span className="tag tag-green">Trained</span></div>
        <div className="mock-row"><span>shipping-faq.md</span><span className="tag tag-green">Trained</span></div>
        <div className="mock-row"><span>yourstore.com/help</span><span className="tag tag-gold">Crawling</span></div>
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
      </div>
    );
  if (kind === "inbox")
    return (
      <div className="mock" aria-hidden="true">
        <div className="mock-row"><span>Where is my order #4821?</span><span className="tag">Unresolved</span></div>
        <div className="mock-row"><span>Refund for a duplicate charge</span><span className="tag tag-ink">Escalated</span></div>
        <div className="mock-row"><span>Call · booking request</span><span className="tag tag-green">Resolved</span></div>
      </div>
    );
  return (
    <div className="mock" aria-hidden="true">
      <div className="mock-row"><code>→ shopify.getOrder(&quot;4821&quot;)</code></div>
      <div className="mock-row"><code>→ stripe.invoiceStatus()</code></div>
      <div className="mock-row"><code>→ slack.alert(#support)</code></div>
    </div>
  );
}

const spend = [
  { m: "Mar", h: 38 }, { m: "Apr", h: 52 }, { m: "May", h: 46 },
  { m: "Jun", h: 64 }, { m: "Jul", h: 72 }, { m: "Aug", h: 88 },
];

export function Features() {
  return (
    <>
      <section id="features" className="container section" aria-labelledby="features-title">
        <Dialogue
          eyebrow="Features"
          id="features-title"
          ask="So what does it actually do all day?"
          reply="AI chat and phone support that answers, takes action and reports back."
          sub="Everything is included in one workspace: a knowledge base, a website chat widget, a shared inbox, AI actions, a voice agent and analytics."
        />
        <div className="grid-2 proof">
          {features.map((f) => (
            <article key={f.title} className="sd-card">
              <p className="sd-eyebrow">{f.eyebrow}</p>
              <h3 className="title-s card-title">{f.title}</h3>
              <p className="body card-body">{f.body}</p>
              <Mock kind={f.kind} />
            </article>
          ))}
        </div>
        <div className="grid-3" style={{ marginTop: "var(--space-5)" }}>
          {extras.map((e) => (
            <article key={e.title} className="sd-card">
              <h3 className="title-xs">{e.title}</h3>
              <p className="body card-body">{e.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="analytics" className="container section" aria-labelledby="analytics-title">
        <Dialogue
          eyebrow="Analytics"
          id="analytics-title"
          ask="How will I know it's actually helping?"
          reply="Customer service analytics: every number on one screen."
          sub="Conversation volume, resolved rate, call success rate and campaign spend fill in from the first conversation. No tracking to set up."
        />
        <div className="sd-card dash proof">
          <div className="dash-bar">
            <span className="dash-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="caption" style={{ marginLeft: 8 }}>Semolina dashboard · Analytics</span>
            <span className="caption" style={{ marginLeft: "auto" }}>Sample workspace</span>
          </div>
          <div className="dash-main">
            <div className="grid-4 stat-grid">
              {sampleStats.map((s) => (
                <div key={s.label} className="stat-tile">
                  <div className="caption">{s.label}</div>
                  <b>{s.value}</b>
                  <span className="delta">{s.delta}</span>
                </div>
              ))}
            </div>
            <div className="grid-2">
              <div className="stat-tile">
                <div className="sd-row" style={{ justifyContent: "space-between" }}>
                  <span className="title-xs">Campaign spend</span>
                  <span className="caption">Monthly · USD</span>
                </div>
                <div className="bars" role="img" aria-label="Sample monthly campaign spend, March to August">
                  {spend.map((b) => (
                    <div key={b.m}>
                      <span className="bar" style={{ height: `${b.h}%` }} />
                      <span className="caption">{b.m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="stat-tile" style={{ background: "var(--surface-card)", border: "1px solid var(--line-soft)", overflowX: "auto" }}>
                <table className="table">
                  <thead>
                    <tr><th>Call campaign</th><th>Status</th><th className="num">Scheduled</th><th className="num">Done</th></tr>
                  </thead>
                  <tbody>
                    {sampleCampaigns.map((c) => (
                      <tr key={c.name}>
                        <td>{c.name}</td>
                        <td><span className={`tag ${c.status === "Active" ? "tag-green" : c.status === "In queue" ? "tag-gold" : ""}`}>{c.status}</span></td>
                        <td className="num">{c.scheduled}</td>
                        <td className="num">{c.completed}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
        <p className="body-s" style={{ marginTop: 12 }}>Sample workspace for illustration. Not customer results.</p>
        <a className="arrow-link" href={links.getStarted}>See your own numbers, free →</a>
      </section>
    </>
  );
}
