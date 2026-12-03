import { Header } from "@/components/Header";
import { Hero } from "@/components/sections/Hero";
import { Platform } from "@/components/sections/Platform";
import { Solutions } from "@/components/sections/Solutions";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { Pricing } from "@/components/sections/Pricing";
import { Marketplace } from "@/components/sections/Marketplace";
import { Trust } from "@/components/sections/Trust";
import { Faq } from "@/components/sections/Faq";
import { Closing, Footer } from "@/components/sections/Closing";

// Section order follows semolina.io: hero → platform → go live → solutions → analytics →
// pillars → setup → capabilities → pricing → marketplace → trust, then the pricing page's
// testimonials and FAQ, and the closing CTA / contact.
export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Platform />
        <Solutions />
        <HowItWorks />
        <Pricing />
        <Marketplace />
        <Trust />
        <Faq />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
