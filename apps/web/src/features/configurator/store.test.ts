import type { DesignDto } from '@prosthesis/shared';
import { beforeEach, describe, expect, it } from 'vitest';
import { MATERIALS } from './catalog/materials';
import { defaultParts } from './catalog/models';
import { selectHasChanges, useConfigurator } from './store';

const store = () => useConfigurator.getState();

describe('configurator store', () => {
  beforeEach(() => store().startNew('myoelectric-hand'));

  it('starts from the model defaults', () => {
    expect(store().parts).toEqual(defaultParts('myoelectric-hand'));
    expect(selectHasChanges(store())).toBe(false);
  });

  it('applies the material default color when switching material', () => {
    store().setMaterial('shell', 'wood');

    expect(store().parts.shell).toEqual({ material: 'wood', color: MATERIALS.wood.defaultColor });
    expect(selectHasChanges(store())).toBe(true);
  });

  it('undoes and redoes committed changes', () => {
    store().setColor('shell', '#ff0000');
    store().setColor('shell', '#00ff00');

    store().undo();
    expect(store().parts.shell?.color).toBe('#ff0000');

    store().undo();
    expect(store().parts.shell?.color).toBe(defaultParts('myoelectric-hand').shell?.color);

    store().redo();
    expect(store().parts.shell?.color).toBe('#ff0000');
  });

  it('collapses a color drag into a single history entry', () => {
    const before = store().parts.shell?.color;

    store().previewColor('shell', '#111111');
    store().previewColor('shell', '#222222');
    store().previewColor('shell', '#333333');
    store().commitPreview();

    expect(store().past).toHaveLength(1);
    store().undo();
    expect(store().parts.shell?.color).toBe(before);
  });

  it('drops the redo stack after a new change', () => {
    store().setColor('shell', '#ff0000');
    store().undo();
    store().setColor('socket', '#0000ff');

    expect(store().future).toHaveLength(0);
  });

  it('ignores unknown parts', () => {
    const before = store().parts;
    store().setColor('pylon', '#ff0000');
    expect(store().parts).toBe(before);
    expect(store().past).toHaveLength(0);
  });

  it('loads a saved design as a clean, editable state', () => {
    const design: DesignDto = {
      id: 'd1',
      name: 'Daily driver',
      modelId: 'transfemoral-leg',
      parts: defaultParts('transfemoral-leg'),
      thumbnailUrl: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    store().setColor('shell', '#ff0000');
    store().loadDesign(design);

    expect(store()).toMatchObject({
      modelId: 'transfemoral-leg',
      design: { id: 'd1', name: 'Daily driver' },
      past: [],
    });
    expect(selectHasChanges(store())).toBe(false);
  });

  it('resets to defaults as an undoable step', () => {
    store().setColor('shell', '#ff0000');
    store().reset();
    expect(store().parts).toEqual(defaultParts('myoelectric-hand'));

    store().undo();
    expect(store().parts.shell?.color).toBe('#ff0000');
  });

  it('has no changes again after undoing back to the saved state', () => {
    store().setColor('shell', '#ff0000');
    expect(selectHasChanges(store())).toBe(true);

    store().undo();
    expect(selectHasChanges(store())).toBe(false);
  });

  it('treats the saved parts as the new baseline', () => {
    store().setColor('shell', '#ff0000');
    store().markSaved({ id: 'd2', name: 'Red shell', parts: store().parts });

    expect(selectHasChanges(store())).toBe(false);
    expect(store().design).toEqual({ id: 'd2', name: 'Red shell' });
  });
});
