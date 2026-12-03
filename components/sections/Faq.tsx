import { Dialogue } from "@/components/Dialogue";
import { faqs } from "@/lib/content";

export function Faq() {
  return (
    <section id="faq" className="container section" aria-labelledby="faq-title">
      <Dialogue id="faq-title" ask="Okay. What's the catch?" reply="Read the fine print. It's short." />
      <div className="sd-card sd-faq proof" style={{ padding: "8px 30px" }}>
        {faqs.map((f, i) => (
          <details key={f.q} open={i === 0}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
