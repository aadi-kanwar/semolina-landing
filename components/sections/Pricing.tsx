import { Fragment } from "react";
import { Dialogue } from "@/components/Dialogue";
import { PlanRecommender } from "@/components/PlanRecommender";
import { addOns, compare, links, plans } from "@/lib/content";

function Cell({ v }: { v: boolean | string }) {
  if (v === true) return <span className="yes" aria-label="Included">✓</span>;
  if (v === false) return <span className="no" aria-label="Not included">–</span>;
  return <span>{v}</span>;
}

export function Pricing() {
  return (
    <section id="pricing" className="container section" aria-labelledby="pricing-title">
      <Dialogue
        eyebrow="Pricing"
        id="pricing-title"
        ask="Which plan do I actually need?"
        reply="Start free. AI customer service plans from $0 a month."
        sub="A free plan with no card required, and simple monthly plans after that. Change or cancel any time."
      />

      <div className="proof">
        <PlanRecommender />
      </div>

      <h3 className="sr-only">All plans</h3>
      <div className="plans" style={{ marginTop: "var(--space-5)" }}>
        {plans.map((p) => (
          <article key={p.name} className={`sd-card plan${p.featured ? " sd-card-inverse" : ""}`}>
            <div className="plan-head">
              <h4 className="sd-eyebrow" style={{ margin: 0 }}>{p.name}</h4>
              {p.featured ? <span className="most">Most popular</span> : null}
            </div>
            <div className="sd-stat">
              {p.price}
              {p.unit ? <small>{p.unit}</small> : null}
            </div>
            <p className="caption" style={p.featured ? { color: "var(--text-inverse-muted)" } : undefined}>Best for: {p.bestFor}</p>
            <p className="body" style={p.featured ? { color: "var(--text-inverse-body)" } : undefined}>{p.blurb}</p>
            <ul>
              {p.features.map((f) => <li key={f}>{f}</li>)}
            </ul>
            <div className="push">
              <a className={`sd-btn sd-btn-block ${p.featured ? "plan-gold" : "sd-btn-secondary"}`} href={p.href}>
                {p.cta}
              </a>
            </div>
          </article>
        ))}
      </div>

      <details className="sd-card compare">
        <summary>Compare every feature</summary>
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

      <div id="add-ons" className="addons">
        <div className="addons-head">
          <p className="sd-eyebrow">Add-ons</p>
          <h3 className="title-m" style={{ marginTop: 10 }}>Need a little more? Add it to any plan.</h3>
          <p className="body" style={{ marginTop: 10, maxWidth: 620 }}>
            Extra channels, an extra site, or a website built for you. Pick only what your business needs.
          </p>
        </div>
        <div className="grid-4" style={{ marginTop: "var(--space-6)" }}>
          {addOns.map((a) => (
            <article key={a.name} className="sd-card addon">
              <span className="tag tag-gold" style={{ alignSelf: "flex-start" }}>Add-on</span>
              <h4 className="title-xs">{a.name}</h4>
              <p className="body-s">{a.body}</p>
              <p className="addon-price">{a.price}</p>
              <a className="arrow-link" href={links.bookCall} style={{ marginTop: 0 }}>Ask about this add-on →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
