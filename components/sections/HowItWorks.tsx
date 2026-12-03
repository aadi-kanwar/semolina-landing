import { Dialogue } from "@/components/Dialogue";
import { capabilities, links, pillars, steps } from "@/lib/content";

export function HowItWorks() {
  return (
    <>
      <section className="container section" aria-labelledby="pillars-title">
        <Dialogue
          id="pillars-title"
          ask="AI bots make things up. Why would this one be different?"
          reply="It only answers from your sources."
        />
        <div className="grid-3 proof">
          {pillars.map((p, i) => (
            <article key={p.title} className={`sd-card${i === 0 ? " sd-card-inverse" : ""}`}>
              <div className="sd-eyebrow">0{i + 1}</div>
              <h3 className="title-s card-title">{p.title}</h3>
              <p className="body card-body" style={i === 0 ? { color: "var(--text-inverse-body)" } : undefined}>{p.body}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="setup" className="container section" aria-labelledby="setup-title">
        <Dialogue
          id="setup-title"
          ask="I don't have time for a big setup project."
          reply="Good. There isn't one."
          sub="No implementation project, no professional services quote. Three steps in the dashboard — sources, agent, script tag — and you are answering real customers in an afternoon."
        />
        <div className="grid-3 proof">
          {steps.map((s) => (
            <article key={s.step} className="sd-card">
              <div className="sd-eyebrow">{s.step}</div>
              <h3 className="title-s card-title">{s.title}</h3>
              <ul className="step-list">
                {s.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            </article>
          ))}
        </div>
        <div className="sd-row" style={{ marginTop: 24 }}>
          <a className="sd-btn sd-btn-primary" href={links.getStarted}>Get started free</a>
          <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Walk through it with us →</a>
        </div>
      </section>

      <section id="suite" className="container section" aria-labelledby="suite-title">
        <Dialogue
          id="suite-title"
          ask="What's an add-on? What will I have to set up somewhere else?"
          reply="Nothing. It's already in the box."
          sub="Chat and voice, a knowledge base with auto-retrain, outbound call campaigns, and analytics that populate themselves."
        />
        <div className="bento proof">
          <article className="sd-card sd-card-inverse lead">
            <div className="sd-eyebrow">Core capabilities</div>
            <h3 className="title-m card-title">Chat and voice, one knowledge base</h3>
            <p className="body card-body" style={{ color: "var(--text-inverse-body)" }}>
              The widget on your site and the phone line through Vapi answer from the same sources, run the same actions,
              and land in the same inbox.
            </p>
            <div style={{ marginTop: "auto", paddingTop: 24 }}>
              <div className="channel-row"><span>Widget on your site</span><span className="tag tag-gold">Chat</span></div>
              <div className="channel-row"><span>Inbound and outbound calls</span><span className="tag tag-gold">Voice</span></div>
              <div className="channel-row"><span>Alert when a human is needed</span><span className="tag tag-gold">Slack</span></div>
            </div>
          </article>
          {capabilities.slice(0, 2).map((c) => (
            <article key={c.title} className="sd-card cell">
              <h3 className="title-xs">{c.title}</h3>
              <p className="body card-body">{c.body}</p>
            </article>
          ))}
          {capabilities.slice(2).map((c) => (
            <article key={c.title} className="sd-card cell-sm">
              <h3 className="title-xs">{c.title}</h3>
              <p className="body card-body">{c.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
