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
import { faqs } from "@/lib/content";
import { faqLd, JsonLd, organizationLd, softwareLd, websiteLd } from "@/lib/seo";

// Structured data mirrors visible content only (plans with public prices, FAQ).
const jsonLd = [organizationLd, websiteLd, softwareLd(), faqLd(faqs)];

export default function Home() {
  return (
    <>
      <JsonLd data={jsonLd} />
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
