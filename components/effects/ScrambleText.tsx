'use client';

import { useState, useEffect, useRef, useCallback } from 'react';

const CHARSET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$&';

interface ScrambleTextProps {
  text: string;
  delay?: number;
  className?: string;
  scrambleDuration?: number;
  revealSpeed?: number;
}

export function ScrambleText({
  text,
  delay = 0,
  className,
  scrambleDuration = 600,
  revealSpeed = 40,
}: ScrambleTextProps) {
  const [displayed, setDisplayed] = useState<string[]>(() => text.split('').map(() => ''));
  const frameRef = useRef<number>(0);
  const startTime = useRef(0);
  const hasStarted = useRef(false);

  const animate = useCallback(
    (now: number) => {
      const elapsed = now - startTime.current;
      const resolvedCount = Math.max(
        0,
        Math.floor((elapsed - scrambleDuration) / revealSpeed)
      );

      const chars = text.split('').map((char, i) => {
        if (char === ' ') return ' ';
        if (i < resolvedCount) return char;
        if (elapsed > 0) return CHARSET[Math.floor(Math.random() * CHARSET.length)];
        return '';
      });

      setDisplayed(chars);

      if (resolvedCount < text.length) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
        setDisplayed(text.split(''));
      }
    },
    [text, scrambleDuration, revealSpeed]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (!hasStarted.current) {
        hasStarted.current = true;
        startTime.current = performance.now();
        frameRef.current = requestAnimationFrame(animate);
      }
    }, delay * 1000);

    return () => {
      clearTimeout(timer);
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [delay, animate]);

  return (
    <span className={className} aria-label={text}>
      {displayed.map((char, i) => (
        <span
          key={i}
          className={
            char !== '' && char !== text[i]
              ? 'text-[var(--color-accent)] inline-block'
              : 'inline-block'
          }
        >
          {char || '\u00A0'}
        </span>
      ))}
    </span>
  );
}
