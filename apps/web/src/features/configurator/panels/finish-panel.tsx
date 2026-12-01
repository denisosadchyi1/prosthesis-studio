import { MousePointerClick, PaintBucket } from 'lucide-react';
import { HexColorInput, HexColorPicker } from 'react-colorful';
import { MATERIAL_LIST, PALETTE } from '../catalog/materials';
import { MODELS } from '../catalog/models';
import { useConfigurator } from '../store';
import { MaterialSwatch } from './material-swatch';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/button';

function EmptySelection() {
  return (
    <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line px-6 py-10 text-center">
      <MousePointerClick className="size-6 text-brand" />
      <p className="text-sm font-medium text-ink">Select a part to finish it</p>
      <p className="text-xs leading-relaxed text-muted">
        Click any part of the model, or pick one from the list. Drag to orbit, scroll to zoom.
      </p>
    </div>
  );
}

export function FinishPanel() {
  const modelId = useConfigurator((state) => state.modelId);
  const selectedPart = useConfigurator((state) => state.selectedPart);
  const finish = useConfigurator((state) => (selectedPart ? state.parts[selectedPart] : undefined));
  const setMaterial = useConfigurator((state) => state.setMaterial);
  const setColor = useConfigurator((state) => state.setColor);
  const previewColor = useConfigurator((state) => state.previewColor);
  const commitPreview = useConfigurator((state) => state.commitPreview);
  const applyToAllParts = useConfigurator((state) => state.applyToAllParts);

  const part = MODELS[modelId].parts.find((candidate) => candidate.key === selectedPart);
  if (!part || !finish || !selectedPart) return <EmptySelection />;

  return (
    <div className="flex flex-col gap-6">
      <header>
        <p className="text-xs font-medium tracking-wider text-faint uppercase">Editing</p>
        <h2 className="mt-1 text-lg font-semibold text-ink">{part.label}</h2>
      </header>

      <section aria-labelledby="material-heading">
        <h3 id="material-heading" className="text-sm font-medium text-ink">
          Material
        </h3>
        <div
          role="radiogroup"
          aria-labelledby="material-heading"
          className="mt-3 grid grid-cols-4 gap-1.5"
        >
          {MATERIAL_LIST.map((preset) => {
            const active = preset.id === finish.material;
            return (
              <button
                key={preset.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setMaterial(selectedPart, preset.id)}
                className={cn(
                  'flex flex-col items-center gap-1.5 rounded-xl px-1 pt-2.5 pb-2 text-center transition-colors',
                  active ? 'bg-brand/10 ring-1 ring-brand/50' : 'hover:bg-white/[0.04]',
                )}
              >
                <MaterialSwatch preset={preset} className="size-10" />
                <span className="text-[10.5px] leading-tight text-muted">{preset.label}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="color-heading">
        <div className="flex items-center justify-between">
          <h3 id="color-heading" className="text-sm font-medium text-ink">
            Color
          </h3>
          <label className="flex items-center gap-2 rounded-lg border border-line bg-canvas px-2 py-1 text-xs text-muted">
            <span aria-hidden="true">#</span>
            <span className="sr-only">Hex color</span>
            <HexColorInput
              color={finish.color}
              onChange={(color) => setColor(selectedPart, color)}
              className="w-16 bg-transparent font-mono text-ink uppercase outline-none"
            />
          </label>
        </div>

        {/* Dragging previews live; the history entry is written once the pointer is released. */}
        <div
          className="color-picker mt-3"
          onPointerUp={commitPreview}
          onKeyUp={commitPreview}
          onBlur={commitPreview}
        >
          <HexColorPicker
            color={finish.color}
            onChange={(color) => previewColor(selectedPart, color)}
          />
        </div>

        <div className="mt-3 grid grid-cols-8 gap-1.5">
          {PALETTE.map((color) => (
            <button
              key={color}
              type="button"
              aria-label={`Use ${color}`}
              title={color}
              onClick={() => setColor(selectedPart, color)}
              className={cn(
                'aspect-square rounded-lg ring-1 ring-white/10 transition-transform hover:scale-110',
                finish.color === color && 'ring-2 ring-brand',
              )}
              style={{ backgroundColor: color }}
            />
          ))}
        </div>
      </section>

      <Button variant="secondary" size="sm" onClick={() => applyToAllParts(finish)}>
        <PaintBucket />
        Apply this finish to every part
      </Button>
    </div>
  );
}
