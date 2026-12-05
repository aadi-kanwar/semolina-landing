import { Dialogue } from "@/components/Dialogue";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="container section" aria-labelledby="faq-title">
      <Dialogue
        eyebrow="Frequently asked questions"
        id="faq-title"
        ask="Okay. What's the catch?"
        reply="AI support agent FAQ: the fine print, kept short."
      />
      <div className="sd-card sd-faq proof" style={{ padding: "8px 30px" }}>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary><h3 className="faq-q">{f.q}</h3></summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
