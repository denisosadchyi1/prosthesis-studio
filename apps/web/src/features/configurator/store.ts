import {
  findPartIssues,
  type DesignDto,
  type MaterialId,
  type PartFinish,
  type ProsthesisModelId,
} from '@prosthesis/shared';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MATERIALS } from './catalog/materials';
import { defaultParts } from './catalog/models';

type Parts = Record<string, PartFinish>;

const HISTORY_LIMIT = 50;
const DEFAULT_MODEL: ProsthesisModelId = 'transfemoral-leg';

interface ConfiguratorState {
  modelId: ProsthesisModelId;
  parts: Parts;
  selectedPart: string | null;
  hoveredPart: string | null;
  /** The saved design being edited; `null` for a new, unsaved configuration. */
  design: { id: string; name: string } | null;
  /** Parts as last loaded or saved; the draft has unsaved changes while `parts` differs from it. */
  savedParts: Parts;
  past: Parts[];
  future: Parts[];
  /** State before an in-progress continuous edit (e.g. dragging the color picker). */
  pendingSnapshot: Parts | null;
}

interface ConfiguratorActions {
  startNew: (modelId: ProsthesisModelId) => void;
  loadDesign: (design: DesignDto) => void;
  markSaved: (design: { id: string; name: string; parts: Parts }) => void;
  selectPart: (part: string | null) => void;
  hoverPart: (part: string | null) => void;
  setMaterial: (part: string, material: MaterialId) => void;
  setColor: (part: string, color: string) => void;
  /** Updates the color without creating a history entry until `commitPreview` is called. */
  previewColor: (part: string, color: string) => void;
  commitPreview: () => void;
  applyToAllParts: (finish: PartFinish) => void;
  undo: () => void;
  redo: () => void;
  reset: () => void;
}

export type ConfiguratorStore = ConfiguratorState & ConfiguratorActions;

function sameParts(a: Parts, b: Parts): boolean {
  const keys = Object.keys(a);
  if (keys.length !== Object.keys(b).length) return false;
  return keys.every(
    (key) => a[key]?.material === b[key]?.material && a[key]?.color === b[key]?.color,
  );
}

/** Derived rather than stored, so undoing back to the saved state clears it. */
export function selectHasChanges(state: ConfiguratorState): boolean {
  return !sameParts(state.parts, state.savedParts);
}

function freshState(modelId: ProsthesisModelId): ConfiguratorState {
  const parts = defaultParts(modelId);
  return {
    modelId,
    parts,
    selectedPart: null,
    hoveredPart: null,
    design: null,
    savedParts: parts,
    past: [],
    future: [],
    pendingSnapshot: null,
  };
}

/** Records the current (or pre-preview) parts in history and applies `next`. */
function commit(state: ConfiguratorState, next: Parts): Partial<ConfiguratorState> {
  if (next === state.parts) return {};
  return {
    parts: next,
    past: [...state.past, state.pendingSnapshot ?? state.parts].slice(-HISTORY_LIMIT),
    future: [],
    pendingSnapshot: null,
  };
}

function withPart(parts: Parts, part: string, patch: Partial<PartFinish>): Parts {
  const current = parts[part];
  if (!current) return parts;
  return { ...parts, [part]: { ...current, ...patch } };
}

export const useConfigurator = create<ConfiguratorStore>()(
  persist(
    (set) => ({
      ...freshState(DEFAULT_MODEL),

      startNew: (modelId) => set(freshState(modelId)),

      loadDesign: (design) =>
        set({
          ...freshState(design.modelId),
          parts: design.parts,
          savedParts: design.parts,
          design: { id: design.id, name: design.name },
        }),

      markSaved: ({ parts, ...design }) => set({ design, savedParts: parts }),

      selectPart: (selectedPart) => set({ selectedPart }),
      hoverPart: (hoveredPart) => set({ hoveredPart }),

      setMaterial: (part, material) =>
        set((state) =>
          commit(
            state,
            withPart(state.parts, part, { material, color: MATERIALS[material].defaultColor }),
          ),
        ),

      setColor: (part, color) =>
        set((state) => commit(state, withPart(state.parts, part, { color }))),

      previewColor: (part, color) =>
        set((state) => ({
          parts: withPart(state.parts, part, { color }),
          pendingSnapshot: state.pendingSnapshot ?? state.parts,
        })),

      commitPreview: () =>
        set((state) =>
          state.pendingSnapshot
            ? {
                past: [...state.past, state.pendingSnapshot].slice(-HISTORY_LIMIT),
                future: [],
                pendingSnapshot: null,
              }
            : {},
        ),

      applyToAllParts: (finish) =>
        set((state) =>
          commit(
            state,
            Object.fromEntries(Object.keys(state.parts).map((key) => [key, { ...finish }])),
          ),
        ),

      undo: () =>
        set((state) => {
          const previous = state.past.at(-1);
          if (!previous) return {};
          return {
            parts: previous,
            past: state.past.slice(0, -1),
            future: [state.parts, ...state.future],
            pendingSnapshot: null,
          };
        }),

      redo: () =>
        set((state) => {
          const [next, ...rest] = state.future;
          if (!next) return {};
          return {
            parts: next,
            past: [...state.past, state.parts],
            future: rest,
            pendingSnapshot: null,
          };
        }),

      reset: () => set((state) => commit(state, defaultParts(state.modelId))),
    }),
    {
      // Keeps the draft across the sign-in redirect and page reloads within the tab.
      name: 'prosthesis-studio-draft',
      version: 2,
      storage: createJSONStorage(() => sessionStorage),
      partialize: ({ modelId, parts, design, savedParts }) => ({
        modelId,
        parts,
        design,
        savedParts,
      }),
      // A draft from an older catalog (renamed parts, removed model) is dropped, not half-applied.
      merge: (persisted, current) => {
        const draft = persisted as Partial<ConfiguratorState> | undefined;
        const valid = (parts: Parts | undefined): parts is Parts =>
          Boolean(draft?.modelId && parts && !findPartIssues(draft.modelId, parts).length);
        if (!draft?.modelId || !valid(draft.parts) || !valid(draft.savedParts)) return current;
        return { ...current, ...draft };
      },
    },
  ),
);
