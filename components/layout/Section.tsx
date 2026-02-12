import { cn } from '@/lib/utils';

interface SectionProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  background?: 'default' | 'raised' | 'inset';
}

export function Section({ id, children, className, background = 'default' }: SectionProps) {
  return (
    <section
      id={id}
      className={cn(
        'relative py-[var(--section-py)] px-[var(--section-px)]',
        background === 'raised' && 'bg-[var(--color-bg-raised)]',
        background === 'inset' && 'bg-[var(--color-bg-inset)]',
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[var(--content-max)]">
        {children}
      </div>
    </section>
  );
}
