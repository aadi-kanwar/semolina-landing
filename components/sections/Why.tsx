import { Dialogue } from "@/components/Dialogue";
import { reasons } from "@/lib/content";

export function Why() {
  return (
    <section id="why-semolina" className="container section" aria-labelledby="why-title">
      <Dialogue
        eyebrow="Why Semolina"
        id="why-title"
        ask="My customers hate chatbots. Why would this be any different?"
        reply="An AI chatbot that answers from your facts and knows when to get you."
      />
      <div className="grid-3 proof">
        {reasons.map((r, i) => (
          <article key={r.title} className={`sd-card${i === 2 ? " sd-card-inverse" : ""}`}>
            <p className="sd-eyebrow">{r.eyebrow}</p>
            <h3 className="title-s card-title">{r.title}</h3>
            <p className="body card-body" style={i === 2 ? { color: "var(--text-inverse-body)" } : undefined}>{r.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
