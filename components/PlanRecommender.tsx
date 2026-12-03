"use client";

import { useState } from "react";
import { plans, type PlanName } from "@/lib/content";

type Sites = "1" | "2–5" | "More than 5";
type YesNo = "No" | "Yes";

function Choice<T extends string>({ label, options, value, onChange }: { label: string; options: T[]; value: T; onChange: (v: T) => void }) {
  return (
    <fieldset className="rec-q">
      <legend className="title-xs">{label}</legend>
      <div className="sd-row" style={{ gap: 8, marginTop: 10 }}>
        {options.map((o) => (
          <button key={o} type="button" className="sd-chip" aria-pressed={o === value} onClick={() => onChange(o)}>
            {o}
          </button>
        ))}
      </div>
    </fieldset>
  );
}

export function PlanRecommender() {
  const [sites, setSites] = useState<Sites>("1");
  const [calls, setCalls] = useState<YesNo>("No");
  const [docs, setDocs] = useState<YesNo>("No");
  const [campaigns, setCampaigns] = useState<YesNo>("No");

  let name: PlanName = "Free";
  let why = "One website and an AI chat assistant are free. No card needed.";
  if (sites === "More than 5") {
    name = "Enterprise";
    why = "More than 5 websites needs higher limits, which Enterprise covers.";
  } else if (sites === "2–5" || campaigns === "Yes") {
    name = "Pro";
    why = sites === "2–5" ? "Pro connects up to 5 websites." : "Call campaigns come with Pro.";
  } else if (calls === "Yes" || docs === "Yes") {
    name = "Hobby";
    why = calls === "Yes" ? "Phone calls start on Hobby." : "Uploading your own files and styling the widget start on Hobby.";
  }
  const plan = plans.find((p) => p.name === name)!;

  return (
    <div className="recommender">
      <div className="sd-card rec-questions">
        <p className="sd-eyebrow">Answer four quick questions</p>
        <Choice label="How many websites?" options={["1", "2–5", "More than 5"] as Sites[]} value={sites} onChange={setSites} />
        <Choice label="Should it answer phone calls?" options={["No", "Yes"] as YesNo[]} value={calls} onChange={setCalls} />
        <Choice label="Train it on your own files, in your brand colours?" options={["No", "Yes"] as YesNo[]} value={docs} onChange={setDocs} />
        <Choice label="Run call campaigns, like reminders to many customers?" options={["No", "Yes"] as YesNo[]} value={campaigns} onChange={setCampaigns} />
      </div>
      <div className="rec-result" aria-live="polite">
        <p className="sd-eyebrow">Recommended for you</p>
        <p className="title-l">{plan.name}</p>
        <p className="sd-stat" style={{ fontSize: 56 }}>
          {plan.price}
          {plan.unit ? <small>{plan.unit}</small> : null}
        </p>
        <p style={{ color: "var(--text-inverse-body)", lineHeight: 1.6 }}>{why}</p>
        <a className="sd-btn" style={{ background: "var(--gold)", color: "var(--ink)", fontWeight: 700 }} href={plan.href}>
          {plan.cta}
        </a>
        <p className="caption" style={{ textAlign: "center", color: "var(--text-inverse-muted)" }}>
          Billed monthly · change or cancel any time
        </p>
      </div>
    </div>
  );
}
