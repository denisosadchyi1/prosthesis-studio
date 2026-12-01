/**
 * Identifiers the client and the API agree on. Rendering details (meshes, textures,
 * labels) live in the web app; the API only needs to know what a valid design is.
 */

export const MATERIAL_IDS = [
  'polished-titanium',
  'brushed-steel',
  'anodized-aluminium',
  'diamond-plate',
  'carbon-fiber',
  'matte-polymer',
  'gloss-polymer',
  'medical-silicone',
  'leather',
  'knit-fabric',
  'wood',
  'marble',
] as const;

export type MaterialId = (typeof MATERIAL_IDS)[number];

export const PROSTHESIS_MODELS = {
  'transfemoral-leg': {
    name: 'Transfemoral leg',
    parts: [
      'socket',
      'liner',
      'knee',
      'actuator',
      'control-knob',
      'connectors',
      'pylon',
      'foot',
      'sole',
      'hardware',
    ],
  },
  'myoelectric-hand': {
    name: 'Myoelectric hand',
    parts: ['shell', 'socket', 'fingers', 'fingertips', 'joints', 'accents', 'straps'],
  },
} as const satisfies Record<string, { name: string; parts: readonly string[] }>;

export type ProsthesisModelId = keyof typeof PROSTHESIS_MODELS;

export type PartKey<M extends ProsthesisModelId = ProsthesisModelId> =
  (typeof PROSTHESIS_MODELS)[M]['parts'][number];

export const PROSTHESIS_MODEL_IDS = Object.keys(PROSTHESIS_MODELS) as [
  ProsthesisModelId,
  ...ProsthesisModelId[],
];

export function getModelParts(modelId: ProsthesisModelId): readonly string[] {
  return PROSTHESIS_MODELS[modelId].parts;
}
