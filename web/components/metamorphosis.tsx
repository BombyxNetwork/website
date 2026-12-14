"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { lineOpacity, startEngine } from "@/lib/metamorphosis/engine";
import { newTab, quickstart, siteLink } from "@/lib/sites";

const lines = [
  "Work, transformed.",
  "Every AI computation spins a thread.",
  "Threads wind into proof.",
  "Sealed for the quantum age.",
  "Verified, it opens.",
];

export function Metamorphosis({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const silk = useRef<HTMLSpanElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const debug = useRef<HTMLOutputElement>(null);
  const acts = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const surface = canvas.current;
    const container = root.current;
    const ribbon = silk.current;
    if (!surface || !container || !ribbon) return;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const params = new URLSearchParams(window.location.search);
    const rawProgress = params.get("p");
    const value = rawProgress === null || rawProgress.trim() === "" ? NaN : Number(rawProgress);
    const lockedProgress = Number.isFinite(value) ? Math.min(1, Math.max(0, value)) : undefined;
    const showDebug = process.env.NODE_ENV === "development" && params.has("debug");
    let stop = () => {};
    let lastDebug = 0;

    function initialize() {
      stop();
      const reduced = media.matches;
      if (debug.current) debug.current.hidden = !showDebug;
      stop = startEngine({
        canvas: surface!, story: container!, ribbon: ribbon!, reducedMotion: reduced, lockedProgress,
        onFrame: ({ progress: p, fps, count }) => {
          acts.current.forEach((element, index) => {
            if (!element) return;
            const opacity = reduced ? 1 : lineOpacity(p, index);
            element.style.opacity = String(opacity);
            element.style.transform = `translateY(${reduced ? 0 : 12 * (1 - opacity)}px)`;
            element.style.pointerEvents = opacity > 0.99 ? "auto" : "none";
            element.querySelectorAll("a").forEach(link => { link.tabIndex = opacity > 0.99 ? 0 : -1; });
          });
          if (progress.current) {
            progress.current.style.transform = `scaleY(${p})`;
            progress.current.style.opacity = String(reduced ? 0 : 0.25 * (1 - Math.max(0, (p - 0.78) / 0.22)));
          }
          if (showDebug && debug.current && performance.now() - lastDebug > 250) {
            debug.current.textContent = `fps ${Math.round(fps)} · p ${p.toFixed(3)} · K ${count}`;
            lastDebug = performance.now();
          }
        },
      });
    }
    initialize();
    media.addEventListener("change", initialize);
    return () => { stop(); media.removeEventListener("change", initialize); delete container.dataset.motion; };
  }, []);

  return <div className="metamorphosis" ref={root} id="top">
    <div className="story-stage">
      {children}
      <canvas id="metamorphosis" ref={canvas} aria-hidden="true" />
      <main>
        {lines.map((text, index) => <section data-act={index} key={text}>
          {index === 0
            ? <h1 className="line opening-line" ref={element => { acts.current[index] = element; }}>{text}</h1>
            : <p className="line" ref={element => { acts.current[index] = element; }}>{text}</p>}
        </section>)}
        <section data-act="5">
          <div className="line final-line" ref={element => { acts.current[5] = element; }}>
            <span ref={silk} className="silk" aria-hidden="true" />
            <p>Useful work,<br />taking flight.</p>
            <nav aria-label="Explore Bombyx" className="final-links">
              <a href={quickstart} {...newTab}>Get started <span aria-hidden="true">↗</span></a>
              <a {...siteLink("whitepaper")} type="application/pdf">White Paper <span aria-hidden="true">↗</span></a>
            </nav>
          </div>
        </section>
      </main>
      <div className="thread-progress" ref={progress} aria-hidden="true" />
      <output className="debug-readout" ref={debug} hidden aria-hidden="true" />
    </div>
  </div>;
}
