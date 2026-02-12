'use client';

import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { AnimatedCounter } from '@/components/effects/AnimatedCounter';
import { skills, stats } from '@/data/resume';

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading title="Skills" />

      {/* Stats bar */}
      <div className="mb-16 grid grid-cols-2 gap-4 sm:grid-cols-4">
        {stats.map((stat, i) => (
          <ScrollReveal key={stat.label} delay={i * 0.1}>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-5 text-center transition-all duration-300 hover:border-[var(--color-accent)]/20 hover:shadow-[0_0_30px_rgba(200,255,0,0.05)]">
              <AnimatedCounter
                value={stat.value}
                className="font-[family-name:var(--font-display)] text-3xl font-bold text-[var(--color-accent)] sm:text-4xl"
              />
              <div className="mt-1 font-[family-name:var(--font-mono)] text-[var(--text-xs)] uppercase tracking-wider text-[var(--color-text-muted)]">
                {stat.label}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>

      {/* Skill categories */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category, i) => (
          <ScrollReveal key={category.name} delay={i * 0.08}>
            <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-raised)] p-5 transition-colors hover:border-[var(--color-border-hover)]">
              <h3 className="mb-4 font-[family-name:var(--font-display)] text-sm font-bold uppercase tracking-wider text-[var(--color-accent)]">
                {category.name}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-[var(--color-border)] px-2.5 py-1 font-[family-name:var(--font-mono)] text-[var(--text-xs)] text-[var(--color-text-secondary)] transition-all duration-300 hover:border-[var(--color-accent)]/30 hover:text-[var(--color-accent)] hover:shadow-[0_0_12px_rgba(200,255,0,0.1)] hover:-translate-y-0.5"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </Section>
  );
}
