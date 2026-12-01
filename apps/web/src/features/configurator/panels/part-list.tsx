import { MATERIALS } from '../catalog/materials';
import { MODELS } from '../catalog/models';
import { useConfigurator } from '../store';
import { cn } from '@/shared/lib/cn';

export function PartList() {
  const modelId = useConfigurator((state) => state.modelId);
  const parts = useConfigurator((state) => state.parts);
  const selectedPart = useConfigurator((state) => state.selectedPart);
  const selectPart = useConfigurator((state) => state.selectPart);
  const hoverPart = useConfigurator((state) => state.hoverPart);

  return (
    <section aria-labelledby="parts-heading">
      <h2
        id="parts-heading"
        className="px-1 text-xs font-medium tracking-wider text-faint uppercase"
      >
        Parts
      </h2>
      <ul className="mt-2 flex flex-col gap-0.5">
        {MODELS[modelId].parts.map((part) => {
          const finish = parts[part.key];
          const selected = part.key === selectedPart;
          return (
            <li key={part.key}>
              <button
                type="button"
                aria-pressed={selected}
                onClick={() => selectPart(selected ? null : part.key)}
                onPointerEnter={() => hoverPart(part.key)}
                onPointerLeave={() => hoverPart(null)}
                className={cn(
                  'flex w-full items-center gap-3 rounded-xl px-2.5 py-2 text-left transition-colors',
                  selected ? 'bg-brand/10 ring-1 ring-brand/40' : 'hover:bg-white/[0.04]',
                )}
              >
                <span
                  className="size-6 shrink-0 rounded-full ring-1 ring-white/15"
                  style={{ backgroundColor: finish?.color }}
                />
                <span className="min-w-0 flex-1">
                  <span className={cn('block text-sm', selected ? 'text-ink' : 'text-ink/90')}>
                    {part.label}
                  </span>
                  <span className="block truncate text-xs text-muted">
                    {finish ? MATERIALS[finish.material].label : '—'}
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
