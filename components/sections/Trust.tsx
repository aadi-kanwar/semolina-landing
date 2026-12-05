import { Dialogue } from "@/components/Dialogue";
import { trust } from "@/lib/content";

export function Trust() {
  return (
    <section id="security" className="container section" aria-labelledby="trust-title">
      <Dialogue
        eyebrow="Data & security"
        id="trust-title"
        ask="Is my customers' data safe with you?"
        reply="Your customer data stays scoped to your workspace."
        sub="Where your conversations live, who can see them, and who handles payments. Plain answers, no badges we haven't earned."
      />
      <div className="grid-3 proof">
        {trust.map((t) => (
          <article key={t.title} className="sd-card" style={{ display: "flex", flexDirection: "column" }}>
            <h3 className="title-s">{t.title}</h3>
            <p className="body card-body">{t.body}</p>
            <a className="arrow-link" href={t.href} style={{ marginTop: "auto", paddingTop: 18 }}>{t.cta} →</a>
          </article>
        ))}
      </div>
    </section>
  );
}
