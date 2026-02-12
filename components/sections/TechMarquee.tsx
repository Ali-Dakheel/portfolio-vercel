'use client';

import { motion } from 'framer-motion';
import { Marquee } from '@/components/effects/Marquee';
import { skills } from '@/data/resume';

const allTech = skills.flatMap((cat) => cat.items);

function TechItem({ name }: { name: string }) {
  return (
    <span className="flex items-center gap-4">
      <span className="h-1 w-1 shrink-0 rounded-full bg-[var(--color-accent)] opacity-40" />
      <span className="whitespace-nowrap font-[family-name:var(--font-mono)] text-[var(--text-small)] uppercase tracking-widest text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-accent)]">
        {name}
      </span>
    </span>
  );
}

export function TechMarquee() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="relative border-y border-[var(--color-border)] bg-[var(--color-bg-inset)]"
    >
      <Marquee speed={50} className="py-2">
        {allTech.map((tech) => (
          <TechItem key={tech} name={tech} />
        ))}
      </Marquee>
    </motion.div>
  );
}
