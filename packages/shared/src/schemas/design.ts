import { z } from 'zod';
import {
  MATERIAL_IDS,
  PROSTHESIS_MODEL_IDS,
  getModelParts,
  type ProsthesisModelId,
} from '../catalog';

export const hexColorSchema = z
  .string()
  .regex(/^#[0-9a-f]{6}$/i, 'Expected a #RRGGBB color')
  .transform((value) => value.toLowerCase());

export const materialIdSchema = z.enum(MATERIAL_IDS);
export const prosthesisModelIdSchema = z.enum(PROSTHESIS_MODEL_IDS);

export const partFinishSchema = z.object({
  material: materialIdSchema,
  color: hexColorSchema,
});

export const partsSchema = z.record(z.string(), partFinishSchema);

export const designNameSchema = z
  .string()
  .trim()
  .min(1, 'Give the design a name')
  .max(60, 'Use at most 60 characters');

/** Returns human-readable problems when `parts` does not describe exactly the parts of the model. */
export function findPartIssues(
  modelId: ProsthesisModelId,
  parts: Record<string, unknown>,
): string[] {
  const expected = new Set(getModelParts(modelId));
  const issues: string[] = [];

  for (const key of Object.keys(parts)) {
    if (!expected.has(key)) issues.push(`Unknown part "${key}" for model "${modelId}"`);
  }
  for (const key of expected) {
    if (!(key in parts)) issues.push(`Missing part "${key}"`);
  }

  return issues;
}

export const createDesignSchema = z
  .object({
    name: designNameSchema,
    modelId: prosthesisModelIdSchema,
    parts: partsSchema,
  })
  .superRefine((value, ctx) => {
    for (const message of findPartIssues(value.modelId, value.parts)) {
      ctx.addIssue({ code: 'custom', message, path: ['parts'] });
    }
  });

/** The model of a saved design is fixed; parts are validated against it by the API. */
export const updateDesignSchema = z
  .object({
    name: designNameSchema.optional(),
    parts: partsSchema.optional(),
  })
  .refine((value) => value.name !== undefined || value.parts !== undefined, {
    message: 'Provide a name or parts to update',
  });

export const listDesignsQuerySchema = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(24),
  modelId: prosthesisModelIdSchema.optional(),
});

export type PartFinish = z.infer<typeof partFinishSchema>;
export type DesignParts = Record<string, PartFinish>;
export type CreateDesignInput = z.infer<typeof createDesignSchema>;
export type UpdateDesignInput = z.infer<typeof updateDesignSchema>;
export type ListDesignsQuery = z.infer<typeof listDesignsQuerySchema>;
