'use client';

import { useEffect, useRef } from 'react';

export function AmbientBackground() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleMouseMove(e: MouseEvent) {
      if (containerRef.current) {
        containerRef.current.style.setProperty('--mouse-x', `${e.clientX}px`);
        containerRef.current.style.setProperty('--mouse-y', `${e.clientY}px`);
      }
    }
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div ref={containerRef} aria-hidden className="pointer-events-none fixed inset-0 z-0">
      {/* Layer 1 — Mesh gradient blobs (deepest, most visible color) */}
      <div className="mesh-gradient" />

      {/* Layer 2 — Aurora flow streaks (northern lights effect) */}
      <div className="aurora-flow" />

      {/* Layer 3 — Dot grid with radial vignette */}
      <div className="dot-grid" />

      {/* Layer 4 — Interactive dot glow (dots light up near cursor) */}
      <div className="dot-grid-glow" />

      {/* Layer 5 — Soft cursor spotlight */}
      <div className="spotlight-cursor" />
    </div>
  );
}
