"use client";

import { Nav } from "@/components/layout/nav";
import { ArrowDown, Play, X } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

export function Hero(): ReactNode {
  const exhibitRef = useRef<HTMLDivElement | null>(null);
  const closeRef = useRef<HTMLButtonElement | null>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const [tilt, setTilt] = useState({ turn: 0, toss: 0, dx: 0, dy: 0, refX: 57, refY: 46 });
  const [reelModalOpen, setReelModalOpen] = useState(false);

  // Subtle pointer depth on fine-pointer desktops
  useEffect(() => {
    const isFine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFine || reduced) return;

    const handleMove = (e: PointerEvent) => {
      const el = exhibitRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, ((e.clientX - r.left) / r.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - r.top) / r.height) * 2 - 1));
      setTilt({
        turn: Number((nx * 6.5).toFixed(2)),
        toss: Number((-ny * 5.3).toFixed(2)),
        dx: Number((nx * 9).toFixed(1)),
        dy: Number((ny * 8).toFixed(1)),
        refX: Number((53 + nx * 44).toFixed(1)),
        refY: Number((50 + ny * 44).toFixed(1)),
      });
    };

    const handleLeave = () => {
      setTilt({ turn: 0, toss: 0, dx: 0, dy: 0, refX: 57, refY: 46 });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    window.addEventListener("pointerleave", handleLeave);
    return () => {
      window.removeEventListener("pointermove", handleMove);
      window.removeEventListener("pointerleave", handleLeave);
    };
  }, []);

  useEffect(() => {
    if (!reelModalOpen) return;
    openerRef.current = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setReelModalOpen(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      openerRef.current?.focus();
    };
  }, [reelModalOpen]);

  return (
    <section
      id="home"
      aria-label="Introduction"
      className="dc-home"
    >
      <div className="dc-ambient" aria-hidden="true" />

      <Nav />

      <div className="dc-wrap dc-hero">
        {/* Left Column */}
        <div className="dc-intro">
          <div className="dc-role dc-mono">
            <span>Hey 👋, I&rsquo;m Nihar</span>
          </div>

          <h1 className="dc-role-headline" aria-label="Video editor and Motion designer">
            <span className="outline-line">Video editor &amp;</span>
            <span className="solid-line">
              Motion designer<i className="lime-square" aria-hidden="true" />
            </span>
          </h1>

          <p className="dc-deck-copy">
            I turn ideas into visuals that move. Cinematic edits, motion graphics, and short-form content built to capture attention.
          </p>
        </div>

        <div className="dc-cta">
          <button
            type="button"
            onClick={() => setReelModalOpen(true)}
            className="focus-ring dc-pill cursor-pointer"
          >
            <Play className="h-4 w-4 fill-current" aria-hidden="true" />
            <span>Showreel</span>
            <span className="dur">Coming soon</span>
          </button>

          <a
            href="#work"
            className="focus-ring inline-flex items-center gap-2 text-sm font-medium text-foreground transition-colors hover:text-accent"
          >
            <span>View My Work</span>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Right Column: Chrome & Acid-Glass Sculpture Card */}
        <div ref={exhibitRef} className="dc-exhibit">
          <div className="dc-sculpture-card">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                transform: `perspective(1400px) translate3d(${tilt.dx}px, ${tilt.dy}px, 0) rotateY(${tilt.turn}deg) rotateX(${tilt.toss}deg)`,
                transition: "transform 0.8s cubic-bezier(0.23, 0.72, 0.22, 1)",
              }}
            >
              <div className="dc-chrome">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/obsidian/knot.webp"
                  alt=""
                  fetchPriority="high"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/obsidian/reflection.webp"
                  alt=""
                  draggable={false}
                  className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-65 mix-blend-screen"
                  style={{
                    maskImage: `radial-gradient(ellipse 26% 26% at ${tilt.refX}% ${tilt.refY}%, black, transparent)`,
                    WebkitMaskImage: `radial-gradient(ellipse 26% 26% at ${tilt.refX}% ${tilt.refY}%, black, transparent)`,
                  }}
                />
              </div>
            </div>

            {/* Rotating coming-soon seal */}
            <div className="dc-seal" aria-hidden="true">
              <span className="dc-mono text-[9px] leading-relaxed tracking-[0.18em]">
                Coming
                <br />
                soon
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Coming soon Showreel Modal */}
      {reelModalOpen ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reel-soon-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          onClick={(e) => {
            if (e.target === e.currentTarget) setReelModalOpen(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-border bg-[#0e1010] p-6 text-[#F4F5F2] shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="dc-mono text-[10px] text-[#C1FC34]">Showreel</p>
                <h2
                  id="reel-soon-title"
                  className="mt-1 font-display text-3xl uppercase tracking-tight"
                >
                  They&rsquo;re coming soon<span className="text-[#C1FC34]">.</span>
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setReelModalOpen(false)}
                aria-label="Close modal"
                className="focus-ring inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-white/25 text-white hover:border-[#C1FC34] hover:text-[#C1FC34]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-[#989C95]">
              A new 2026 showreel is currently being cut. Explore the real Motion Graphics, Talking Head, Promo Ads, and Documentary projects below in the meantime.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#work"
                onClick={() => setReelModalOpen(false)}
                className="focus-ring inline-flex items-center gap-2 rounded-full bg-[#C1FC34] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#090a0a]"
              >
                <span>View My Work</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
