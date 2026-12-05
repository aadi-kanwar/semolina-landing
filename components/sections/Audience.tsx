import { AudiencePicker } from "@/components/AudiencePicker";
import { Dialogue } from "@/components/Dialogue";

export function Audience() {
  return (
    <section id="who-its-for" className="container section" aria-labelledby="who-title">
      <Dialogue
        eyebrow="Who it's for"
        id="who-title"
        ask="Is this really for a business like mine?"
        reply="Yes. AI customer support for any business customers message or call."
        sub="Online store, software company, local service business or large team: the same AI agent sets up around the way you work."
      />
      <div className="proof">
        <AudiencePicker />
      </div>
    </section>
  );
}
