import { Camera, Redo2, RotateCcw, Undo2 } from 'lucide-react';
import { useEffect, type ReactNode, type RefObject } from 'react';
import { toast } from 'sonner';
import { MODELS } from '../catalog/models';
import { downloadBlob, type CaptureApi } from '../scene/capture';
import { useConfigurator } from '../store';

function ToolButton({
  label,
  shortcut,
  onClick,
  disabled,
  children,
}: {
  label: string;
  shortcut?: string;
  onClick: () => void;
  disabled?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
      title={shortcut ? `${label} (${shortcut})` : label}
      className="grid size-9 place-items-center rounded-lg text-muted transition-colors hover:bg-white/[0.08] hover:text-ink disabled:pointer-events-none disabled:opacity-35 [&_svg]:size-4"
    >
      {children}
    </button>
  );
}

const isMac = typeof navigator !== 'undefined' && /Mac|iPhone|iPad/.test(navigator.platform);
const MOD = isMac ? '⌘' : 'Ctrl';

function useHistoryShortcuts() {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, [contenteditable="true"]')) return;
      if (!(event.metaKey || event.ctrlKey)) return;

      const key = event.key.toLowerCase();
      const { undo, redo } = useConfigurator.getState();
      if (key === 'z' && !event.shiftKey) undo();
      else if ((key === 'z' && event.shiftKey) || key === 'y') redo();
      else return;
      event.preventDefault();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);
}

export function Toolbar({ captureRef }: { captureRef: RefObject<CaptureApi | null> }) {
  const canUndo = useConfigurator((state) => state.past.length > 0);
  const canRedo = useConfigurator((state) => state.future.length > 0);
  const undo = useConfigurator((state) => state.undo);
  const redo = useConfigurator((state) => state.redo);
  const reset = useConfigurator((state) => state.reset);
  const modelId = useConfigurator((state) => state.modelId);
  useHistoryShortcuts();

  const screenshot = async () => {
    try {
      const blob = await captureRef.current?.screenshot();
      if (blob)
        downloadBlob(blob, `${MODELS[modelId].name.toLowerCase().replace(/\s+/g, '-')}.png`);
    } catch {
      toast.error('Could not capture the view');
    }
  };

  return (
    <div
      role="toolbar"
      aria-label="Design history and view"
      className="absolute top-4 left-1/2 flex -translate-x-1/2 items-center gap-0.5 rounded-xl border border-line bg-panel/80 p-1 shadow-lg shadow-black/30 backdrop-blur"
    >
      <ToolButton label="Undo" shortcut={`${MOD}+Z`} onClick={undo} disabled={!canUndo}>
        <Undo2 />
      </ToolButton>
      <ToolButton label="Redo" shortcut={`${MOD}+Shift+Z`} onClick={redo} disabled={!canRedo}>
        <Redo2 />
      </ToolButton>
      <ToolButton label="Reset to defaults" onClick={reset}>
        <RotateCcw />
      </ToolButton>
      <span className="mx-1 h-5 w-px bg-line" aria-hidden="true" />
      <ToolButton label="Download screenshot" onClick={screenshot}>
        <Camera />
      </ToolButton>
    </div>
  );
}
