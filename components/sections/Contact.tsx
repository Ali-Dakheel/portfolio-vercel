'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Github, Linkedin, Download, ExternalLink } from 'lucide-react';
import { Section } from '@/components/layout/Section';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { ScrollReveal } from '@/components/effects/ScrollReveal';
import { contact, siteConfig } from '@/data/resume';

const contactDetails = [
  { icon: Mail, label: 'Email', value: contact.email, href: `mailto:${contact.email}` },
  { icon: Phone, label: 'Phone', value: contact.phone, href: `tel:${contact.phone.replace(/\s/g, '')}` },
  { icon: MapPin, label: 'Location', value: contact.location, href: undefined },
];

const socialLinks = [
  { icon: Github, label: 'GitHub', href: contact.github },
  { icon: Linkedin, label: 'LinkedIn', href: contact.linkedin },
];

export function Contact() {
  return (
    <Section id="contact" background="raised">
      <SectionHeading title="Contact" />

      <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
        {/* Left — info */}
        <ScrollReveal>
          <p className="mb-8 font-[family-name:var(--font-display)] text-2xl font-bold leading-snug text-[var(--color-text)] sm:text-3xl">
            Let&apos;s build something
            <span className="text-[var(--color-accent)]"> exceptional</span> together.
          </p>

          <div className="space-y-5">
            {contactDetails.map(({ icon: Icon, label, value, href }) => {
              const content = (
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-accent)]">
                    <Icon size={18} />
                  </div>
                  <div>
                    <p className="font-[family-name:var(--font-mono)] text-[var(--text-xs)] uppercase tracking-wider text-[var(--color-text-muted)]">
                      {label}
                    </p>
                    <p className="text-[var(--text-body)] text-[var(--color-text)]">
                      {value}
                    </p>
                  </div>
                </div>
              );

              if (href) {
                return (
                  <motion.a
                    key={label}
                    href={href}
                    target={href.startsWith('mailto') || href.startsWith('tel') ? undefined : '_blank'}
                    rel="noopener noreferrer"
                    whileHover={{ x: 4 }}
                    className="block transition-colors"
                  >
                    {content}
                  </motion.a>
                );
              }
              return <div key={label}>{content}</div>;
            })}
          </div>

          {/* Social links */}
          <div className="mt-8 flex gap-3">
            {socialLinks.map(({ icon: Icon, label, href }) => (
              <motion.a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
                className="flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--color-border)] text-[var(--color-text-secondary)] transition-colors hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)]"
              >
                <Icon size={18} />
              </motion.a>
            ))}
          </div>
        </ScrollReveal>

        {/* Right — availability & CTA */}
        <ScrollReveal delay={0.15}>
          <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-inset)] p-6">
            <h3 className="mb-5 font-[family-name:var(--font-display)] text-lg font-bold text-[var(--color-text)]">
              Available for
            </h3>

            <div className="mb-6 space-y-3">
              {siteConfig.availability.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="h-1.5 w-1.5 rounded-full bg-[var(--color-accent)]" />
                  <span className="text-[var(--text-body)] text-[var(--color-text-secondary)]">
                    {item}
                  </span>
                </div>
              ))}
            </div>

            <div className="mb-6 rounded-lg bg-[var(--color-accent)]/5 px-4 py-3">
              <p className="font-[family-name:var(--font-mono)] text-[var(--text-small)] text-[var(--color-text-secondary)]">
                Response time:{' '}
                <span className="font-semibold text-[var(--color-accent)]">
                  {siteConfig.responseTime}
                </span>
              </p>
            </div>

            <a
              href={contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex w-full items-center justify-center gap-2 rounded-full bg-[var(--color-accent)] px-6 py-3 font-[family-name:var(--font-mono)] text-sm font-semibold uppercase tracking-widest text-[var(--color-bg)] transition-transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Download size={16} />
              Download Resume
            </a>

            <a
              href={`mailto:${contact.email}`}
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-full border border-[var(--color-border-hover)] px-6 py-3 font-[family-name:var(--font-mono)] text-sm uppercase tracking-widest text-[var(--color-text-secondary)] transition-all hover:border-[var(--color-accent)]/50 hover:text-[var(--color-accent)]"
            >
              <ExternalLink size={14} />
              Send Email
            </a>
          </div>
        </ScrollReveal>
      </div>
    </Section>
  );
}
