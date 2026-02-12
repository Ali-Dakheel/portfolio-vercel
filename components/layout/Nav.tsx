'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import { navItems, contact } from '@/data/resume';
import { cn } from '@/lib/utils';

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' },
    );

    navItems.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleNavClick = useCallback(
    (href: string) => {
      setMobileOpen(false);
      const el = document.querySelector(href);
      el?.scrollIntoView({ behavior: 'smooth' });
    },
    [],
  );

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 1.8, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[var(--color-bg)]/80 backdrop-blur-xl border-b border-[var(--color-border)]'
            : 'bg-transparent',
        )}
      >
        <div className="mx-auto flex max-w-[var(--content-max)] items-center justify-between px-[var(--section-px)] py-4">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-[family-name:var(--font-display)] text-xl font-bold tracking-tight text-[var(--color-text)] transition-colors hover:text-[var(--color-accent)]"
          >
            AD
          </button>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map(({ label, href }) => (
              <button
                key={href}
                onClick={() => handleNavClick(href)}
                className={cn(
                  'relative font-[family-name:var(--font-mono)] text-[var(--text-small)] uppercase tracking-widest transition-colors',
                  activeSection === href.slice(1)
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text)]',
                )}
              >
                {label}
                {activeSection === href.slice(1) && (
                  <motion.div
                    layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-[var(--color-accent)]"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </button>
            ))}
            <a
              href={contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-full border border-[var(--color-accent)]/40 px-4 py-1.5 font-[family-name:var(--font-mono)] text-[var(--text-small)] uppercase tracking-widest text-[var(--color-accent)] transition-all hover:bg-[var(--color-accent)] hover:text-[var(--color-bg)]"
            >
              <Download size={13} />
              Resume
            </a>
            <kbd className="cursor-pointer rounded-md border border-[var(--color-border)] bg-[var(--color-bg-inset)] px-2 py-1 font-[family-name:var(--font-mono)] text-[10px] text-[var(--color-text-muted)] transition-colors hover:border-[var(--color-accent)]/30 hover:text-[var(--color-accent)]">
              ⌘K
            </kbd>
          </nav>

          {/* Mobile toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="relative z-50 text-[var(--color-text)] md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 bg-[var(--color-bg)]/95 backdrop-blur-xl md:hidden"
          >
            {navItems.map(({ label, href }, i) => (
              <motion.button
                key={href}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 10 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => handleNavClick(href)}
                className={cn(
                  'font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight transition-colors',
                  activeSection === href.slice(1)
                    ? 'text-[var(--color-accent)]'
                    : 'text-[var(--color-text)]',
                )}
              >
                {label}
              </motion.button>
            ))}
            <motion.a
              href={contact.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ delay: navItems.length * 0.08 }}
              className="mt-4 flex items-center gap-2 rounded-full border border-[var(--color-accent)] px-6 py-2 font-[family-name:var(--font-mono)] text-sm uppercase tracking-widest text-[var(--color-accent)]"
            >
              <Download size={14} />
              Resume
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
