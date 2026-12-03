import type { ReactNode } from "react";

/** The visitor's doubt, in their words. Grey bubble, tail bottom-left. */
export function Ask({ children }: { children: ReactNode }) {
  return (
    <div className="sd-ask">
      <span className="sd-av sd-av-you" aria-hidden="true">You</span>
      <p className="sd-bubble">
        <span className="sr-only">Visitor asks: </span>
        {children}
      </p>
    </div>
  );
}

/** Mo's one-line answer. Acts as the section heading. */
export function Reply({ children, sub, id }: { children: ReactNode; sub?: ReactNode; id?: string }) {
  return (
    <div className="sd-reply">
      <div className="sd-bubble">
        <h2 id={id} className="reply-title">{children}</h2>
        {sub ? <p className="reply-sub">{sub}</p> : null}
      </div>
      <span className="sd-av sd-av-mo" aria-hidden="true">Mo</span>
    </div>
  );
}

/** Ask → Reply pair that opens every section. */
export function Dialogue({
  ask,
  reply,
  sub,
  id,
  eyebrow,
}: {
  ask: ReactNode;
  reply: ReactNode;
  sub?: ReactNode;
  id?: string;
  eyebrow?: string;
}) {
  return (
    <div>
      {eyebrow ? <p className="sd-eyebrow section-eyebrow">{eyebrow}</p> : null}
      <Ask>{ask}</Ask>
      <Reply sub={sub} id={id}>{reply}</Reply>
    </div>
  );
}
