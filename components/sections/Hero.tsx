'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import { siteConfig, contact } from '@/data/resume';
import { ScrambleText } from '@/components/effects/ScrambleText';

const socials = [
  { icon: Github, href: contact.github, label: 'GitHub', hoverColor: '#e6edf3' },
  { icon: Linkedin, href: contact.linkedin, label: 'LinkedIn', hoverColor: '#0a66c2' },
  { icon: Mail, href: `mailto:${contact.email}`, label: 'Email', hoverColor: '#c8ff00' },
];

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Name moves up slower (parallax) and fades as you scroll
  const nameY = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const nameOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  // Content moves faster
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  // Decorative elements move at a different rate
  const decoY = useTransform(scrollYProgress, [0, 1], [0, -200]);
  const decoScale = useTransform(scrollYProgress, [0, 0.8], [1, 0.7]);
  const decoRotate = useTransform(scrollYProgress, [0, 1], [0, 15]);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-center overflow-hidden px-[var(--section-px)]"
    >
      <div className="mx-auto w-full max-w-[var(--content-max)]">
        {/* Name — parallax layer */}
        <motion.div className="mb-6" style={{ y: nameY, opacity: nameOpacity }}>
          <h1 className="font-[family-name:var(--font-display)] text-[var(--text-hero)] font-extrabold uppercase leading-[0.9] tracking-tighter text-[var(--color-text)]">
            <ScrambleText text={siteConfig.firstName} delay={0.3} scrambleDuration={500} revealSpeed={60} />
            <br />
            <ScrambleText text={siteConfig.lastName} delay={0.7} scrambleDuration={500} revealSpeed={50} />
          </h1>
        </motion.div>

        {/* Content layer — moves opposite direction */}
        <motion.div style={{ y: contentY, opacity: contentOpacity }}>
          {/* Accent line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.9, delay: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="mb-8 h-0.5 w-32 origin-left bg-[var(--color-accent)]"
          />

          {/* Title */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="mb-4 font-[family-name:var(--font-body)] text-xl font-medium tracking-wide text-[var(--color-text-secondary)] sm:text-2xl"
          >
            {siteConfig.title}
          </motion.p>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 max-w-xl text-[var(--text-body)] leading-relaxed text-[var(--color-text-secondary)]"
          >
            {siteConfig.description}
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="mb-10 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-2.5 font-[family-name:var(--font-mono)] text-sm font-semibold uppercase tracking-widest text-[var(--color-bg)] transition-transform hover:scale-[1.03] active:scale-[0.98]"
            >
              View Work
            </a>
            <a
              href={contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border-hover)] px-6 py-2.5 font-[family-name:var(--font-mono)] text-sm uppercase tracking-widest text-[var(--color-text-secondary)] transition-all hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
            >
              Resume
              <ArrowDown size={14} />
            </a>
          </motion.div>

          {/* Social icons */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 1.6 }}
            className="flex items-center gap-4"
          >
            {socials.map(({ icon: Icon, href, label, hoverColor }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.15, rotate: -5 }}
                whileTap={{ scale: 0.95 }}
                className="group/social flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-all duration-300"
                style={{ '--social-color': hoverColor } as React.CSSProperties}
              >
                <Icon size={18} className="transition-colors duration-300 group-hover/social:text-[var(--social-color)]" />
                <span
                  className="pointer-events-none absolute inset-0 rounded-lg opacity-0 transition-opacity duration-300 group-hover/social:opacity-100"
                  style={{ boxShadow: `0 0 15px ${hoverColor}30, inset 0 0 15px ${hoverColor}10` }}
                />
              </motion.a>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Decorative geometry — parallax layer with rotation */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute -right-24 top-1/2 hidden lg:block"
        style={{ y: decoY, scale: decoScale, rotate: decoRotate }}
      >
        <div className="relative h-[500px] w-[500px] -translate-y-1/2 xl:h-[580px] xl:w-[580px]">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border border-[var(--color-border)] opacity-30" />
          {/* Inner ring */}
          <div className="absolute inset-16 rounded-full border border-[var(--color-accent)]/8" />
          {/* Cross lines */}
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-[var(--color-border)] opacity-20" />
          <div className="absolute left-0 top-1/2 h-px w-full -translate-y-1/2 bg-[var(--color-border)] opacity-20" />
          {/* Center dot */}
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] opacity-40" />
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 0.8 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
        style={{ opacity: contentOpacity }}
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} className="text-[var(--color-text-muted)]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
