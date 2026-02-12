'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export function LoadSequence() {
  const [show, setShow] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setShow(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[9998] flex items-center justify-center bg-[var(--color-bg)]"
        >
          {/* AD Monogram — SVG path draw */}
          <motion.svg
            viewBox="0 0 120 60"
            className="w-40 sm:w-48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Letter A */}
            <motion.path
              d="M 5 55 L 25 5 L 45 55 M 15 38 L 35 38"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
            />
            {/* Letter D */}
            <motion.path
              d="M 65 5 L 65 55 M 65 5 C 105 5 105 55 65 55"
              stroke="var(--color-accent)"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
            />
            {/* Accent dot */}
            <motion.circle
              cx="55"
              cy="30"
              r="2"
              fill="var(--color-accent)"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.3, delay: 1.5 }}
            />
          </motion.svg>

          {/* Subtle tagline */}
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4, duration: 0.5 }}
            className="absolute bottom-[38%] font-[family-name:var(--font-mono)] text-[var(--text-xs)] uppercase tracking-[0.3em] text-[var(--color-text-muted)]"
          >
            Full-Stack &amp; AI Engineer
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
