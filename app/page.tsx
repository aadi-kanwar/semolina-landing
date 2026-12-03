import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Audience } from "@/components/sections/Audience";
import { Why } from "@/components/sections/Why";
import { Setup } from "@/components/sections/Setup";
import { Features } from "@/components/sections/Features";
import { Integrations } from "@/components/sections/Integrations";
import { Pricing } from "@/components/sections/Pricing";
import { Trust } from "@/components/sections/Trust";
import { Faq } from "@/components/sections/Faq";
import { Closing, Footer } from "@/components/sections/Closing";
import { faqs, plans, site } from "@/lib/content";

// Structured data mirrors visible content only (plans with public prices, FAQ).
const jsonLd = [
  {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: site.name,
    url: site.url,
  },
  {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: site.name,
    url: site.url,
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    description: site.description,
    offers: plans
      .filter((p) => p.price.startsWith("$"))
      .map((p) => ({
        "@type": "Offer",
        name: p.name,
        price: p.price.replace("$", ""),
        priceCurrency: "USD",
        description: p.blurb,
      })),
  },
  {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  },
];

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header />
      <main>
        <Hero />
        <Audience />
        <Why />
        <Setup />
        <Features />
        <Integrations />
        <Pricing />
        <Trust />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
