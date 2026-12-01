import { cn } from '@/shared/lib/cn';

export function Spinner({ className }: { className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      className={cn(
        'inline-block size-5 animate-spin rounded-full border-2 border-current border-r-transparent',
        className,
      )}
    />
  );
}

export function PageSpinner() {
  return (
    <div className="grid min-h-[50vh] place-items-center text-muted">
      <Spinner className="size-6" />
    </div>
  );
}
