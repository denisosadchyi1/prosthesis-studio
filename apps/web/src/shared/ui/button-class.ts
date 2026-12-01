import { cn } from '@/shared/lib/cn';

const VARIANTS = {
  primary: 'bg-brand text-brand-ink hover:bg-brand-strong shadow-[0_0_0_1px_rgb(94_234_212/0.4)]',
  secondary: 'bg-raised text-ink border border-line hover:border-line-strong hover:bg-white/[0.06]',
  ghost: 'text-muted hover:text-ink hover:bg-white/[0.06]',
  danger: 'bg-danger/10 text-danger border border-danger/30 hover:bg-danger/20',
} as const;

const SIZES = {
  sm: 'h-8 px-3 text-sm gap-1.5 rounded-lg',
  md: 'h-10 px-4 text-sm gap-2 rounded-xl',
  lg: 'h-12 px-6 text-base gap-2 rounded-xl',
  icon: 'size-9 rounded-lg',
} as const;

export type ButtonVariant = keyof typeof VARIANTS;
export type ButtonSize = keyof typeof SIZES;

/** Shared so links can look like buttons without wrapping one in the other. */
export function buttonClass({
  variant = 'primary',
  size = 'md',
  className,
}: { variant?: ButtonVariant; size?: ButtonSize; className?: string } = {}) {
  return cn(
    'inline-flex shrink-0 items-center justify-center font-medium whitespace-nowrap transition-colors',
    'disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4',
    VARIANTS[variant],
    SIZES[size],
    className,
  );
}
