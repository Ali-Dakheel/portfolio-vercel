'use client';

interface BorderBeamProps {
  duration?: number;
  colorFrom?: string;
  colorTo?: string;
  delay?: number;
}

export function BorderBeam({
  duration = 6,
  colorFrom = 'var(--color-accent)',
  colorTo = 'var(--color-cat-enterprise)',
  delay = 0,
}: BorderBeamProps) {
  return (
    <div
      className="pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden"
      style={{
        mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
        maskComposite: 'exclude',
        WebkitMaskComposite: 'xor' as string,
        padding: '1.5px',
      }}
    >
      <div
        className="absolute inset-[-100%] animate-border-beam-spin"
        style={{
          background: `conic-gradient(from 0deg, transparent 0%, transparent 70%, ${colorFrom} 80%, ${colorTo} 90%, transparent 100%)`,
          animationDuration: `${duration}s`,
          animationDelay: `${delay}s`,
        }}
      />
    </div>
  );
}
