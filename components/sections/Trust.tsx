import { Dialogue } from "@/components/Dialogue";
import { testimonials, trust } from "@/lib/content";

export function Trust() {
  return (
    <>
      <section id="security" className="container section" aria-labelledby="trust-title">
        <Dialogue
          id="trust-title"
          ask="Where does my customers' data end up?"
          reply="In your workspace. Nowhere else."
          sub="Where your conversations live, who can reach them, and who handles the money. No badges we have not earned."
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

      <section id="customers" className="container section" aria-labelledby="quotes-title">
        <Dialogue id="quotes-title" ask="Who else is using it?" reply="Here's what teams told us." />
        <div className="grid-3 proof">
          {testimonials.map((t) => (
            <figure key={t.name} className="sd-card sd-card-placeholder" style={{ margin: 0 }}>
              <div className="caption" style={{ marginBottom: 14 }}>[CONFIRM · real customer, name and result]</div>
              <blockquote className="quote" style={{ margin: 0 }}>“{t.quote}”</blockquote>
              <figcaption>
                <div className="quote-by">{t.name}</div>
                <div className="body-s">{t.role}</div>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </>
  );
}
