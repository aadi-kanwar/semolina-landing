import { Header } from "@/components/Header";
import { Dialogue } from "@/components/Dialogue";
import { Closing, Footer } from "@/components/sections/Closing";
import { links, plans } from "@/lib/content";
import { breadcrumbLd, faqLd, JsonLd, organizationLd, softwareLd } from "@/lib/seo";
import { relatedLinks, type Solution } from "@/lib/solutions";

export function Breadcrumbs({ trail }: { trail: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="crumbs">
      <ol>
        {trail.map((t, i) => (
          <li key={t.path}>
            {i < trail.length - 1 ? <a href={t.path}>{t.name}</a> : <span aria-current="page">{t.name}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Related({ ids, title = "More from Semolina" }: { ids: string[]; title?: string }) {
  return (
    <section className="container section" aria-labelledby="related-title">
      <p className="sd-eyebrow section-eyebrow">Keep exploring</p>
      <h2 id="related-title" className="title-m">{title}</h2>
      <div className="grid-4 related" style={{ marginTop: "var(--space-6)" }}>
        {relatedLinks(ids).map((r) => (
          <a key={r.path} className="sd-card related-card" href={r.path}>
            <span className="title-xs">{r.name}</span>
            <span className="body-s">{r.blurb}</span>
            <span className="arrow-link" style={{ marginTop: "auto" }}>Read more →</span>
          </a>
        ))}
      </div>
    </section>
  );
}

export function SolutionPage({ s }: { s: Solution }) {
  const trail = [
    { name: "Home", path: "/" },
    { name: s.name, path: s.path },
  ];
  const planCards = plans.filter((p) => s.plan.plans.includes(p.name));
  return (
    <>
      <JsonLd data={[organizationLd, softwareLd(), faqLd(s.faqs), breadcrumbLd(trail)]} />
      <Header />
      <main>
        <section className="container" aria-labelledby="page-title">
          <Breadcrumbs trail={trail} />
          <div className="hero hero-sub">
            <div>
              <span className="sd-pill">{s.pill}</span>
              <h1 id="page-title" className="display-xl">{s.h1}</h1>
              <p className="body-l">{s.lede}</p>
              <div className="sd-row hero-ctas">
                <a className="sd-btn sd-btn-primary" href={links.getStarted}>Start free, no card needed</a>
                <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Book a 30-minute demo</a>
              </div>
            </div>
            <div className="widget" aria-label="Sample conversation">
              <div className="widget-head">
                <span className="sd-av sd-av-mo" style={{ width: 34, height: 34 }} aria-hidden="true">Mo</span>
                <div>
                  <div style={{ fontWeight: 700, fontSize: 15 }}>Your support agent</div>
                  <div className="sd-status" style={{ fontSize: 11 }}>
                    <span className="dot-live" aria-hidden="true">●</span> replies instantly
                  </div>
                </div>
                <span className="sd-status" style={{ marginLeft: "auto", fontSize: 11 }}>{s.chat.time}</span>
              </div>
              <div className="widget-body" style={{ minHeight: 0 }}>
                <div className="msg-user">{s.chat.user}</div>
                <div className="trace">
                  {s.chat.trace.map((t) => (
                    <div key={t}><span className="trace-ok" aria-hidden="true">✓</span> {t}</div>
                  ))}
                </div>
                <div className="msg-agent">{s.chat.agent}</div>
              </div>
              <div className="widget-foot">
                <span className="caption">Sample conversation</span>
                <span className="caption">One script tag</span>
              </div>
            </div>
          </div>
        </section>

        {s.sections.map((sec, i) => (
          <section key={sec.eyebrow} className="container section" aria-labelledby={`sec-${i}`}>
            <Dialogue eyebrow={sec.eyebrow} id={`sec-${i}`} ask={sec.ask} reply={sec.reply} sub={sec.sub} />
            {sec.cards ? (
              <div className="grid-3 proof">
                {sec.cards.map((c) => (
                  <article key={c.title} className="sd-card">
                    <h3 className="title-s">{c.title}</h3>
                    <p className="body" style={{ marginTop: 10 }}>{c.body}</p>
                  </article>
                ))}
              </div>
            ) : null}
            {sec.code ? (
              <div className="proof">
                <p className="sd-eyebrow" style={{ marginBottom: 10 }}>{sec.code.label}</p>
                <pre className="code"><code>{sec.code.text}</code></pre>
              </div>
            ) : null}
          </section>
        ))}

        <section className="container section" aria-labelledby="plan-title">
          <Dialogue eyebrow="Pricing" id="plan-title" ask={s.plan.ask} reply={s.plan.reply} sub={s.plan.sub} />
          <div className="grid-3 proof">
            {planCards.map((p) => (
              <article key={p.name} className={`sd-card plan${p.featured ? " sd-card-inverse" : ""}`}>
                <h3 className="sd-eyebrow" style={{ margin: 0 }}>{p.name}</h3>
                <div className="sd-stat">
                  {p.price}
                  {p.unit ? <small>{p.unit}</small> : null}
                </div>
                <p className="body" style={p.featured ? { color: "var(--text-inverse-body)" } : undefined}>{p.blurb}</p>
                <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
                <div className="push">
                  <a className={`sd-btn sd-btn-block ${p.featured ? "plan-gold" : "sd-btn-secondary"}`} href={p.href}>{p.cta}</a>
                </div>
              </article>
            ))}
          </div>
          <a className="arrow-link" href="/pricing">Compare every plan and add-on →</a>
        </section>

        <section className="container section" aria-labelledby="faq-title">
          <Dialogue eyebrow="Questions" id="faq-title" ask="Before I sign up…" reply={`${s.name}: common questions`} />
          <div className="sd-card sd-faq proof" style={{ padding: "8px 30px" }}>
            {s.faqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3 className="faq-q">{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Related ids={s.related} />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
