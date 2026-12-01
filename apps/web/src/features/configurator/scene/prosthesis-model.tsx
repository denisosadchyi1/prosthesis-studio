import type { PartFinish } from '@prosthesis/shared';
import { useCursor, useGLTF } from '@react-three/drei';
import { useThree, type ThreeEvent } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import {
  Box3,
  Group,
  Vector3,
  type BufferGeometry,
  type Mesh,
  type MeshPhysicalMaterial,
  type Object3D,
} from 'three';
import type { ProsthesisDefinition } from '../catalog/models';
import { applyFinish, applyHighlight, createFinishMaterial, highlightFor } from './finish-material';

/** Lets capture code find the model in the scene graph. */
export const MODEL_ROOT_NAME = 'prosthesis-model';

interface PartMaterials {
  part: string;
  textured: MeshPhysicalMaterial;
  plain: MeshPhysicalMaterial;
}

function partOf(object: Object3D | null): string | undefined {
  for (let node = object; node; node = node.parent) {
    const part = node.userData.part;
    if (typeof part === 'string') return part;
  }
  return undefined;
}

/**
 * Some exported meshes have no UVs or collapse them to a point; sampling textures there only
 * produces a flat tint or skewed normals, so those meshes get the untextured variant.
 */
function hasUsableUvs(geometry: BufferGeometry): boolean {
  const uv = geometry.getAttribute('uv');
  if (!uv) return false;
  let minU = Infinity;
  let maxU = -Infinity;
  let minV = Infinity;
  let maxV = -Infinity;
  for (let i = 0; i < uv.count; i++) {
    minU = Math.min(minU, uv.getX(i));
    maxU = Math.max(maxU, uv.getX(i));
    minV = Math.min(minV, uv.getY(i));
    maxV = Math.max(maxV, uv.getY(i));
  }
  return maxU - minU > 0.05 && maxV - minV > 0.05;
}

/** Clones the GLB, scales it to the catalog height, stands it on the floor and wires a material per part. */
function buildModel(scene: Group, definition: ProsthesisDefinition) {
  const model = scene.clone(true);
  const root = new Group();
  root.name = MODEL_ROOT_NAME;
  root.add(model);
  if (definition.rotation) model.rotation.set(...definition.rotation);

  root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(root);
  root.scale.setScalar(definition.height / box.getSize(new Vector3()).y);
  root.updateMatrixWorld(true);
  box.setFromObject(root);
  const center = box.getCenter(new Vector3());
  root.position.set(-center.x, -box.min.y, -center.z);

  const materials = new Map<string, PartMaterials>();
  root.traverse((object) => {
    const mesh = object as Mesh;
    if (!mesh.isMesh) return;
    const part = partOf(mesh);
    if (!part) return;

    let pair = materials.get(part);
    if (!pair) {
      pair = { part, textured: createFinishMaterial(), plain: createFinishMaterial() };
      materials.set(part, pair);
    }
    mesh.material = hasUsableUvs(mesh.geometry) ? pair.textured : pair.plain;
  });

  return { root, materials };
}

type ProsthesisModelProps = {
  definition: ProsthesisDefinition;
  parts: Record<string, PartFinish>;
  selectedPart?: string | null;
  hoveredPart?: string | null;
  onSelect?: (part: string | null) => void;
  onHover?: (part: string | null) => void;
};

export function ProsthesisModel({
  definition,
  parts,
  selectedPart = null,
  hoveredPart = null,
  onSelect,
  onHover,
}: ProsthesisModelProps) {
  const { scene } = useGLTF(definition.url, false, true);
  const { root, materials } = useMemo(() => buildModel(scene, definition), [scene, definition]);
  const interactive = Boolean(onSelect);

  // The studio renders on demand, so every visual change must request a frame.
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    for (const [part, pair] of materials) {
      const finish = parts[part];
      if (!finish) continue;
      applyFinish(pair.textured, finish, true);
      applyFinish(pair.plain, finish, false);
    }
    invalidate();
  }, [parts, materials, invalidate]);

  useEffect(() => {
    applyHighlight(materials.values(), (part) => highlightFor(part, selectedPart, hoveredPart));
    invalidate();
  }, [materials, selectedPart, hoveredPart, invalidate]);

  useEffect(
    () => () => {
      for (const pair of materials.values()) {
        pair.textured.dispose();
        pair.plain.dispose();
      }
    },
    [materials],
  );

  useCursor(interactive && hoveredPart !== null);

  if (!interactive) return <primitive object={root} />;

  return (
    <primitive
      object={root}
      onPointerOver={(event: ThreeEvent<PointerEvent>) => {
        event.stopPropagation();
        onHover?.(partOf(event.object) ?? null);
      }}
      onPointerOut={() => onHover?.(null)}
      onClick={(event: ThreeEvent<MouseEvent>) => {
        event.stopPropagation();
        onSelect?.(partOf(event.object) ?? null);
      }}
    />
  );
}
