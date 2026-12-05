"use client";

import { useState } from "react";
import { audiences } from "@/lib/content";

export function AudiencePicker() {
  const [id, setId] = useState(audiences[0].id);
  return (
    <div className="sd-card audience">
      <div className="sd-row" role="tablist" aria-label="Choose your business type" style={{ gap: 8 }}>
        {audiences.map((x) => (
          <button
            key={x.id}
            type="button"
            role="tab"
            id={`tab-${x.id}`}
            aria-controls={`panel-${x.id}`}
            aria-selected={x.id === id}
            className="sd-chip"
            onClick={() => setId(x.id)}
          >
            {x.label}
          </button>
        ))}
      </div>
      {audiences.map((x) => (
        <div
          key={x.id}
          className="audience-panel"
          role="tabpanel"
          id={`panel-${x.id}`}
          aria-labelledby={`tab-${x.id}`}
          hidden={x.id !== id}
        >
          <div>
            <h3 className="title-m">{x.title}</h3>
            <p className="body" style={{ marginTop: 12, fontSize: 17 }}>{x.body}</p>
            <div className="sd-row" style={{ gap: 8, marginTop: 18 }}>
              {x.tools.map((t) => <span key={t} className="tag tag-gold">{t}</span>)}
            </div>
            {x.more ? (
              <a className="arrow-link" href={x.more.href} style={{ display: "inline-block", marginTop: 18 }}>{x.more.label} →</a>
            ) : null}
          </div>
          <ul className="step-list" style={{ marginTop: 0 }}>
            {x.points.map((p) => <li key={p} style={{ fontSize: 17 }}>{p}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
