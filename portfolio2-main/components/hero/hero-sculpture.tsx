"use client";

import { useEffect, useState, type ReactNode } from "react";

export function HeroSculpture(): ReactNode {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const isFinePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)"
    ).matches;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!isFinePointer || reducedMotion) return;

    const handleMove = (e: PointerEvent) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      const nx = (e.clientX / w - 0.5) * 2;
      const ny = (e.clientY / h - 0.5) * 2;
      setTilt({
        x: Number((-ny * 4.5).toFixed(2)),
        y: Number((nx * 5.5).toFixed(2)),
      });
    };

    window.addEventListener("pointermove", handleMove, { passive: true });
    return () => window.removeEventListener("pointermove", handleMove);
  }, []);

  return (
    <div
      className="obsidian-form-art"
      style={{
        transform: `perspective(1200px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/helix.jpg"
        alt=""
        aria-hidden="true"
        decoding="async"
        fetchPriority="high"
      />
    </div>
  );
}
