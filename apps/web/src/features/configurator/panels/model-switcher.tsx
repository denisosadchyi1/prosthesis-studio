import type { ProsthesisModelId } from '@prosthesis/shared';
import { useState } from 'react';
import { useNavigate } from 'react-router';
import { MODEL_LIST } from '../catalog/models';
import { selectHasChanges, useConfigurator } from '../store';
import { cn } from '@/shared/lib/cn';
import { Button } from '@/shared/ui/button';
import { Dialog } from '@/shared/ui/dialog';

export function ModelSwitcher() {
  const modelId = useConfigurator((state) => state.modelId);
  const hasChanges = useConfigurator(selectHasChanges);
  const isSavedDesign = useConfigurator((state) => state.design !== null);
  const navigate = useNavigate();
  const [pending, setPending] = useState<ProsthesisModelId | null>(null);

  const open = (target: ProsthesisModelId) => {
    useConfigurator.getState().startNew(target);
    navigate(`/studio/${target}`);
  };

  const request = (target: ProsthesisModelId) => {
    if (target === modelId && !isSavedDesign) return;
    if (hasChanges) setPending(target);
    else open(target);
  };

  return (
    <section aria-labelledby="model-heading">
      <h2
        id="model-heading"
        className="px-1 text-xs font-medium tracking-wider text-faint uppercase"
      >
        Model
      </h2>
      <div className="mt-2 grid grid-cols-2 gap-1 rounded-xl bg-canvas p-1 ring-1 ring-line">
        {MODEL_LIST.map((model) => (
          <button
            key={model.id}
            type="button"
            aria-pressed={model.id === modelId}
            onClick={() => request(model.id)}
            className={cn(
              'rounded-lg px-2 py-2 text-xs font-medium transition-colors',
              model.id === modelId
                ? 'bg-raised text-ink shadow ring-1 ring-line'
                : 'text-muted hover:text-ink',
            )}
          >
            {model.name}
          </button>
        ))}
      </div>

      <Dialog
        open={pending !== null}
        onOpenChange={(next) => !next && setPending(null)}
        title="Discard unsaved changes?"
        description="Switching the model starts a new design. Your current changes are not saved yet."
      >
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={() => setPending(null)}>
            Keep editing
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (pending) open(pending);
              setPending(null);
            }}
          >
            Discard and switch
          </Button>
        </div>
      </Dialog>
    </section>
  );
}
