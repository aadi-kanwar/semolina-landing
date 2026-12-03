"use client";

import { useState } from "react";
import { snippets } from "@/lib/content";

export function SnippetTabs() {
  const keys = Object.keys(snippets);
  const [tab, setTab] = useState(keys[0]);
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(snippets[tab]);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      /* clipboard blocked: ignore */
    }
  };

  return (
    <div className="sd-card">
      <div className="sd-row" style={{ justifyContent: "space-between" }}>
        <div className="sd-row" role="tablist" aria-label="Framework" style={{ gap: 8 }}>
          {keys.map((k) => (
            <button key={k} type="button" role="tab" className="sd-chip sd-chip-sm" aria-selected={k === tab} onClick={() => setTab(k)}>
              {k}
            </button>
          ))}
        </div>
        <button type="button" className="sd-btn sd-btn-secondary sd-btn-sm" onClick={copy}>
          {copied ? "✓ Copied" : "Copy snippet"}
        </button>
      </div>
      <pre className="code" style={{ marginTop: 18 }} role="tabpanel">
        <code>{snippets[tab]}</code>
      </pre>
      <p className="caption" style={{ marginTop: 12 }}>Your dashboard fills in the real organization ID.</p>
    </div>
  );
}
