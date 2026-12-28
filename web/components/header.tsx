"use client";

import { useEffect, useRef } from "react";
import { siteLink } from "@/lib/sites";

const apps = [
  ["mine", "Web Miner", "Mine PoUW directly in your browser."],
  ["download", "Download", "Official Android APK & mobile options."],
  ["wallet", "Wallet", "Install or preview the browser extension."],
  ["console", "Compute console", "Submit batches and download results."],
  ["provider", "Provider", "Track payouts and gateway activity."],
  ["faucet", "Faucet", "Request BOMX for your wallet."],
  ["status", "Network status", "Check block height and indexing progress."],
  ["developers", "Developers", "Find SDKs and contract examples."],
] as const;

export function Header({ home = "#top" }: { home?: string }) {
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = menu.current!;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !element.contains(event.target)) element.open = false;
    }
    function escape(event: KeyboardEvent) {
      if (element.open && event.key === "Escape") {
        element.open = false;
        element.querySelector("summary")?.focus();
      }
    }
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      document.removeEventListener("keydown", escape);
    };
  }, []);

  return (
    <header className="site-header">
      <a href={home} className="brand-icon" aria-label="Bombyx home" />
      <nav aria-label="Main navigation">
        <a className="header-ecosystem" {...siteLink("ecosystem")}>Ecosystem</a>
        <a {...siteLink("docs")}>Docs</a>
        <a {...siteLink("explorer")}>Explorer</a>
        <details className="apps-menu" ref={menu}>
          <summary>Apps <svg aria-hidden="true" width="12" height="12" viewBox="0 0 12 12">
            <path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" />
          </svg></summary>
          <div className="apps-menu-panel" onClick={() => { menu.current!.open = false; }}>
            <a className="menu-ecosystem" {...siteLink("ecosystem")}><strong>Ecosystem</strong></a>
            {apps.map(([name, label, description]) => (
              <a {...siteLink(name)} key={name}><strong>{label}</strong><span>{description}</span></a>
            ))}
            <a className="menu-directory" href="#links">All links <span aria-hidden="true">↓</span></a>
          </div>
        </details>
        <a className="white-paper" {...siteLink("whitepaper")}>
          White Paper
          <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M3 11 11 3M3 3h8v8" stroke="currentColor" strokeWidth="1.4" />
          </svg>
        </a>
      </nav>
    </header>
  );
}
