'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { projects, experiences, skills, siteConfig, contact, stats } from '@/data/resume';

const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

interface TerminalLine {
  id: number;
  type: 'input' | 'output' | 'error' | 'accent';
  text: string;
}

const WELCOME = [
  '',
  '  ╔══════════════════════════════════════════╗',
  '  ║   ALI DAKHEEL — Terminal Portfolio v1.0  ║',
  '  ╠══════════════════════════════════════════╣',
  '  ║  Type "help" for available commands.     ║',
  '  ║  Type "exit" to return to portfolio.     ║',
  '  ╚══════════════════════════════════════════╝',
  '',
];

function processCommand(raw: string): { lines: string[]; type: 'output' | 'error' | 'accent' } {
  const input = raw.trim().toLowerCase();
  const parts = input.split(/\s+/);
  const cmd = parts[0];
  const arg = parts.slice(1).join(' ');

  switch (cmd) {
    case 'help':
      return {
        type: 'output',
        lines: [
          'Available commands:',
          '',
          '  whoami          — About me',
          '  ls projects     — List all projects',
          '  ls skills       — List all skills',
          '  ls experience   — List work experience',
          '  cat <project>   — View project details (by number)',
          '  grep <keyword>  — Search across everything',
          '  stats           — Key metrics',
          '  contact         — Contact information',
          '  resume          — Open resume PDF',
          '  clear           — Clear terminal',
          '  exit            — Return to portfolio',
          '',
          '  Tip: Try "grep AI" or "cat 1"',
        ],
      };

    case 'whoami':
      return {
        type: 'accent',
        lines: [
          `${siteConfig.name} — ${siteConfig.title}`,
          '',
          siteConfig.description,
          '',
          `Location: ${contact.location}`,
          `Email: ${contact.email}`,
          `GitHub: ${contact.github}`,
        ],
      };

    case 'ls':
      if (arg === 'projects' || arg === 'project') {
        return {
          type: 'output',
          lines: [
            'PROJECTS',
            '─'.repeat(50),
            ...projects.map((p, i) => `  [${i + 1}] ${p.title}  (${p.category})  ${p.impact}`),
            '',
            'Use "cat <number>" to view details.',
          ],
        };
      }
      if (arg === 'skills' || arg === 'skill') {
        return {
          type: 'output',
          lines: skills.flatMap((cat) => [
            `  ${cat.name.toUpperCase()}`,
            `    ${cat.items.join(' · ')}`,
            '',
          ]),
        };
      }
      if (arg === 'experience' || arg === 'exp') {
        return {
          type: 'output',
          lines: experiences.flatMap((exp) => [
            `  ${exp.title} @ ${exp.company}`,
            `  ${exp.period} · ${exp.location}${exp.type === 'current' ? ' [CURRENT]' : ''}`,
            ...exp.achievements.map((a) => `    • ${a}`),
            `    Tech: ${exp.tech.join(', ')}`,
            '',
          ]),
        };
      }
      return { type: 'error', lines: [`ls: cannot access '${arg}': use "ls projects", "ls skills", or "ls experience"`] };

    case 'cat': {
      const num = parseInt(arg, 10);
      if (isNaN(num) || num < 1 || num > projects.length) {
        return { type: 'error', lines: [`cat: invalid project number. Use 1-${projects.length}`] };
      }
      const p = projects[num - 1];
      return {
        type: 'accent',
        lines: [
          p.title,
          '═'.repeat(p.title.length),
          `Category: ${p.category}`,
          `Impact: ${p.impact}`,
          '',
          p.description,
          '',
          `Tech: ${p.tech.join(' · ')}`,
        ],
      };
    }

    case 'grep': {
      if (!arg) return { type: 'error', lines: ['grep: missing search pattern. Usage: grep <keyword>'] };
      const q = arg.toLowerCase();
      const results: string[] = [];

      projects.forEach((p, i) => {
        const haystack = `${p.title} ${p.description} ${p.tech.join(' ')} ${p.category}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push(`  [PROJECT] ${p.title} — ${p.impact}`);
        }
      });
      skills.forEach((cat) => {
        cat.items.forEach((s) => {
          if (s.toLowerCase().includes(q)) {
            results.push(`  [SKILL] ${s} (${cat.name})`);
          }
        });
      });
      experiences.forEach((exp) => {
        const haystack = `${exp.title} ${exp.company} ${exp.achievements.join(' ')} ${exp.tech.join(' ')}`.toLowerCase();
        if (haystack.includes(q)) {
          results.push(`  [EXP] ${exp.title} @ ${exp.company}`);
        }
      });

      if (results.length === 0) return { type: 'error', lines: [`grep: no matches for "${arg}"`] };
      return { type: 'output', lines: [`Found ${results.length} result(s) for "${arg}":`, '', ...results] };
    }

    case 'stats':
      return {
        type: 'accent',
        lines: stats.map((s) => `  ${s.value.padEnd(6)} ${s.label}`),
      };

    case 'contact':
      return {
        type: 'accent',
        lines: [
          `  Email:    ${contact.email}`,
          `  Phone:    ${contact.phone}`,
          `  GitHub:   ${contact.github}`,
          `  LinkedIn: ${contact.linkedin}`,
          `  Location: ${contact.location}`,
        ],
      };

    case 'resume':
      window.open(contact.resumePath, '_blank');
      return { type: 'output', lines: ['Opening resume in new tab...'] };

    case 'sudo':
      return { type: 'accent', lines: ['Nice try. 😏'] };

    case 'neofetch':
      return {
        type: 'accent',
        lines: [
          '       ╱╲        ali@portfolio',
          '      ╱  ╲       ──────────────',
          '     ╱ AD ╲      OS: Next.js 16',
          '    ╱──────╲     Shell: TypeScript',
          '   ╱ ╱    ╲ ╲    Theme: Obsidian Editorial',
          '  ╱ ╱      ╲ ╲   Icons: Lucide',
          ' ╱ ╱        ╲ ╲  Font: Syne · Outfit · JetBrains Mono',
          `              ╲   Uptime: ${stats[0].value} years`,
        ],
      };

    case '':
      return { type: 'output', lines: [''] };

    default:
      return { type: 'error', lines: [`command not found: ${cmd}. Type "help" for available commands.`] };
  }
}

export function Terminal() {
  const [active, setActive] = useState(false);
  const [lines, setLines] = useState<TerminalLine[]>([]);
  const [input, setInput] = useState('');
  const [lineCounter, setLineCounter] = useState(0);
  const konamiProgress = useRef(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Konami code listener
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (active) return;
      if (e.key === KONAMI[konamiProgress.current]) {
        konamiProgress.current++;
        if (konamiProgress.current === KONAMI.length) {
          konamiProgress.current = 0;
          setActive(true);
        }
      } else {
        konamiProgress.current = 0;
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [active]);

  // Initialize welcome message
  useEffect(() => {
    if (active) {
      let id = 0;
      const welcomeLines: TerminalLine[] = WELCOME.map((text) => ({
        id: id++,
        type: 'accent' as const,
        text,
      }));
      setLines(welcomeLines);
      setLineCounter(id);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [active]);

  // Auto-scroll
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [lines]);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      const cmd = input;
      setInput('');

      if (cmd.trim().toLowerCase() === 'exit') {
        setActive(false);
        setLines([]);
        return;
      }

      if (cmd.trim().toLowerCase() === 'clear') {
        setLines([]);
        setLineCounter(0);
        return;
      }

      const { lines: outputLines, type } = processCommand(cmd);

      let id = lineCounter;
      const newLines: TerminalLine[] = [
        { id: id++, type: 'input', text: `$ ${cmd}` },
        ...outputLines.map((text) => ({ id: id++, type, text })),
      ];

      setLines((prev) => [...prev, ...newLines]);
      setLineCounter(id);
    },
    [input, lineCounter]
  );

  return (
    <AnimatePresence>
      {active && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-black/90 p-4 backdrop-blur-xl"
        >
          <motion.div
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full max-h-[600px] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-[var(--color-border-hover)] bg-[var(--color-bg)] shadow-2xl shadow-[var(--color-accent)]/5"
          >
            {/* Title bar */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-2.5">
              <div className="flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-[#ff5f57]" />
                <div className="h-3 w-3 rounded-full bg-[#febc2e]" />
                <div className="h-3 w-3 rounded-full bg-[#28c840]" />
              </div>
              <span className="font-[family-name:var(--font-mono)] text-[11px] text-[var(--color-text-muted)]">
                ali@portfolio:~
              </span>
              <button
                onClick={() => { setActive(false); setLines([]); }}
                className="text-[var(--color-text-muted)] transition-colors hover:text-[var(--color-text)]"
              >
                <X size={14} />
              </button>
            </div>

            {/* Terminal body */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 font-[family-name:var(--font-mono)] text-sm" onClick={() => inputRef.current?.focus()}>
              {lines.map((line) => (
                <div
                  key={line.id}
                  className={
                    line.type === 'input'
                      ? 'text-[var(--color-text-secondary)]'
                      : line.type === 'error'
                        ? 'text-red-400'
                        : line.type === 'accent'
                          ? 'text-[var(--color-accent)]'
                          : 'text-[var(--color-text)]'
                  }
                >
                  <pre className="whitespace-pre-wrap break-words leading-relaxed">{line.text || ' '}</pre>
                </div>
              ))}

              {/* Input line */}
              <form onSubmit={handleSubmit} className="flex items-center gap-2 pt-1">
                <span className="text-[var(--color-accent)]">$</span>
                <input
                  ref={inputRef}
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  className="flex-1 bg-transparent text-[var(--color-text)] outline-none caret-[var(--color-accent)]"
                  autoFocus
                  spellCheck={false}
                  autoComplete="off"
                />
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
