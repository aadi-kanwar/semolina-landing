"use client";

import { useState } from "react";

type Scene = {
  label: string;
  time: string;
  user: string;
  agent: string;
  trace: string[];
};

// Sample flows built from what semolina.io says the agent does.
const scenes: Scene[] = [
  {
    label: "Chat",
    time: "21:40 · after hours",
    user: "Where is my order #4821?",
    agent: "Order #4821 is out for delivery today.",
    trace: ['→ knowledge.search("shipping")', '→ shopify.getOrder("4821")', "→ reply sent · 320ms"],
  },
  {
    label: "Refunds",
    time: "09:12 · Monday",
    user: "I was charged twice. I need a refund.",
    agent: "I can see two payments on the same invoice. That's covered by the refund policy, so I've passed it to billing with the details.",
    trace: ['→ knowledge.search("refund policy")', '→ stripe.getInvoice("in_1Q…")', "→ slack.alert(#support-escalations)"],
  },
  {
    label: "Escalation",
    time: "14:05 · Wednesday",
    user: "Can I talk to a person, please?",
    agent: "Of course. The team has been alerted and will pick this thread up right here.",
    trace: ["→ slack.alert(#support-escalations)", "→ thread status · Escalated"],
  },
  {
    label: "Campaigns",
    time: "Outbound · voice",
    user: "Renewal reminders · 420 calls scheduled",
    agent: "Calling through Vapi. 318 completed so far. Results land in the same inbox as chat.",
    trace: ['→ vapi.campaign("renewal-reminders")', "→ 318 / 420 completed"],
  },
];

export function HeroWidget() {
  const [i, setI] = useState(0);
  const s = scenes[i];
  return (
    <div className="widget" aria-label="Sample Semolina agent conversation">
      <div className="widget-head">
        <span className="sd-av sd-av-mo" style={{ width: 34, height: 34 }} aria-hidden="true">Mo</span>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15 }}>Your support agent</div>
          <div className="sd-status" style={{ fontSize: 11 }}>
            <span className="dot-live" aria-hidden="true">●</span> replies instantly
          </div>
        </div>
        <span className="sd-status" style={{ marginLeft: "auto", fontSize: 11 }}>{s.time}</span>
      </div>
      <div className="widget-tabs" role="tablist" aria-label="Sample flows">
        {scenes.map((sc, idx) => (
          <button
            key={sc.label}
            type="button"
            role="tab"
            className="sd-chip sd-chip-sm"
            aria-selected={idx === i}
            onClick={() => setI(idx)}
          >
            {sc.label}
          </button>
        ))}
      </div>
      <div className="widget-body" role="tabpanel" aria-live="polite">
        <div className="msg-user">{s.user}</div>
        <div className="msg-agent">{s.agent}</div>
        <div className="trace">
          {s.trace.map((t) => (
            <div key={t}>{t}</div>
          ))}
        </div>
      </div>
      <div className="widget-foot">
        <span className="caption">Sample flow · Shopify · Stripe · Slack · Vapi</span>
        <span className="caption">One script tag</span>
      </div>
    </div>
  );
}
