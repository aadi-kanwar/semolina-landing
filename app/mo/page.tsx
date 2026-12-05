import { MoExperience } from "@/components/mo/MoExperience";
import { moFaqs } from "@/components/mo/moContent";
import { breadcrumbLd, faqLd, JsonLd, organizationLd, pageMeta } from "@/lib/seo";
import { site } from "@/lib/content";
import "./mo.css";

export const metadata = pageMeta({
  path: "/mo",
  title: "Meet Mo: Semolina's AI Front Desk Agent for Chat & Calls",
  description:
    "Mo is Semolina's AI front desk agent: an AI receptionist that answers website chat and phone calls, looks up orders and gets your team when needed.",
  image: "/og/mo.jpg",
  imageAlt: "Mo, Semolina's AI front desk agent, waving",
});

const trail = [
  { name: "Home", path: "/" },
  { name: "Meet Mo", path: "/mo" },
];

const pageLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Meet Mo, Semolina's AI front desk agent",
  url: `${site.url}/mo`,
  about: { "@id": `${site.url}/#software` },
  publisher: { "@id": `${site.url}/#organization` },
  primaryImageOfPage: `${site.url}/og/mo.jpg`,
};

export default function MoPage() {
  return (
    <>
      <JsonLd data={[organizationLd, pageLd, faqLd(moFaqs.map(({ q, a }) => ({ q, a }))), breadcrumbLd(trail)]} />
      <MoExperience />
    </>
  );
}
