import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'ai' | 'enterprise' | 'government' | 'mobile' | 'ecommerce';

const variantStyles: Record<BadgeVariant, string> = {
  default: 'border-[var(--color-border-hover)] text-[var(--color-text-secondary)]',
  ai: 'border-[var(--color-cat-ai)]/40 text-[var(--color-cat-ai)]',
  enterprise: 'border-[var(--color-cat-enterprise)]/40 text-[var(--color-cat-enterprise)]',
  government: 'border-[var(--color-cat-gov)]/40 text-[var(--color-cat-gov)]',
  mobile: 'border-[var(--color-cat-mobile)]/40 text-[var(--color-cat-mobile)]',
  ecommerce: 'border-[var(--color-cat-ecom)]/40 text-[var(--color-cat-ecom)]',
};

interface BadgeProps {
  label: string;
  variant?: BadgeVariant;
  className?: string;
}

export function Badge({ label, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-block rounded-full border px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[var(--text-xs)] leading-relaxed transition-colors',
        variantStyles[variant],
        className,
      )}
    >
      {label}
    </span>
  );
}
