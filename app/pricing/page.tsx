import { Header } from "@/components/Header";
import { Dialogue } from "@/components/Dialogue";
import { Breadcrumbs, Related } from "@/components/SolutionPage";
import { Pricing } from "@/components/sections/Pricing";
import { Closing, Footer } from "@/components/sections/Closing";
import { faqs, links } from "@/lib/content";
import { breadcrumbLd, faqLd, JsonLd, organizationLd, pageMeta, softwareLd } from "@/lib/seo";

export const metadata = pageMeta({
  path: "/pricing",
  title: "Semolina Pricing: AI Customer Support Plans from $0 a Month",
  description:
    "Compare Semolina plans: Free, Hobby $25, Pro $100 and Enterprise. AI chat on every plan, phone support from Hobby, call campaigns on Pro. No card to start.",
  image: "/og/pricing.png",
  imageAlt: "Semolina pricing: AI customer support plans from $0 a month",
});

// Billing and plan questions from the main FAQ.
const billing = faqs.filter((f) =>
  /free plan|upgrade|downgrade|cancel|connected website|invoices|custom contracts|small businesses/i.test(f.q),
);
const trail = [
  { name: "Home", path: "/" },
  { name: "Pricing", path: "/pricing" },
];

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[organizationLd, softwareLd(), faqLd(billing), breadcrumbLd(trail)]} />
      <Header />
      <main>
        <section className="container" aria-labelledby="page-title">
          <Breadcrumbs trail={trail} />
          <div className="page-intro">
            <span className="sd-pill">Pricing · monthly plans</span>
            <h1 id="page-title" className="display-xl">Pricing for AI customer support, from $0 a month</h1>
            <p className="body-l">
              Every plan includes the AI chat assistant, conversation history and the analytics dashboard. Add the AI
              voice agent for phone calls from Hobby, and outbound call campaigns on Pro. Start free, with no card required.
            </p>
            <div className="sd-row hero-ctas">
              <a className="sd-btn sd-btn-primary" href={links.getStarted}>Start free, no card needed</a>
              <a className="sd-btn sd-btn-secondary" href={links.bookCall}>Talk to us about Enterprise</a>
            </div>
          </div>
        </section>

        <Pricing />

        <section id="billing-faq" className="container section" aria-labelledby="billing-title">
          <Dialogue
            eyebrow="Billing questions"
            id="billing-title"
            ask="How does billing actually work?"
            reply="Plans, upgrades and invoices, answered."
          />
          <div className="sd-card sd-faq proof" style={{ padding: "8px 30px" }}>
            {billing.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3 className="faq-q">{f.q}</h3></summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <Related ids={["shopify", "ai-phone-agent", "saas", "services"]} title="See Semolina for your business" />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
