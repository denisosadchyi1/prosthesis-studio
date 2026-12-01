import { MATERIAL_IDS, PROSTHESIS_MODELS, createDesignSchema } from '@prosthesis/shared';
import { describe, expect, it } from 'vitest';
import { MATERIALS } from './materials';
import { MODELS, defaultParts } from './models';

describe('catalog', () => {
  it.each(Object.values(MODELS))('$id lists exactly the parts the API expects', (model) => {
    expect(model.parts.map((part) => part.key)).toEqual(PROSTHESIS_MODELS[model.id].parts);
  });

  it.each(Object.values(MODELS))('$id default finish is a valid design', (model) => {
    const result = createDesignSchema.safeParse({
      name: 'Default',
      modelId: model.id,
      parts: defaultParts(model.id),
    });
    expect(result.success).toBe(true);
  });

  it('has a preset for every material the API accepts', () => {
    expect(Object.keys(MATERIALS).sort()).toEqual([...MATERIAL_IDS].sort());
  });
});
