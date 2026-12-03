"use client";

import { useState } from "react";
import { links, nav } from "@/lib/content";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="header">
      <div className="container header-inner">
        <a className="logo" href="#top" aria-label="Semolina home">
          <span className="logo-tile" aria-hidden="true">S</span>Semolina
        </a>
        <nav className="nav" aria-label="Main">
          {nav.map((n) => (
            <a key={n.label} href={n.href}>{n.label}</a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="text-link" href={links.bookCall}>Contact sales</a>
          <a className="text-link" href={links.signIn}>Login</a>
          <a className="sd-btn sd-btn-primary sd-btn-sm hide-sm" href={links.getStarted}>Get started free</a>
          <button
            type="button"
            className="sd-btn sd-btn-secondary sd-btn-sm menu-btn"
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((o) => !o)}
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>
      </div>
      <nav id="mobile-nav" className="mobile-nav" data-open={open} aria-label="Mobile">
        {nav.map((n) => (
          <a key={n.label} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>
        ))}
        <a href={links.bookCall}>Contact sales</a>
        <a href={links.signIn}>Login</a>
        <a className="sd-btn sd-btn-primary" style={{ marginTop: 12, color: "var(--text-inverse)" }} href={links.getStarted}>
          Get started free
        </a>
      </nav>
    </header>
  );
}
