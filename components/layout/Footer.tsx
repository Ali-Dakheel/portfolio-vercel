export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] px-[var(--section-px)] py-8">
      <div className="mx-auto flex max-w-[var(--content-max)] flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="font-[family-name:var(--font-mono)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
          &copy; {new Date().getFullYear()} Ali Dakheel
        </p>
        <p className="font-[family-name:var(--font-mono)] text-[var(--text-xs)] text-[var(--color-text-muted)]">
          Built with Next.js, TypeScript &amp; Framer Motion
        </p>
      </div>
    </footer>
  );
}
