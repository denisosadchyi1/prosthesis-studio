import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { beforeEach, describe, expect, it } from 'vitest';
import { MATERIALS } from '../catalog/materials';
import { useConfigurator } from '../store';
import { FinishPanel } from './finish-panel';
import { PartList } from './part-list';

const store = () => useConfigurator.getState();

beforeEach(() => store().startNew('myoelectric-hand'));

describe('PartList', () => {
  it('selects a part and toggles it off again', async () => {
    const user = userEvent.setup();
    render(<PartList />);
    const fingers = screen.getByRole('button', { name: /Fingers/ });

    await user.click(fingers);
    expect(store().selectedPart).toBe('fingers');
    expect(fingers).toHaveAttribute('aria-pressed', 'true');

    await user.click(fingers);
    expect(store().selectedPart).toBeNull();
  });

  it('shows the current material of every part', () => {
    store().setMaterial('straps', 'leather');
    render(<PartList />);
    expect(screen.getByRole('button', { name: /Straps/ })).toHaveTextContent('Leather');
  });
});

describe('FinishPanel', () => {
  it('asks to select a part first', () => {
    render(<FinishPanel />);
    expect(screen.getByText('Select a part to finish it')).toBeInTheDocument();
  });

  it('applies a material with its default color', async () => {
    const user = userEvent.setup();
    store().selectPart('shell');
    render(<FinishPanel />);

    await user.click(screen.getByRole('radio', { name: 'Lacquered wood' }));

    expect(store().parts.shell).toEqual({ material: 'wood', color: MATERIALS.wood.defaultColor });
    expect(screen.getByRole('radio', { name: 'Lacquered wood' })).toHaveAttribute(
      'aria-checked',
      'true',
    );
  });

  it('applies a palette color as one undoable step', async () => {
    const user = userEvent.setup();
    store().selectPart('shell');
    render(<FinishPanel />);

    await user.click(screen.getByRole('button', { name: 'Use #ef4444' }));

    expect(store().parts.shell?.color).toBe('#ef4444');
    expect(store().past).toHaveLength(1);
  });

  it('copies the finish to every part', async () => {
    const user = userEvent.setup();
    store().selectPart('shell');
    render(<FinishPanel />);

    await user.click(screen.getByRole('button', { name: /Apply this finish to every part/ }));

    const finishes = new Set(Object.values(store().parts).map((finish) => finish.material));
    expect([...finishes]).toEqual([store().parts.shell?.material]);
  });
});
