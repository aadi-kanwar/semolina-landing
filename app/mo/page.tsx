import type { Metadata } from "next";
import { MoExperience } from "@/components/mo/MoExperience";
import "./mo.css";

export const metadata: Metadata = {
  title: "Meet Mo — Semolina's AI Front Desk Agent for Chat & Calls",
  description:
    "Mo is Semolina's friendly AI agent. Mo answers your website chat and phone calls, looks up orders and invoices, shares your booking link, and gets your team when a person is needed. Try Mo free.",
  alternates: { canonical: "/mo" },
  openGraph: {
    title: "Meet Mo — your AI front desk",
    description: "Answers chat and calls, looks things up, books customers in, and knows when to get you.",
    url: "https://www.semolina.io/mo",
    images: [{ url: "/mo/mo-wave.webp", width: 400, height: 520, alt: "Mo, the Semolina agent, waving" }],
  },
};

export default function MoPage() {
  return <MoExperience />;
}
