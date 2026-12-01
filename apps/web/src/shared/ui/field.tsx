import { useId, type ComponentProps } from 'react';
import { cn } from '@/shared/lib/cn';

type FieldProps = ComponentProps<'input'> & {
  label: string;
  error?: string;
  hint?: string;
};

export function Field({ label, error, hint, className, id, ...props }: FieldProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const message = error ?? hint;

  return (
    <div className={cn('flex flex-col gap-1.5', className)}>
      <label htmlFor={inputId} className="text-sm font-medium text-ink">
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={message ? messageId : undefined}
        className={cn(
          'h-11 rounded-xl border border-line bg-canvas px-3.5 text-sm text-ink placeholder:text-faint',
          'transition-colors hover:border-line-strong focus:border-brand/60 focus:outline-none',
          'disabled:cursor-not-allowed disabled:opacity-60',
          error && 'border-danger/60 hover:border-danger/60',
        )}
        {...props}
      />
      {message && (
        <p id={messageId} className={cn('text-xs', error ? 'text-danger' : 'text-muted')}>
          {message}
        </p>
      )}
    </div>
  );
}
