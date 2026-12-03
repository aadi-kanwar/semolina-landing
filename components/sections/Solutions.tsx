import { Dialogue } from "@/components/Dialogue";
import { links, sampleCampaigns, sampleStats, solutions } from "@/lib/content";

const spend = [
  { m: "Mar", h: 38 }, { m: "Apr", h: 52 }, { m: "May", h: 46 },
  { m: "Jun", h: 64 }, { m: "Jul", h: 72 }, { m: "Aug", h: 88 },
];

export function Solutions() {
  return (
    <>
      <section id="solutions" className="container section" aria-labelledby="solutions-title">
        <Dialogue
          id="solutions-title"
          ask="Will it fit how my business actually works?"
          reply="Store, SaaS or services. It runs on your tools."
        />
        <div className="grid-3 proof">
          {solutions.map((s) => (
            <article key={s.eyebrow} className="sd-card" style={{ display: "flex", flexDirection: "column" }}>
              <div className="sd-eyebrow">{s.eyebrow}</div>
              <p className="body card-body" style={{ color: "var(--ink-ask)", fontSize: 17 }}>{s.body}</p>
              <a className="arrow-link" href={links.marketplace} style={{ marginTop: "auto", paddingTop: 18 }}>
                Browse ready-made agents <span aria-hidden="true">›</span>
              </a>
            </article>
          ))}
        </div>
      </section>

      <section id="analytics" className="container section" aria-labelledby="analytics-title">
        <Dialogue
          id="analytics-title"
          ask="How do I know what it's saying to my customers?"
          reply="You see exactly what the agent is doing."
          sub="Resolution rate, call success rate, and monthly campaign spend are on one screen — no dashboard to wire up, no events to instrument. It fills in from the first conversation."
        />
        <div className="sd-card dash proof">
          <div className="dash-bar">
            <span className="dash-dots" aria-hidden="true"><i /><i /><i /></span>
            <span className="caption" style={{ marginLeft: 8 }}>app.semolina.com/dashboard/analytics</span>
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
                  <span className="title-xs">Spend</span>
                  <span className="caption">Monthly campaign cost · USD</span>
                </div>
                <div className="bars" role="img" aria-label="Monthly campaign spend, March to August, rising">
                  {spend.map((b) => (
                    <div key={b.m}>
                      <span className="bar" style={{ height: `${b.h}%` }} />
                      <span className="caption">{b.m}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="stat-tile" style={{ background: "var(--surface-card)", border: "1px solid var(--line-soft)" }}>
                <table className="table">
                  <thead>
                    <tr><th>Campaign</th><th>Status</th><th className="num">Scheduled</th><th className="num">Completed</th></tr>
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
        <p className="body-s" style={{ marginTop: 12 }}>Figures shown are a sample workspace, not customer results.</p>
        <div className="sd-row" style={{ marginTop: 24 }}>
          <a className="sd-btn sd-btn-primary" href={links.getStarted}>Get started free</a>
          <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Talk to a human →</a>
        </div>
      </section>
    </>
  );
}
