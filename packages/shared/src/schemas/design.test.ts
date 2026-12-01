import { describe, expect, it } from 'vitest';
import { PROSTHESIS_MODELS } from '../catalog';
import { createDesignSchema, findPartIssues, updateDesignSchema } from './design';

const handParts = Object.fromEntries(
  PROSTHESIS_MODELS['myoelectric-hand'].parts.map((part) => [
    part,
    { material: 'matte-polymer', color: '#FFFFFF' },
  ]),
);

describe('createDesignSchema', () => {
  it('accepts a complete design and normalises colors', () => {
    const result = createDesignSchema.parse({
      name: '  Everyday hand ',
      modelId: 'myoelectric-hand',
      parts: handParts,
    });

    expect(result.name).toBe('Everyday hand');
    expect(result.parts.shell?.color).toBe('#ffffff');
  });

  it('rejects parts that belong to another model', () => {
    const result = createDesignSchema.safeParse({
      name: 'Mixed',
      modelId: 'myoelectric-hand',
      parts: { ...handParts, pylon: { material: 'brushed-steel', color: '#000000' } },
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues[0]?.message).toContain('Unknown part "pylon"');
  });

  it('rejects unknown materials and malformed colors', () => {
    const result = createDesignSchema.safeParse({
      name: 'Broken',
      modelId: 'myoelectric-hand',
      parts: { ...handParts, shell: { material: 'gold', color: 'red' } },
    });

    expect(result.success).toBe(false);
    expect(result.error?.issues).toHaveLength(2);
  });
});

describe('findPartIssues', () => {
  it('reports missing parts', () => {
    const { shell: _omitted, ...withoutShell } = handParts;
    expect(findPartIssues('myoelectric-hand', withoutShell)).toEqual(['Missing part "shell"']);
  });
});

describe('updateDesignSchema', () => {
  it('requires at least one field', () => {
    expect(updateDesignSchema.safeParse({}).success).toBe(false);
    expect(updateDesignSchema.safeParse({ name: 'Renamed' }).success).toBe(true);
  });
});
