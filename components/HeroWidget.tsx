"use client";

import { useEffect, useRef, useState } from "react";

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
    trace: ['knowledge.search("shipping")', 'shopify.getOrder("4821")'],
  },
  {
    label: "Refunds",
    time: "09:12 · Monday",
    user: "I was charged twice. I need a refund.",
    agent: "I can see two payments on the same invoice. That's covered by the refund policy, so I've passed it to billing with the details.",
    trace: ['knowledge.search("refund policy")', 'stripe.getInvoice("in_1Q…")', "slack.alert(#support-escalations)"],
  },
  {
    label: "Escalation",
    time: "14:05 · Wednesday",
    user: "Can I talk to a person, please?",
    agent: "Of course. The team has been alerted and will pick this thread up right here.",
    trace: ["slack.alert(#support-escalations)", "thread status · Escalated"],
  },
  {
    label: "Campaigns",
    time: "Outbound · voice",
    user: "Renewal reminders · 420 calls scheduled",
    agent: "Calling through Vapi. 318 completed so far. Results land in the same inbox as chat.",
    trace: ['vapi.campaign("renewal-reminders")', "318 / 420 completed"],
  },
];

// Timeline of one scene, in ms: question, then each lookup, then typing, then the reply.
const STEP = 700;
const TYPING = 1100;
const timing = (s: Scene) => {
  const reply = STEP + s.trace.length * STEP + TYPING;
  return { reply, total: reply + 3200 + s.agent.length * 20 };
};
const TICK = 100;

export function HeroWidget() {
  const [i, setI] = useState(0);
  const [t, setT] = useState(0); // ms into the current scene
  const [paused, setPaused] = useState(false);
  const [auto, setAuto] = useState(true); // false: reduced motion, show whole scenes
  const [onScreen, setOnScreen] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  const s = scenes[i];
  const { reply, total } = timing(s);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) setAuto(false);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.2 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const running = auto && !paused && onScreen;
  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setT((x) => x + TICK), TICK);
    return () => clearInterval(id);
  }, [running]);

  // Move to the next scene when this one has played out.
  useEffect(() => {
    if (t < total) return;
    setI((x) => (x + 1) % scenes.length);
    setT(0);
  }, [t, total]);

  // Keep the active tab in view inside the tab row (phones), without scrolling the page.
  const tabsRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const row = tabsRef.current;
    const tab = row?.children[i] as HTMLElement | undefined;
    if (!row || !tab || row.scrollWidth <= row.clientWidth) return;
    row.scrollTo({ left: tab.offsetLeft - row.offsetLeft - 8, behavior: "smooth" });
  }, [i]);

  const pick = (idx: number) => {
    setI(idx);
    setT(0);
  };

  // What is on screen at time t (everything, when not auto-playing).
  const end = auto ? t : total;
  const linesDone = Math.max(0, Math.min(s.trace.length, Math.floor((end - STEP) / STEP) + 1));
  const typing = end >= STEP + s.trace.length * STEP && end < reply;
  const replied = end >= reply;
  const progress = auto ? Math.min(1, t / total) : 0;

  return (
    <div className="hero-stage">
      <div className="mo-peek" aria-hidden="true">
        <img src="/mo/mo-peek.webp" alt="" width={381} height={344} />
      </div>
      <a className="mo-hi" href="/mo">
        <span className="mo-hi-long">Hi, I&apos;m Mo. Meet me</span>
        <span className="mo-hi-short">Meet Mo</span> <span aria-hidden="true">→</span>
      </a>
      <div ref={ref} className="widget" aria-label="Sample Semolina agent conversation">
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
        <div className="widget-tabs">
          <div ref={tabsRef} className="widget-tablist" role="tablist" aria-label="Sample flows">
            {scenes.map((sc, idx) => (
              <button
                key={sc.label}
                type="button"
                role="tab"
                className="sd-chip sd-chip-sm tab-auto"
                aria-selected={idx === i}
                onClick={() => pick(idx)}
              >
                {sc.label}
                {idx === i && auto ? (
                  <i className="tab-progress" style={{ transform: `scaleX(${progress})` }} aria-hidden="true" />
                ) : null}
              </button>
            ))}
          </div>
          {auto ? (
            <button
              type="button"
              className="widget-pause"
              aria-label={paused ? "Play the demo" : "Pause the demo"}
              aria-pressed={paused}
              onClick={() => setPaused((p) => !p)}
            >
              {paused ? (
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><path d="M1 0.5v11l8.5-5.5z" fill="currentColor" /></svg>
              ) : (
                <svg width="10" height="12" viewBox="0 0 10 12" aria-hidden="true"><rect x="1" width="3" height="12" rx="1" fill="currentColor" /><rect x="6" width="3" height="12" rx="1" fill="currentColor" /></svg>
              )}
            </button>
          ) : null}
        </div>
        <div className="widget-body" role="tabpanel" aria-live={running ? "off" : "polite"}>
          <div className="msg-user">{s.user}</div>
          {linesDone > 0 || typing || replied ? (
            <div className="trace">
              {s.trace.slice(0, linesDone).map((x) => (
                <div key={x} className="trace-in"><span className="trace-ok" aria-hidden="true">✓</span> {x}</div>
              ))}
              {typing ? (
                <div className="trace-in trace-now"><span className="trace-blink" aria-hidden="true">●</span> writing reply…</div>
              ) : null}
            </div>
          ) : null}
          {typing ? (
            <div className="msg-agent msg-typing" aria-label="Agent is typing"><i /><i /><i /></div>
          ) : null}
          {replied ? <div className="msg-agent trace-in">{s.agent}</div> : null}
        </div>
        <div className="widget-foot">
          <span className="caption">Sample flow{auto ? " · plays by itself" : ""} · {i + 1} of {scenes.length}</span>
          <span className="caption">One script tag</span>
        </div>
      </div>
    </div>
  );
}
