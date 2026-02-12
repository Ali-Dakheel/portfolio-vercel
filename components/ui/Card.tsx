'use client';

import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverAccent?: string;
  delay?: number;
}

export function Card({ children, className, hoverAccent, delay = 0 }: CardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [glare, setGlare] = useState({ x: 50, y: 50, opacity: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLDivElement>) {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    setTilt({
      rotateX: (y - 0.5) * -10,
      rotateY: (x - 0.5) * 10,
    });
    setGlare({ x: x * 100, y: y * 100, opacity: 0.08 });
  }

  function handleMouseLeave() {
    setTilt({ rotateX: 0, rotateY: 0 });
    setGlare({ x: 50, y: 50, opacity: 0 });
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={cn(
        'group relative overflow-hidden rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-6 transition-[border-color] duration-300',
        'hover:border-[var(--color-border-hover)]',
        className,
      )}
      style={{
        transform: `perspective(800px) rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY}deg)`,
        transition: 'transform 0.15s ease-out',
        ...(hoverAccent ? { '--card-accent': hoverAccent } as React.CSSProperties : {}),
      }}
    >
      {/* Glare / light reflection */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at ${glare.x}% ${glare.y}%, ${hoverAccent || 'var(--color-accent)'}, transparent 40%)`,
          opacity: glare.opacity,
        }}
      />
      {children}
    </motion.div>
  );
}
