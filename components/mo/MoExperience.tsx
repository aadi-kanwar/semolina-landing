"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MoStage, type MoHandle, type MoMood } from "./MoStage";
import { chapters, fidgets, lineAudio, lineText, moFaqs, tickets, type Act, type LineId, type Ticket, type Toast } from "./moContent";
import { links } from "@/lib/content";

type FeedItem = { key: number; t: Ticket; state: "typing" | "done" };

const PARTICLES = Array.from({ length: 26 }, (_, i) => i);

export function MoExperience() {
  const mo = useRef<MoHandle>(null);
  const audio = useRef<HTMLAudioElement | null>(null);
  const [sound, setSound] = useState(false);
  const soundRef = useRef(false);
  soundRef.current = sound;
  const [line, setLine] = useState<{ id: LineId; key: number }>({ id: "hello", key: 0 });
  const [active, setActive] = useState<string>("hello");
  const [toasts, setToasts] = useState<Toast[]>(chapters[0].toasts);
  const lastAct = useRef(Date.now());
  const busy = useRef(false); // true while the front desk feed is running

  /* ---------- voice ---------- */
  const speak = useCallback((id: LineId) => {
    setLine((l) => ({ id, key: l.key + 1 }));
    if (!soundRef.current) return;
    if (!audio.current) audio.current = new Audio();
    const a = audio.current;
    a.pause();
    a.src = lineAudio(id);
    a.currentTime = 0;
    a.play().catch(() => {});
  }, []);

  const act = useCallback(
    (move: Act, id?: LineId, mood?: MoMood) => {
      lastAct.current = Date.now();
      mo.current?.play(move, mood);
      if (id) speak(id);
    },
    [speak],
  );

  const toggleSound = () => {
    const next = !sound;
    setSound(next);
    soundRef.current = next;
    if (next) {
      speak(line.id);
    } else {
      audio.current?.pause();
    }
  };

  const hearMo = () => {
    setSound(true);
    soundRef.current = true;
    act("Wave", "hello");
  };

  /* ---------- scroll: Mo reacts to each chapter on his own ---------- */
  useEffect(() => {
    const els = document.querySelectorAll<HTMLElement>("[data-chapter]");
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          const id = e.target.getAttribute("data-chapter")!;
          setActive((prev) => {
            if (prev === id) return prev;
            const c = chapters.find((x) => x.id === id);
            if (c) {
              act(c.move, c.id, c.mood);
              setToasts(c.toasts);
            } else if (id === "desk") {
              setToasts([]);
              act("Jump", "desk", "surprised");
            } else if (id === "hire") {
              setToasts([{ icon: "✓", title: "Free plan", meta: "No card required", tone: "ok" }]);
              act("Dance", "hire");
            }
            return id;
          });
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [act]);

  /* ---------- little fidgets when nothing is happening ---------- */
  useEffect(() => {
    let i = 0;
    const id = setInterval(() => {
      if (busy.current || Date.now() - lastAct.current < 9000) return;
      const f = fidgets[i++ % fidgets.length];
      lastAct.current = Date.now();
      mo.current?.play(f.move, f.mood);
    }, 1500);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="mo-root">
      <link
        rel="stylesheet"
        precedence="default"
        href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600;700;800&family=Nunito:wght@400;600;700&display=swap"
      />

      {/* Background: Semolina blue, glow orbs and drifting particles */}
      <div className="mo-bg" aria-hidden="true">
        <span className="orb o1" /><span className="orb o2" /><span className="orb o3" />
        {PARTICLES.map((i) => (
          <span key={i} className="pt" style={{ ["--i" as string]: i }} />
        ))}
      </div>

      <header className="mo-top">
        <a href="/" className="mo-back">
          <span aria-hidden="true">←</span> Back to Semolina
        </a>
        <div className="mo-top-right">
          <button type="button" className="mo-sound" aria-pressed={sound} onClick={toggleSound}>
            <span className={`eq${sound ? " on" : ""}`} aria-hidden="true"><i /><i /><i /></span>
            {sound ? "Sound on" : "Sound off"}
          </button>
          <a className="mo-cta mo-cta-sm" href={links.getStarted}>Hire Mo free</a>
        </div>
      </header>

      {/* Mo floats here the whole time */}
      <div className="mo-stage">
        <span className="mo-halo" aria-hidden="true" />
        <p key={line.key} className="mo-speech" aria-live="polite">{lineText(line.id)}</p>
        <MoStage ref={mo} className="mo-canvas" />
        <div className="mo-toasts" aria-hidden="true">
          {toasts.map((t, i) => (
            <div key={`${active}-${i}`} className={`toast t${i} ${t.tone ?? ""}`} style={{ animationDelay: `${0.35 + i * 0.35}s` }}>
              <span className="toast-ico">{t.icon}</span>
              <span className="toast-txt"><b>{t.title}</b><small>{t.meta}</small></span>
            </div>
          ))}
        </div>
      </div>

      <main className="mo-content">
        {chapters.map((c, i) => (
          <section key={c.id} data-chapter={c.id} className={`mo-ch${active === c.id ? " on" : ""}`} aria-labelledby={`ch-${c.id}`}>
            <span className="mo-kicker">{String(i + 1).padStart(2, "0")} — {c.kicker}</span>
            {i === 0 ? (
              <h1 id={`ch-${c.id}`} className="mo-h1">
                Hi, I&apos;m <span className="mo-glow">Mo.</span>{" "}
                <span className="mo-h1-sub">Your new front desk.</span>
              </h1>
            ) : (
              <h2 id={`ch-${c.id}`} className="mo-h2">{c.title}</h2>
            )}
            <p className="mo-p">{c.body}</p>
            {c.tag ? <span className="mo-tag">{c.tag}</span> : null}
            {i === 0 ? (
              <div className="mo-actions">
                <button type="button" className="mo-cta mo-cta-light" onClick={hearMo}>
                  <span className="play" aria-hidden="true" /> Hear Mo say hi
                </button>
                <a className="mo-cta" href={links.getStarted}>Hire Mo free</a>
              </div>
            ) : null}
            {i === 0 ? <p className="mo-scroll" aria-hidden="true">Scroll · Mo will show you around</p> : null}
          </section>
        ))}

        <section id="desk" data-chapter="desk" className={`mo-ch mo-ch-desk${active === "desk" ? " on" : ""}`} aria-labelledby="desk-title">
          <span className="mo-kicker">08 — Live at the desk</span>
          <h2 id="desk-title" className="mo-h2">Watch Mo run the front desk.</h2>
          <p className="mo-p">Customers come in on chat and on the phone. Mo handles what he can and hands the rest to your team.</p>
          <FrontDeskFeed act={act} busy={busy} />
        </section>

        <section className="mo-faq" aria-labelledby="mo-faq-title">
          <span className="mo-kicker">Questions about Mo</span>
          <h2 id="mo-faq-title" className="mo-h2">What can Mo, your AI front desk agent, do?</h2>
          <div className="mo-faq-list">
            {moFaqs.map((f, i) => (
              <details key={f.q} open={i === 0}>
                <summary><h3>{f.q}</h3></summary>
                <p>
                  {f.a}
                  {f.link ? (
                    <>
                      {" "}
                      <a href={f.link.href}>{f.link.label} →</a>
                    </>
                  ) : null}
                </p>
              </details>
            ))}
          </div>
        </section>

        <section data-chapter="hire" className={`mo-ch mo-ch-hire${active === "hire" ? " on" : ""}`} aria-labelledby="hire-title">
          <span className="mo-kicker">Hiring now</span>
          <h2 id="hire-title" className="mo-h2 mo-h2-big">Put Mo on your front desk tonight.</h2>
          <p className="mo-p">
            Start free with Mo on your website chat. Add Mo&apos;s voice for phone calls from $25 a month on Hobby, and
            outbound call campaigns on Pro.
          </p>
          <div className="mo-actions">
            <a className="mo-cta mo-cta-light" href={links.getStarted}>Try Mo free</a>
            <a className="mo-cta mo-cta-ghost" href={links.bookCall}>Book a 30-minute demo</a>
          </div>
          <p className="mo-fine">Free plan · no card required</p>
          <a className="mo-back mo-back-inline" href="/">← Back to the Semolina homepage</a>
        </section>
      </main>

      <footer className="mo-foot">
        <a href="/">← Back to Semolina</a>
        <span>Mo is Semolina&apos;s AI agent. Front-desk conversations on this page are samples.</span>
      </footer>
    </div>
  );
}

/* ---------- Auto-playing front desk ---------- */

function FrontDeskFeed({ act, busy }: { act: (m: Act, id?: LineId, mood?: MoMood) => void; busy: React.MutableRefObject<boolean> }) {
  const ref = useRef<HTMLDivElement>(null);
  const [feed, setFeed] = useState<FeedItem[]>([]);
  const [score, setScore] = useState({ mo: 0, team: 0 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    busy.current = visible;
    if (!visible) return;
    let n = 0;
    let key = Date.now();
    let timers: ReturnType<typeof setTimeout>[] = [];
    const step = () => {
      const t = tickets[n++ % tickets.length];
      const k = key++;
      setFeed((f) => [{ key: k, t, state: "typing" as const }, ...f].slice(0, 3));
      timers.push(
        setTimeout(() => {
          setFeed((f) => f.map((x) => (x.key === k ? { ...x, state: "done" } : x)));
          setScore((s) => (t.outcome === "mo" ? { ...s, mo: s.mo + 1 } : { ...s, team: s.team + 1 }));
          act(t.move, t.id, t.mood);
        }, 1400),
      );
      timers.push(setTimeout(step, 1400 + Math.max(3600, t.id === "t5" || t.id === "t6" ? 5200 : 4200)));
    };
    timers.push(setTimeout(step, 1600));
    return () => {
      timers.forEach(clearTimeout);
      timers = [];
      busy.current = false;
    };
  }, [visible, act, busy]);

  return (
    <div ref={ref} className="desk">
      <div className="desk-head">
        <span className="desk-live"><i /> Live</span>
        <span className="desk-title">Front desk</span>
        <span className="desk-score"><b>{score.mo}</b> by Mo · <b>{score.team}</b> to your team</span>
      </div>
      <div className="desk-feed" aria-live="polite">
        {feed.length === 0 ? <p className="desk-wait">Opening the doors…</p> : null}
        {feed.map(({ key, t, state }) => (
          <article key={key} className={`conv ${state}`}>
            <div className="conv-meta">
              <span className={`ch ${t.channel === "Call" ? "call" : ""}`}>{t.channel}</span>
              <span>{t.who}</span>
              <span className="conv-time">{t.time}</span>
            </div>
            <p className="b-cust">{t.ask}</p>
            {state === "typing" ? (
              <p className="b-mo typing" aria-label="Mo is replying"><i /><i /><i /></p>
            ) : (
              <>
                <p className="b-mo">{lineText(t.id)}</p>
                <div className="conv-foot">
                  {t.trace.map((x) => <code key={x}>→ {x}</code>)}
                  <span className={`out ${t.outcome}`}>{t.outcome === "mo" ? "Resolved by Mo" : "Handed to your team"}</span>
                </div>
              </>
            )}
          </article>
        ))}
      </div>
      <p className="desk-note">Sample customers at a sample business.</p>
    </div>
  );
}
