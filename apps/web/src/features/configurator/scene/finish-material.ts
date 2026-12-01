import type { PartFinish } from '@prosthesis/shared';
import { invalidate } from '@react-three/fiber';
import {
  MeshPhysicalMaterial,
  RepeatWrapping,
  SRGBColorSpace,
  TextureLoader,
  type Texture,
} from 'three';
import { MATERIALS, textureUrl, type MaterialPreset, type TextureMap } from '../catalog/materials';
import { carbonWeaveTexture } from './carbon';

export const HIGHLIGHT_COLOR = '#5eead4';

const loader = new TextureLoader();
const textureCache = new Map<string, Texture>();

function loadTexture(url: string, repeat: number, srgb: boolean): Texture {
  const cached = textureCache.get(url);
  if (cached) return cached;

  // Textures stream in after the material is applied; request a frame once each arrives.
  const texture = loader.load(url, () => invalidate());
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.repeat.setScalar(repeat);
  texture.anisotropy = 8;
  if (srgb) texture.colorSpace = SRGBColorSpace;
  textureCache.set(url, texture);
  return texture;
}

type PresetMaps = Partial<Record<TextureMap | 'bump', Texture>>;

function presetMaps(preset: MaterialPreset): PresetMaps {
  const repeat = preset.repeat ?? 1;
  if (preset.procedural === 'carbon') {
    const weave = carbonWeaveTexture();
    weave.repeat.setScalar(repeat);
    return { color: weave, bump: weave };
  }

  const maps: PresetMaps = {};
  for (const map of Object.keys(preset.maps ?? {}) as TextureMap[]) {
    maps[map] = loadTexture(textureUrl(preset.id, map), repeat, map === 'color');
  }
  return maps;
}

export function createFinishMaterial(): MeshPhysicalMaterial {
  const material = new MeshPhysicalMaterial();
  material.emissive.set(HIGHLIGHT_COLOR);
  material.emissiveIntensity = 0;
  return material;
}

/**
 * Applies a part finish to a material. Meshes without UVs cannot sample textures, so they
 * get the same preset rendered from scalar values only.
 */
export function applyFinish(material: MeshPhysicalMaterial, finish: PartFinish, textured: boolean) {
  const preset = MATERIALS[finish.material];
  const maps = textured ? presetMaps(preset) : {};

  material.color.set(finish.color);
  material.sheenColor.set(finish.color);
  material.metalness = preset.metalness;
  material.roughness = preset.roughness * (!maps.roughness && preset.maps?.roughness ? 0.6 : 1);
  material.clearcoat = preset.clearcoat ?? 0;
  material.clearcoatRoughness = preset.clearcoatRoughness ?? 0;
  material.sheen = preset.sheen ?? 0;
  material.sheenRoughness = preset.sheenRoughness ?? 1;

  material.map = maps.color ?? null;
  material.normalMap = maps.normal ?? null;
  material.roughnessMap = maps.roughness ?? null;
  material.metalnessMap = maps.metalness ?? null;
  material.aoMap = maps.ao ?? null;
  material.bumpMap = maps.bump ?? null;
  material.normalScale.setScalar(preset.normalScale ?? 1);
  material.bumpScale = 0.6;

  // Adding or removing maps changes the shader program; plain value changes do not.
  const signature = Object.keys(maps).sort().join('|');
  if (material.userData.signature !== signature) {
    material.userData.signature = signature;
    material.needsUpdate = true;
  }
}

/** A steady tint marks the selection; it stays low so the finish being edited remains readable. */
export function highlightFor(
  part: string,
  selectedPart: string | null,
  hoveredPart: string | null,
): number {
  if (part === selectedPart) return 0.05;
  if (part === hoveredPart) return 0.03;
  return 0;
}

/** three.js materials are updated in place by design; callers request a new frame afterwards. */
export function applyHighlight(
  pairs: Iterable<{ part: string; textured: MeshPhysicalMaterial; plain: MeshPhysicalMaterial }>,
  intensityFor: (part: string) => number,
) {
  for (const pair of pairs) {
    const intensity = intensityFor(pair.part);
    pair.textured.emissiveIntensity = intensity;
    pair.plain.emissiveIntensity = intensity;
  }
}
