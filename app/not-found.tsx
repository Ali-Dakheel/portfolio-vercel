'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';

const CHAR_SET = 'ALIDAKHEEL404FULLSTACKAIENG1NEER';

interface Particle {
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  vx: number;
  vy: number;
  size: number;
  char: string;
}

export default function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mouseRef = useRef({ x: -9999, y: -9999 });
  const particlesRef = useRef<Particle[]>([]);
  const frameRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    function resize() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      initParticles();
    }

    function initParticles() {
      const w = canvas!.width;
      const h = canvas!.height;
      const fontSize = Math.min(w * 0.35, 300);
      const particles: Particle[] = [];

      // Draw "404" offscreen to get pixel positions
      ctx!.clearRect(0, 0, w, h);
      ctx!.font = `bold ${fontSize}px sans-serif`;
      ctx!.textAlign = 'center';
      ctx!.textBaseline = 'middle';
      ctx!.fillStyle = '#fff';
      ctx!.fillText('404', w / 2, h / 2 - 30);

      const imageData = ctx!.getImageData(0, 0, w, h);
      const gap = Math.max(8, Math.floor(fontSize / 25));

      for (let y = 0; y < h; y += gap) {
        for (let x = 0; x < w; x += gap) {
          const i = (y * w + x) * 4;
          if (imageData.data[i + 3] > 128) {
            particles.push({
              x: Math.random() * w,
              y: Math.random() * h,
              targetX: x,
              targetY: y,
              vx: 0,
              vy: 0,
              size: Math.random() * 2 + 1.5,
              char: CHAR_SET[Math.floor(Math.random() * CHAR_SET.length)],
            });
          }
        }
      }

      ctx!.clearRect(0, 0, w, h);
      particlesRef.current = particles;
    }

    function animate() {
      const w = canvas!.width;
      const h = canvas!.height;
      ctx!.clearRect(0, 0, w, h);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;

      for (const p of particlesRef.current) {
        // Mouse repulsion
        const dx = p.x - mx;
        const dy = p.y - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const repelRadius = 120;

        if (dist < repelRadius && dist > 0) {
          const force = (repelRadius - dist) / repelRadius;
          p.vx += (dx / dist) * force * 3;
          p.vy += (dy / dist) * force * 3;
        }

        // Spring back to target
        p.vx += (p.targetX - p.x) * 0.04;
        p.vy += (p.targetY - p.y) * 0.04;

        // Damping
        p.vx *= 0.88;
        p.vy *= 0.88;

        p.x += p.vx;
        p.y += p.vy;

        // Draw as character
        const distFromTarget = Math.sqrt(
          (p.x - p.targetX) ** 2 + (p.y - p.targetY) ** 2
        );
        const isDisplaced = distFromTarget > 5;

        ctx!.fillStyle = isDisplaced
          ? 'rgba(200, 255, 0, 0.8)'
          : 'rgba(200, 255, 0, 0.35)';
        ctx!.font = `${p.size * 4}px monospace`;
        ctx!.fillText(p.char, p.x, p.y);
      }

      frameRef.current = requestAnimationFrame(animate);
    }

    function handleMouseMove(e: MouseEvent) {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    }

    function handleMouseLeave() {
      mouseRef.current = { x: -9999, y: -9999 };
    }

    resize();
    animate();

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cancelAnimationFrame(frameRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-[var(--color-bg)]">
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
      />

      <div className="relative z-10 mt-32 text-center">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="mb-2 font-[family-name:var(--font-mono)] text-[var(--text-small)] uppercase tracking-widest text-[var(--color-text-muted)]"
        >
          Page not found
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
          className="mb-8 max-w-sm text-[var(--text-body)] text-[var(--color-text-secondary)]"
        >
          The page you&apos;re looking for doesn&apos;t exist. Try moving your cursor around.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-2.5 font-[family-name:var(--font-mono)] text-sm font-semibold uppercase tracking-widest text-[var(--color-bg)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            Back Home
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
