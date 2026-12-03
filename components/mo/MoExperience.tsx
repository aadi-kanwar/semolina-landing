"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MoStage, type MoHandle, type MoMood, type MoMove, type MoPose } from "./MoStage";

type Act = MoMove | MoPose;
import { chapters, moves, pokes, tickets, type Ticket } from "./moContent";
import { links } from "@/lib/content";

type Line = { text: string; key: number };

export function MoExperience() {
  const mo = useRef<MoHandle>(null);
  const [line, setLine] = useState<Line>({ text: "Hi! I'm Mo, your Semolina agent.", key: 0 });
  const [active, setActive] = useState(chapters[0].id);
  const [ringing, setRinging] = useState(false);
  const [voice, setVoice] = useState(false);
  const voiceRef = useRef(voice);
  voiceRef.current = voice;
  const pokeIdx = useRef(0);

  const say = useCallback((text: string) => {
    setLine((l) => ({ text, key: l.key + 1 }));
    if (voiceRef.current && typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text.replace("semolina dot io", "semolina dot eye oh"));
      u.pitch = 1.35;
      u.rate = 1.02;
      window.speechSynthesis.speak(u);
    }
  }, []);

  const act = useCallback(
    (move: Act, text?: string, mood?: MoMood) => {
      mo.current?.play(move, mood);
      if (text) say(text);
    },
    [say],
  );

  // Mo reacts as each chapter scrolls into the middle of the screen.
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-chapter]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.getAttribute("data-chapter")!;
          setActive((prev) => {
            if (prev === id) return prev;
            if (id === "desk") act("Point", "Your turn. Send me a customer!");
            else if (id === "hire") act("Dance", "Try me free, at semolina dot io!");
            else {
              const c = chapters.find((x) => x.id === id);
              if (c) {
                act(c.move, c.line, c.mood);
                setRinging(!!c.phoneRings);
              }
            }
            if (!chapters.find((x) => x.id === id)?.phoneRings) setRinging(false);
            return id;
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [act]);

  const poke = () => {
    const p = pokes[pokeIdx.current++ % pokes.length];
    act(p.move, p.line, p.mood);
  };

  const ding = () => act("Jump", "Ding! Coming!", "surprised");

  const answerPhone = () => {
    setRinging(false);
    act("Phone", "Hello! You've reached the front desk. How can I help?");
  };

  return (
    <div className="mo-root">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Fredoka:wght@500;600;700&family=Nunito:wght@400;600;700;800&display=swap" />

      <header className="mo-top">
        <a href="/" className="mo-brand">
          <span className="mo-brand-dot" aria-hidden="true" />
          Semolina
        </a>
        <div className="mo-top-actions">
          <button type="button" className={`mo-voice${voice ? " on" : ""}`} aria-pressed={voice} onClick={() => setVoice((v) => !v)}>
            {voice ? "Mo's voice: on" : "Let Mo talk"}
          </button>
          <a className="mo-btn mo-btn-small" href={links.getStarted}>Hire Mo free</a>
        </div>
      </header>

      <div className="mo-layout">
        {/* ---------- The front desk (sticky) ---------- */}
        <div className="mo-stage-col">
          <div className="mo-stage">
            <div className="mo-sky" aria-hidden="true">
              <span className="mo-bubble-bg b1" /><span className="mo-bubble-bg b2" /><span className="mo-bubble-bg b3" />
            </div>
            <p key={line.key} className="mo-speech" aria-live="polite">{line.text}</p>
            <MoStage ref={mo} className="mo-canvas" onPoke={poke} />
            <div className="mo-desk" >
              <div className="mo-desk-top">
                <button type="button" className="mo-bell" onClick={ding} aria-label="Ring the desk bell">
                  <span />
                </button>
                <span className="mo-desk-sign">FRONT DESK · MO ON DUTY</span>
                <button
                  type="button"
                  className={`mo-phone${ringing ? " ringing" : ""}`}
                  onClick={answerPhone}
                  aria-label={ringing ? "Phone ringing, let Mo answer" : "Desk phone"}
                >
                  <span className="mo-phone-handset" />
                </button>
              </div>
              <div className="mo-desk-band"><i /><i /><i /><i /><i /><i /><i /><i /></div>
            </div>
          </div>
          <div className="mo-dock" role="group" aria-label="Make Mo move">
            {moves.map((m) => (
              <button key={m.move} type="button" className="mo-chip" onClick={() => act(m.move, undefined, m.mood)}>
                {m.img ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={m.img} alt="" width={28} height={36} />
                ) : null}
                {m.label}
              </button>
            ))}
          </div>
          <p className="mo-hint">Psst: click Mo, ring the bell, or answer the phone.</p>
        </div>

        {/* ---------- The story ---------- */}
        <main className="mo-story">
          {chapters.map((c, i) => (
            <section key={c.id} data-chapter={c.id} className={`mo-chapter${active === c.id ? " is-active" : ""}`} aria-labelledby={`ch-${c.id}`}>
              <span className="mo-kicker">{String(i + 1).padStart(2, "0")} · {c.kicker}</span>
              {i === 0 ? (
                <h1 id={`ch-${c.id}`} className="mo-h1">{c.title}</h1>
              ) : (
                <h2 id={`ch-${c.id}`} className="mo-h2">{c.title}</h2>
              )}
              <p className="mo-body">{c.body}</p>
              {c.tag ? <span className="mo-tag">{c.tag}</span> : null}
              {i === 0 ? (
                <div className="mo-row">
                  <a className="mo-btn" href={links.getStarted}>Hire Mo free</a>
                  <a className="mo-btn mo-btn-ghost" href="#desk">Try the front desk ↓</a>
                </div>
              ) : null}
              {c.phoneRings ? (
                <button type="button" className="mo-btn mo-btn-ghost" onClick={answerPhone} style={{ marginTop: 18 }}>
                  Let Mo answer the call
                </button>
              ) : null}
            </section>
          ))}

          <section id="desk" data-chapter="desk" className="mo-chapter mo-chapter-wide" aria-labelledby="desk-title">
            <span className="mo-kicker">08 · Your turn</span>
            <h2 id="desk-title" className="mo-h2">Run the front desk with Mo.</h2>
            <p className="mo-body">Customers are lining up. Send each one to Mo and watch what happens.</p>
            <FrontDesk act={act} />
          </section>
        </main>
      </div>

      <section data-chapter="hire" className="mo-hire" aria-labelledby="hire-title">
        <div className="mo-hire-inner">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className="mo-hire-img" src="/mo/mo-jump.webp" alt="Mo jumping with excitement" width={400} height={520} />
          <div>
            <span className="mo-kicker mo-kicker-light">Hiring now</span>
            <h2 id="hire-title" className="mo-h1 mo-light">Put Mo on your front desk tonight.</h2>
            <p className="mo-body mo-light-body">
              Start free with Mo on your website chat. Add Mo&apos;s voice for phone calls from $25 a month on Hobby, and
              outbound call campaigns on Pro.
            </p>
            <div className="mo-row">
              <a className="mo-btn mo-btn-white" href={links.getStarted}>Try Mo free</a>
              <a className="mo-btn mo-btn-ghost-light" href={links.bookCall}>Book a 30-minute demo</a>
            </div>
            <p className="mo-fine">Free plan · no card required · semolina.io</p>
          </div>
        </div>
      </section>

      <footer className="mo-foot">
        <a href="/">← Back to Semolina</a>
        <span>Mo is Semolina&apos;s AI agent mascot. Conversations on this page are samples.</span>
      </footer>
    </div>
  );
}

/* ---------- Front desk simulator ---------- */

function FrontDesk({ act }: { act: (m: Act, t?: string, mood?: MoMood) => void }) {
  const [done, setDone] = useState<string[]>([]);
  const [current, setCurrent] = useState<Ticket | null>(null);
  const [stage, setStage] = useState<"idle" | "typing" | "answered">("idle");
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const queue = tickets.filter((t) => !done.includes(t.id) && t.id !== current?.id);
  const byMo = done.filter((id) => tickets.find((t) => t.id === id)?.outcome === "mo").length;
  const byTeam = done.length - byMo;
  const allDone = done.length === tickets.length;

  useEffect(() => () => { if (timer.current) clearTimeout(timer.current); }, []);

  const send = (t: Ticket) => {
    if (stage === "typing") return;
    if (current && stage === "answered") setDone((d) => [...d, current.id]);
    setCurrent(t);
    setStage("typing");
    act(t.channel === "Call" ? "Phone" : "Idle", t.channel === "Call" ? "Ring ring? Got it!" : "Ooh, a new message!");
    timer.current = setTimeout(() => {
      setStage("answered");
      act(t.move, t.outcome === "team" ? "This one needs a human. Pinging your team!" : pickCheer(), t.mood);
    }, 1300);
  };

  const finish = () => {
    if (!current) return;
    const next = [...done, current.id];
    setDone(next);
    setCurrent(null);
    setStage("idle");
    if (next.length === tickets.length) act("Dance", "Queue cleared! Dance break!");
  };

  const reset = () => {
    setDone([]);
    setCurrent(null);
    setStage("idle");
    act("Wave", "Doors open again. Bring them in!");
  };

  return (
    <div className="desk-sim">
      <div className="desk-score" aria-live="polite">
        <div><b>{byMo}</b><span>handled by Mo</span></div>
        <div><b>{byTeam}</b><span>sent to your team</span></div>
        <div><b>{tickets.length - done.length - (current ? 1 : 0)}</b><span>waiting</span></div>
      </div>

      <div className="desk-grid">
        <div className="desk-queue">
          <p className="desk-label">Waiting room</p>
          {queue.length === 0 && !current ? (
            allDone ? (
              <div className="desk-empty">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/mo/mo-sitting.webp" alt="Mo sitting, relaxed" width={120} height={156} />
                <p>All caught up. Mo&apos;s taking five.</p>
                <button type="button" className="mo-btn mo-btn-small" onClick={reset}>Open the doors again</button>
              </div>
            ) : null
          ) : null}
          {queue.map((t) => (
            <button key={t.id} type="button" className="ticket" onClick={() => send(t)} disabled={stage === "typing"}>
              <span className={`ticket-ch ${t.channel === "Call" ? "call" : ""}`}>{t.channel}</span>
              <span className="ticket-main">
                <b>{t.who}</b>
                <span>{t.ask}</span>
              </span>
              <span className="ticket-time">{t.time}</span>
            </button>
          ))}
        </div>

        <div className="desk-convo">
          <p className="desk-label">{current ? `${current.channel} · ${current.time}` : "Conversation"}</p>
          {!current ? (
            <p className="desk-placeholder">Tap a customer in the waiting room to send them to Mo.</p>
          ) : (
            <div className="convo">
              <div className="convo-cust">{current.ask}</div>
              {stage === "typing" ? (
                <div className="convo-mo typing" aria-label="Mo is typing"><i /><i /><i /></div>
              ) : (
                <>
                  <div className="convo-mo">{current.reply}</div>
                  <div className="convo-trace">
                    {current.trace.map((t) => <span key={t}>→ {t}</span>)}
                  </div>
                  <div className={`convo-outcome ${current.outcome}`}>
                    {current.outcome === "mo" ? "Resolved by Mo" : "Handed to your team"}
                  </div>
                  <button type="button" className="mo-btn mo-btn-small" onClick={finish}>Next customer →</button>
                </>
              )}
            </div>
          )}
        </div>
      </div>
      <p className="desk-note">Sample customers at a sample business. Your Mo answers from your own documents and tools.</p>
    </div>
  );
}

const cheers = ["Done! Next!", "Easy one!", "Sorted. That's where I come in!", "Happy customer!"];
let cheerI = 0;
function pickCheer() {
  return cheers[cheerI++ % cheers.length];
}
