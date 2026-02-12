'use client';

import { motion } from 'framer-motion';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { experiences } from '@/data/resume';

export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading title="Experience" />

      <div className="relative ml-4 border-l border-[var(--color-border)] pl-8 sm:ml-6 sm:pl-12">
        {experiences.map((exp, i) => (
          <ScrollReveal key={exp.company} delay={i * 0.15}>
            <div className={i < experiences.length - 1 ? 'mb-16' : ''}>
              {/* Timeline dot */}
              <div className="absolute -left-[5px] mt-2 h-2.5 w-2.5 rounded-full border-2 border-[var(--color-accent)] bg-[var(--color-bg)]" />

              {/* Period + badge */}
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="font-[family-name:var(--font-mono)] text-[var(--text-small)] uppercase tracking-wider text-[var(--color-text-muted)]">
                  {exp.period}
                </span>
                {exp.type === 'current' && (
                  <motion.span
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="rounded-full bg-[var(--color-accent)]/15 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[var(--text-xs)] font-semibold uppercase tracking-wider text-[var(--color-accent)]"
                  >
                    Current
                  </motion.span>
                )}
              </div>

              {/* Title & company */}
              <h3 className="mb-1 font-[family-name:var(--font-display)] text-[var(--text-h3)] font-bold text-[var(--color-text)]">
                {exp.title}
              </h3>
              <p className="mb-4 text-[var(--text-body)] text-[var(--color-text-secondary)]">
                {exp.company}, {exp.location}
              </p>

              {/* Achievements */}
              <ul className="mb-5 space-y-2">
                {exp.achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="relative pl-4 text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)] before:absolute before:left-0 before:top-[0.6em] before:h-1 before:w-1 before:rounded-full before:bg-[var(--color-accent)]"
                  >
                    {achievement}
                  </li>
                ))}
              </ul>

              {/* Tech tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tech.map((t) => (
                  <Badge key={t} label={t} />
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
