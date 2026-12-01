import type { PartFinish, ProsthesisModelId } from '@prosthesis/shared';

export interface PartDefinition {
  key: string;
  label: string;
  defaultFinish: PartFinish;
}

export interface ModelCredit {
  title: string;
  author: string;
  authorUrl: string;
  sourceUrl: string;
  license: string;
  licenseUrl: string;
}

export interface ProsthesisDefinition {
  id: ProsthesisModelId;
  name: string;
  summary: string;
  /** GLB whose meshes carry `extras.part` (see scripts/optimize-assets.mjs). */
  url: string;
  /** The model is scaled to this height (scene units) and stands on y = 0. */
  height: number;
  rotation?: [number, number, number];
  cameraPosition: [number, number, number];
  parts: PartDefinition[];
  credit: ModelCredit;
}

const CC_BY = {
  license: 'CC BY 4.0',
  licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
};

export const MODELS: Record<ProsthesisModelId, ProsthesisDefinition> = {
  'transfemoral-leg': {
    id: 'transfemoral-leg',
    name: 'Transfemoral leg',
    summary: 'Above-knee prosthesis with a powered knee, carbon pylon and dynamic foot.',
    url: '/models/transfemoral-leg.glb',
    height: 2.2,
    cameraPosition: [3.3, 1.9, 3.5],
    parts: [
      {
        key: 'socket',
        label: 'Socket',
        defaultFinish: { material: 'carbon-fiber', color: '#3a3f49' },
      },
      {
        key: 'liner',
        label: 'Liner',
        defaultFinish: { material: 'medical-silicone', color: '#d6d3d1' },
      },
      {
        key: 'knee',
        label: 'Knee frame',
        defaultFinish: { material: 'polished-titanium', color: '#c2c6ce' },
      },
      {
        key: 'actuator',
        label: 'Actuator',
        defaultFinish: { material: 'anodized-aluminium', color: '#27272a' },
      },
      {
        key: 'control-knob',
        label: 'Control knob',
        defaultFinish: { material: 'anodized-aluminium', color: '#2dd4bf' },
      },
      {
        key: 'connectors',
        label: 'Connectors',
        defaultFinish: { material: 'brushed-steel', color: '#b8bcc3' },
      },
      {
        key: 'pylon',
        label: 'Pylon',
        defaultFinish: { material: 'carbon-fiber', color: '#3a3f49' },
      },
      {
        key: 'foot',
        label: 'Foot shell',
        defaultFinish: { material: 'matte-polymer', color: '#3f3f46' },
      },
      {
        key: 'sole',
        label: 'Sole',
        defaultFinish: { material: 'medical-silicone', color: '#18181b' },
      },
      {
        key: 'hardware',
        label: 'Hardware',
        defaultFinish: { material: 'polished-titanium', color: '#a1a1aa' },
      },
    ],
    credit: {
      title: 'leg prosthesis',
      author: 'victorghys',
      authorUrl: 'https://sketchfab.com/victorghys',
      sourceUrl: 'https://sketchfab.com/3d-models/leg-prosthesis-59d7e2b28b8b45ec8b179fff0134ceec',
      ...CC_BY,
    },
  },
  'myoelectric-hand': {
    id: 'myoelectric-hand',
    name: 'Myoelectric hand',
    summary: 'Multi-articulating hand with a forearm shell, silicone fingertips and straps.',
    url: '/models/myoelectric-hand.glb',
    height: 1.6,
    cameraPosition: [2.4, 1.3, 2.6],
    parts: [
      {
        key: 'shell',
        label: 'Shell',
        defaultFinish: { material: 'gloss-polymer', color: '#f4f4f5' },
      },
      {
        key: 'socket',
        label: 'Inner socket',
        defaultFinish: { material: 'carbon-fiber', color: '#3a3f49' },
      },
      {
        key: 'fingers',
        label: 'Fingers',
        defaultFinish: { material: 'matte-polymer', color: '#e4e4e7' },
      },
      {
        key: 'fingertips',
        label: 'Fingertips',
        defaultFinish: { material: 'medical-silicone', color: '#3f3f46' },
      },
      {
        key: 'joints',
        label: 'Joints',
        defaultFinish: { material: 'brushed-steel', color: '#b8bcc3' },
      },
      {
        key: 'accents',
        label: 'Accents',
        defaultFinish: { material: 'matte-polymer', color: '#18181b' },
      },
      {
        key: 'straps',
        label: 'Straps',
        defaultFinish: { material: 'knit-fabric', color: '#2b3445' },
      },
    ],
    credit: {
      title: 'Kibi hand prosthesis',
      author: 'motorica.org',
      authorUrl: 'https://sketchfab.com/motorica.org',
      sourceUrl: 'https://sketchfab.com/3d-models/47dc254adcd7498ea8e1608a7aa00aa1',
      ...CC_BY,
    },
  },
};

export const MODEL_LIST = Object.values(MODELS);

export function defaultParts(modelId: ProsthesisModelId): Record<string, PartFinish> {
  return Object.fromEntries(
    MODELS[modelId].parts.map((part) => [part.key, { ...part.defaultFinish }]),
  );
}

export function isModelId(value: string | undefined): value is ProsthesisModelId {
  return value !== undefined && value in MODELS;
}
