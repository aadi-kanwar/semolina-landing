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
      <h2 className="sd-bubble" id={id}>
        {children}
        {sub ? <small>{sub}</small> : null}
      </h2>
      <span className="sd-av sd-av-mo" aria-hidden="true">Mo</span>
    </div>
  );
}

/** Ask → Reply pair that opens every section. */
export function Dialogue({ ask, reply, sub, id }: { ask: ReactNode; reply: ReactNode; sub?: ReactNode; id?: string }) {
  return (
    <div>
      <Ask>{ask}</Ask>
      <Reply sub={sub} id={id}>{reply}</Reply>
    </div>
  );
}
