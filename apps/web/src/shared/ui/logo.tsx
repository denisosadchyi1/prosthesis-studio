import { cn } from '@/shared/lib/cn';

export function Logo({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span
      className={cn('inline-flex items-center gap-2.5 font-semibold tracking-tight', className)}
    >
      <svg viewBox="0 0 32 32" className="size-8" aria-hidden="true">
        <rect width="32" height="32" rx="8" fill="#0f1a1a" stroke="rgb(94 234 212 / 0.25)" />
        <path d="M12 6h8l-1.5 9h-5L12 6Z" fill="#5eead4" />
        <rect x="14.5" y="15" width="3" height="8" rx="1.5" fill="#99f6e4" />
        <path
          d="M10 23.5c0-.8.7-1.5 1.5-1.5h6.8c2.6 0 4.7 1.5 4.7 3.2 0 .5-.4.8-.8.8H11.5c-.8 0-1.5-.7-1.5-1.5v-1Z"
          fill="#5eead4"
        />
      </svg>
      {/* Visually hidden rather than removed on phones, so the link keeps its accessible name. */}
      <span className={cn(compact && 'sr-only sm:not-sr-only')}>
        Prosthesis <span className="text-brand">Studio</span>
      </span>
    </span>
  );
}
