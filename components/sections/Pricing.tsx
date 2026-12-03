import { Fragment } from "react";
import { Dialogue } from "@/components/Dialogue";
import { billingPoints, compare, plans, platforms } from "@/lib/content";

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <span className="yes" aria-label="Included">✓</span>;
  if (v === false) return <span className="no" aria-label="Not included">–</span>;
  return <span>{v}</span>;
}

export function Pricing() {
  return (
    <section id="pricing" className="container section" aria-labelledby="pricing-title">
      <Dialogue
        id="pricing-title"
        ask="What does it cost? And what happens when we grow?"
        reply="Start free. Pay when your volume does."
        sub="One website and the chat assistant are free forever. Voice, knowledge base files, and widget customization come with a paid plan; campaigns come with Pro. Every paid plan bills monthly and can be changed or cancelled at any time."
      />

      <div className="plans proof">
        {plans.map((p) => (
          <article key={p.name} className={`sd-card plan${p.featured ? " sd-card-inverse" : ""}`}>
            <div className="plan-head">
              <span className="sd-eyebrow">{p.name}</span>
              {p.featured ? <span className="most">Most popular</span> : null}
            </div>
            <div className="sd-stat">
              {p.price}
              {p.unit ? <small>{p.unit}</small> : null}
            </div>
            <p className="body" style={p.featured ? { color: "var(--text-inverse-body)" } : undefined}>{p.blurb}</p>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="push">
              <a
                className={`sd-btn sd-btn-block ${p.featured ? "sd-btn-gold" : "sd-btn-secondary"}`}
                style={p.featured ? { fontSize: 15, padding: "16px 24px", borderRadius: "var(--radius-md)" } : undefined}
                href={p.href}
              >
                {p.cta}
              </a>
            </div>
          </article>
        ))}
      </div>

      <details className="sd-card compare">
        <summary>Compare all our plans</summary>
        <div className="compare-scroll">
          <table className="table">
            <thead>
              <tr><th>Features</th><th>Free</th><th>Hobby</th><th>Pro</th><th>Enterprise</th></tr>
            </thead>
            <tbody>
              {compare.map((g) => (
                <Fragment key={g.group}>
                  <tr className="group"><td colSpan={5}>{g.group}</td></tr>
                  {g.rows.map(([label, vals]) => (
                    <tr key={label}>
                      <td>{label}</td>
                      {vals.map((v, i) => <td key={i}><Cell v={v} /></td>)}
                    </tr>
                  ))}
                </Fragment>
              ))}
            </tbody>
          </table>
        </div>
      </details>

      <div className="grid-2" style={{ marginTop: "var(--space-5)" }}>
        <div className="sd-card billing" aria-hidden="true">
          <aside>
            <span>Overview</span><span>Analytics</span><span>Knowledge Base</span>
            <span className="active">Plans &amp; Billing</span><span>Marketplace</span>
          </aside>
          <div className="main">
            <div className="title-xs">Plans and billing</div>
            <p className="body-s">Your current plan, usage, and invoices — billed through Dodo Payments.</p>
            <div className="mock-row" style={{ background: "var(--surface-sunken)" }}>
              <span>Pro · monthly · campaigns and voice included</span><span className="tag tag-green">Active</span>
            </div>
            <div className="sd-row" style={{ gap: 8 }}>
              <span className="tag">Customer portal</span><span className="tag">Invoices</span>
            </div>
          </div>
        </div>
        <div className="stack">
          {billingPoints.map((b) => (
            <div key={b.title} className="sd-card" style={{ padding: 22 }}>
              <h3 className="title-xs">{b.title}</h3>
              <p className="body-s" style={{ marginTop: 6 }}>{b.body}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="logo-strip" style={{ marginTop: "var(--space-8)" }}>
        <span className="sd-eyebrow">Trusted by support teams shipping on</span>
        {platforms.map((p) => <span key={p}>{p}</span>)}
      </div>
    </section>
  );
}
