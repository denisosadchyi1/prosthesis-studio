import type { MaterialId } from '@prosthesis/shared';

export type TextureMap = 'color' | 'normal' | 'roughness' | 'metalness' | 'ao';

export interface MaterialPreset {
  id: MaterialId;
  label: string;
  category: 'Metal' | 'Composite' | 'Polymer' | 'Soft' | 'Natural';
  /** Applied when the material is picked, and used to tint the swatch. */
  defaultColor: string;
  metalness: number;
  /** Multiplies the roughness map when there is one. */
  roughness: number;
  clearcoat?: number;
  clearcoatRoughness?: number;
  sheen?: number;
  sheenRoughness?: number;
  /** Texture maps shipped in /textures/<id>/. `color` means the albedo is multiplied by the chosen color. */
  maps?: Partial<Record<TextureMap, true>>;
  procedural?: 'carbon';
  normalScale?: number;
  /** Texture tiling across the part's UV space. */
  repeat?: number;
}

export const MATERIALS: Record<MaterialId, MaterialPreset> = {
  'polished-titanium': {
    id: 'polished-titanium',
    label: 'Polished titanium',
    category: 'Metal',
    defaultColor: '#c2c6ce',
    metalness: 1,
    roughness: 0.9,
    maps: { normal: true, roughness: true },
    normalScale: 0.35,
    repeat: 2,
  },
  'brushed-steel': {
    id: 'brushed-steel',
    label: 'Brushed steel',
    category: 'Metal',
    defaultColor: '#b8bcc3',
    metalness: 1,
    roughness: 1,
    maps: { normal: true, roughness: true },
    normalScale: 0.6,
    repeat: 3,
  },
  'anodized-aluminium': {
    id: 'anodized-aluminium',
    label: 'Anodized aluminium',
    category: 'Metal',
    defaultColor: '#3f6fd6',
    metalness: 0.9,
    roughness: 0.65,
    clearcoat: 0.4,
    clearcoatRoughness: 0.3,
    maps: { normal: true, roughness: true },
    normalScale: 0.3,
    repeat: 2,
  },
  'diamond-plate': {
    id: 'diamond-plate',
    label: 'Diamond plate',
    category: 'Metal',
    defaultColor: '#9ca3af',
    metalness: 1,
    roughness: 1,
    maps: { normal: true, roughness: true, metalness: true },
    normalScale: 1,
    repeat: 4,
  },
  'carbon-fiber': {
    id: 'carbon-fiber',
    label: 'Carbon fiber',
    category: 'Composite',
    defaultColor: '#3a3f49',
    metalness: 0.3,
    roughness: 0.45,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    procedural: 'carbon',
    repeat: 6,
  },
  'matte-polymer': {
    id: 'matte-polymer',
    label: 'Matte polymer',
    category: 'Polymer',
    defaultColor: '#e4e4e7',
    metalness: 0,
    roughness: 0.9,
    maps: { normal: true, roughness: true },
    normalScale: 0.4,
    repeat: 2,
  },
  'gloss-polymer': {
    id: 'gloss-polymer',
    label: 'Gloss polymer',
    category: 'Polymer',
    defaultColor: '#f4f4f5',
    metalness: 0,
    roughness: 0.3,
    clearcoat: 1,
    clearcoatRoughness: 0.08,
  },
  'medical-silicone': {
    id: 'medical-silicone',
    label: 'Medical silicone',
    category: 'Soft',
    defaultColor: '#d8b4a0',
    metalness: 0,
    roughness: 0.6,
    sheen: 0.5,
    sheenRoughness: 0.6,
  },
  leather: {
    id: 'leather',
    label: 'Leather',
    category: 'Soft',
    defaultColor: '#6b4430',
    metalness: 0,
    roughness: 1,
    sheen: 0.2,
    maps: { normal: true, roughness: true, ao: true },
    normalScale: 1,
    repeat: 3,
  },
  'knit-fabric': {
    id: 'knit-fabric',
    label: 'Knit fabric',
    category: 'Soft',
    defaultColor: '#2b3445',
    metalness: 0,
    roughness: 1,
    sheen: 1,
    sheenRoughness: 0.8,
    maps: { normal: true, roughness: true, ao: true },
    normalScale: 1,
    repeat: 6,
  },
  wood: {
    id: 'wood',
    label: 'Lacquered wood',
    category: 'Natural',
    defaultColor: '#d9a066',
    metalness: 0,
    roughness: 0.8,
    clearcoat: 0.35,
    clearcoatRoughness: 0.2,
    maps: { color: true, normal: true, roughness: true },
    repeat: 1.5,
  },
  marble: {
    id: 'marble',
    label: 'Marble',
    category: 'Natural',
    defaultColor: '#ffffff',
    metalness: 0,
    roughness: 0.5,
    clearcoat: 0.6,
    clearcoatRoughness: 0.1,
    maps: { color: true, normal: true, roughness: true },
    repeat: 1.5,
  },
};

export const MATERIAL_LIST = Object.values(MATERIALS);

export function textureUrl(id: MaterialId, map: TextureMap | 'swatch') {
  return `/textures/${id}/${map}.webp`;
}

/** Quick-pick colors shown under the color picker. */
export const PALETTE = [
  '#f4f4f5',
  '#a1a1aa',
  '#3f3f46',
  '#18181b',
  '#d8b4a0',
  '#8b5a3c',
  '#ef4444',
  '#f97316',
  '#eab308',
  '#22c55e',
  '#14b8a6',
  '#3b82f6',
  '#6366f1',
  '#a855f7',
  '#ec4899',
  '#c9a227',
];
