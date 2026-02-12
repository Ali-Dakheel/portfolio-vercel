'use client';

import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Badge } from '@/components/ui/Badge';
import { Card } from '@/components/ui/Card';
import { projects } from '@/data/resume';
import type { Project } from '@/data/resume';
import { BorderBeam } from '@/components/effects/BorderBeam';

const categoryVariant: Record<Project['category'], { color: string; badge: 'ai' | 'enterprise' | 'government' | 'mobile' | 'ecommerce' }> = {
  'AI/ML': { color: 'var(--color-cat-ai)', badge: 'ai' },
  Enterprise: { color: 'var(--color-cat-enterprise)', badge: 'enterprise' },
  Government: { color: 'var(--color-cat-gov)', badge: 'government' },
  Mobile: { color: 'var(--color-cat-mobile)', badge: 'mobile' },
  'E-Commerce': { color: 'var(--color-cat-ecom)', badge: 'ecommerce' },
};

export function Projects() {
  return (
    <Section id="projects" background="raised">
      <SectionHeading
        title="Projects"
        subtitle="Enterprise systems, AI solutions, and production applications."
      />

      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, i) => {
          const cat = categoryVariant[project.category];
          const isFeature = i === 0;

          return (
            <Card
              key={project.title}
              delay={i * 0.08}
              hoverAccent={cat.color}
              className={
                isFeature
                  ? 'md:col-span-2 lg:col-span-2'
                  : ''
              }
            >
              {/* Top gradient hint */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-50"
                style={{ background: `linear-gradient(90deg, transparent, ${cat.color}, transparent)` }}
              />

              <div className="mb-4 flex items-center gap-3">
                <Badge label={project.category} variant={cat.badge} />
                <span className="font-[family-name:var(--font-mono)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
                  {project.impact}
                </span>
              </div>

              <h3 className="mb-2 font-[family-name:var(--font-display)] text-[var(--text-h3)] font-bold leading-tight text-[var(--color-text)]">
                {project.title}
              </h3>

              <p className="mb-5 text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-1.5">
                {project.tech.map((t) => (
                  <Badge key={t} label={t} />
                ))}
              </div>

              {/* Border beam on featured project */}
              {isFeature && (
                <BorderBeam
                  duration={8}
                  colorFrom={cat.color}
                  colorTo="var(--color-cat-enterprise)"
                />
              )}
            </Card>
          );
        })}
      </div>
    </Section>
  );
}
