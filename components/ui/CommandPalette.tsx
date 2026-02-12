'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, Hash, Code2, Briefcase, User, Mail } from 'lucide-react';
import { projects, skills, navItems, contact } from '@/data/resume';

interface SearchItem {
  id: string;
  label: string;
  category: string;
  icon: React.ElementType;
  action: () => void;
  keywords: string[];
}

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items = useMemo<SearchItem[]>(() => {
    const scrollTo = (id: string) => {
      setOpen(false);
      document.querySelector(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const sectionItems: SearchItem[] = navItems.map((item) => ({
      id: `nav-${item.href}`,
      label: item.label,
      category: 'Sections',
      icon: Hash,
      action: () => scrollTo(item.href),
      keywords: [item.label.toLowerCase()],
    }));

    const projectItems: SearchItem[] = projects.map((p) => ({
      id: `project-${p.title}`,
      label: p.title,
      category: 'Projects',
      icon: Code2,
      action: () => scrollTo('#projects'),
      keywords: [p.title.toLowerCase(), p.category.toLowerCase(), ...p.tech.map((t) => t.toLowerCase())],
    }));

    const skillItems: SearchItem[] = skills.flatMap((cat) =>
      cat.items.map((skill) => ({
        id: `skill-${skill}`,
        label: skill,
        category: cat.name,
        icon: Briefcase,
        action: () => scrollTo('#skills'),
        keywords: [skill.toLowerCase(), cat.name.toLowerCase()],
      }))
    );

    const actionItems: SearchItem[] = [
      {
        id: 'action-resume',
        label: 'Download Resume',
        category: 'Actions',
        icon: User,
        action: () => { setOpen(false); window.open(contact.resumePath, '_blank'); },
        keywords: ['resume', 'cv', 'download', 'pdf'],
      },
      {
        id: 'action-email',
        label: `Email ${contact.email}`,
        category: 'Actions',
        icon: Mail,
        action: () => { setOpen(false); window.location.href = `mailto:${contact.email}`; },
        keywords: ['email', 'contact', 'mail'],
      },
    ];

    return [...sectionItems, ...projectItems, ...skillItems, ...actionItems];
  }, []);

  const filtered = useMemo(() => {
    if (!query) return items.slice(0, 8);
    const q = query.toLowerCase();
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.keywords.some((k) => k.includes(q))
    ).slice(0, 10);
  }, [query, items]);

  // Keyboard shortcut to open
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setOpen(false);
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Focus input when opened
  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
    }
  }, [open]);

  // Keyboard navigation inside palette
  function handleInputKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.min(prev + 1, filtered.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' && filtered[selectedIndex]) {
      filtered[selectedIndex].action();
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />

          {/* Palette */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed left-1/2 top-[20%] z-[101] w-full max-w-lg -translate-x-1/2 overflow-hidden rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-bg-raised)] shadow-2xl shadow-black/50"
          >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-[var(--color-border)] px-4 py-3">
              <Search size={16} className="shrink-0 text-[var(--color-text-muted)]" />
              <input
                ref={inputRef}
                value={query}
                onChange={(e) => { setQuery(e.target.value); setSelectedIndex(0); }}
                onKeyDown={handleInputKeyDown}
                placeholder="Search projects, skills, actions..."
                className="w-full bg-transparent font-[family-name:var(--font-body)] text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none"
              />
              <kbd className="hidden shrink-0 rounded border border-[var(--color-border)] px-1.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] text-[var(--color-text-muted)] sm:inline">
                ESC
              </kbd>
            </div>

            {/* Results */}
            <div className="max-h-72 overflow-y-auto py-2">
              {filtered.length === 0 && (
                <p className="px-4 py-6 text-center text-sm text-[var(--color-text-muted)]">
                  No results found.
                </p>
              )}
              {filtered.map((item, i) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.id}
                    onClick={item.action}
                    onMouseEnter={() => setSelectedIndex(i)}
                    className={`flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors ${
                      i === selectedIndex
                        ? 'bg-[var(--color-accent-dim)] text-[var(--color-accent)]'
                        : 'text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-inset)]'
                    }`}
                  >
                    <Icon size={15} className="shrink-0 opacity-60" />
                    <div className="flex-1 min-w-0">
                      <span className="block truncate text-sm">{item.label}</span>
                    </div>
                    <span className="shrink-0 font-[family-name:var(--font-mono)] text-[10px] uppercase tracking-wider opacity-40">
                      {item.category}
                    </span>
                    {i === selectedIndex && (
                      <ArrowRight size={12} className="shrink-0 opacity-60" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Footer hint */}
            <div className="flex items-center gap-4 border-t border-[var(--color-border)] px-4 py-2">
              <span className="flex items-center gap-1 font-[family-name:var(--font-mono)] text-[10px] text-[var(--color-text-muted)]">
                <kbd className="rounded border border-[var(--color-border)] px-1">↑↓</kbd>
                navigate
              </span>
              <span className="flex items-center gap-1 font-[family-name:var(--font-mono)] text-[10px] text-[var(--color-text-muted)]">
                <kbd className="rounded border border-[var(--color-border)] px-1">↵</kbd>
                select
              </span>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
