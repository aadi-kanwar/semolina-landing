import type { Metadata } from "next";
import { plans, site, type PlanName } from "@/lib/content";

/** Page metadata with matching canonical, Open Graph and Twitter tags. */
export function pageMeta({
  path,
  title,
  description,
  image,
  imageAlt,
}: {
  path: string; // "/" or "/shopify"
  title: string;
  description: string;
  image: string; // "/og/home.png", 1200×630
  imageAlt: string;
}): Metadata {
  const url = path === "/" ? `${site.url}/` : `${site.url}${path}`;
  const images = [{ url: image, width: 1200, height: 630, alt: imageAlt }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName: site.name, title, description, images },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const organizationLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: `${site.url}/`,
  description: "Semolina makes an AI customer support agent for website chat and phone calls.",
};

export const websiteLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${site.url}/#website`,
  name: site.name,
  url: `${site.url}/`,
  publisher: { "@id": `${site.url}/#organization` },
};

/** The product, with the public monthly plans as offers. */
export function softwareLd(only?: PlanName[]) {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${site.url}/#software`,
    name: site.name,
    url: `${site.url}/`,
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "AI customer support",
    operatingSystem: "Web",
    description: site.description,
    publisher: { "@id": `${site.url}/#organization` },
    offers: plans
      .filter((p) => p.price.startsWith("$") && (!only || only.includes(p.name)))
      .map((p) => ({
        "@type": "Offer",
        name: p.name,
        description: p.blurb,
        url: `${site.url}/pricing`,
        price: p.price.replace("$", ""),
        priceCurrency: "USD",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price: p.price.replace("$", ""),
          priceCurrency: "USD",
          unitText: "MONTH",
          referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
        },
      })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function breadcrumbLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.name,
      item: t.path === "/" ? `${site.url}/` : `${site.url}${t.path}`,
    })),
  };
}

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}
