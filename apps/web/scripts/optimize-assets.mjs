#!/usr/bin/env node
/**
 * One-off asset pipeline. Converts the original Sketchfab exports and 2K PBR texture sets
 * into the lightweight files served from apps/web/public.
 *
 *   node scripts/optimize-assets.mjs <source-dir>
 *
 * <source-dir> must contain models/*.glb and textures/<set>/* as downloaded from the
 * sources listed in docs/ASSETS.md.
 *
 * Models: embedded textures are dropped (materials are assigned at runtime), every mesh is
 * tagged with `extras.part` so the client never hard-codes mesh names, and geometry is
 * meshopt-compressed. Textures: resized to 1K WebP, plus a small swatch per material.
 */
import { mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { dedup, prune, quantize, reorder, weld } from '@gltf-transform/functions';
import { MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';

const [sourceDir] = process.argv.slice(2);
if (!sourceDir) {
  console.error('Usage: node scripts/optimize-assets.mjs <source-dir>');
  process.exit(1);
}

const publicDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../public');

/** Each model declares how a mesh maps to a configurable part. */
const MODELS = [
  {
    id: 'transfemoral-leg',
    source: 'leg_prosthesis.glb',
    // Mesh nodes are all called "defaultMaterial"; the parent node carries the real name.
    partOf: (node, parent) =>
      ({
        outerleg_low001: 'socket',
        innerleg_low001: 'liner',
        middle_low001: 'knee',
        motor_low: 'actuator',
        knob_low: 'control-knob',
        connector_low: 'connectors',
        connectorFoot_low: 'connectors',
        beam_low: 'pylon',
        foot_low001: 'foot',
        footTop_low: 'foot',
        footCushion_low001: 'sole',
        footBolts_low: 'hardware',
      })[parent?.getName()],
  },
  {
    id: 'myoelectric-hand',
    source: 'prothesis.glb',
    // This model is split by material slot, which matches how a technician thinks about it.
    partOf: (node) =>
      ({
        Plastic_03: 'shell',
        Hand: 'shell',
        Plastic_socket: 'socket',
        plastic_01: 'fingers',
        silicone: 'fingertips',
        Metall: 'joints',
        Black: 'accents',
        Strape: 'straps',
        Strape_2: 'straps',
      })[node.getMesh()?.listPrimitives()[0]?.getMaterial()?.getName()],
  },
];

/** Material id → source texture set. Maps are optional; missing ones fall back to scalar PBR values. */
const TEXTURES = {
  'polished-titanium': {
    dir: 'metal1',
    color: 'Metal032_2K-JPG_Color.jpg',
    normal: 'Metal032_2K-JPG_NormalGL.jpg',
    roughness: 'Metal032_2K-JPG_Roughness.jpg',
  },
  'brushed-steel': {
    dir: 'metal6',
    color: 'Metal035_2K-JPG_Color.jpg',
    normal: 'Metal035_2K-JPG_NormalGL.jpg',
    roughness: 'Metal035_2K-JPG_Roughness.jpg',
  },
  'anodized-aluminium': {
    dir: 'metal7',
    color: 'Metal027_2K-JPG_Color.jpg',
    normal: 'Metal027_2K-JPG_NormalGL.jpg',
    roughness: 'Metal027_2K-JPG_Roughness.jpg',
  },
  'diamond-plate': {
    dir: 'metal2',
    color: 'MetalPlates006_2K-JPG_Color.jpg',
    normal: 'MetalPlates006_2K-JPG_NormalGL.jpg',
    roughness: 'MetalPlates006_2K-JPG_Roughness.jpg',
    metalness: 'MetalPlates006_2K-JPG_Metalness.jpg',
  },
  'matte-polymer': {
    dir: 'plastic',
    color: 'Plastic017A_2K-JPG_Color.jpg',
    normal: 'Plastic017A_2K-JPG_NormalGL.jpg',
    roughness: 'Plastic017A_2K-JPG_Roughness.jpg',
  },
  leather: {
    dir: 'leather',
    color: 'Leather_008_Base_Color.jpg',
    normal: 'Leather_008_Normal.jpg',
    roughness: 'Leather_008_Roughness.jpg',
    ao: 'Leather_008_Ambient_Occlusion.jpg',
  },
  'knit-fabric': {
    dir: 'fabric',
    color: 'Fabric_Knitted_006_basecolor.jpg',
    normal: 'Fabric_Knitted_006_normal.jpg',
    roughness: 'Fabric_Knitted_006_roughness.jpg',
    ao: 'Fabric_Knitted_006_ambientOcclusion.jpg',
  },
  wood: {
    dir: 'wood',
    color: 'Wood048_2K-JPG_Color.jpg',
    normal: 'Wood048_2K-JPG_NormalGL.jpg',
    roughness: 'Wood048_2K-JPG_Roughness.jpg',
  },
  marble: {
    dir: 'marble',
    color: 'Marble009_2K-JPG_Color.jpg',
    normal: 'Marble009_2K-JPG_NormalGL.jpg',
    roughness: 'Marble009_2K-JPG_Roughness.jpg',
  },
};

async function optimizeModels() {
  await MeshoptEncoder.ready;
  const io = new NodeIO()
    .registerExtensions(ALL_EXTENSIONS)
    .registerDependencies({ 'meshopt.encoder': MeshoptEncoder });

  await mkdir(path.join(publicDir, 'models'), { recursive: true });

  for (const model of MODELS) {
    const document = await io.read(path.join(sourceDir, 'models', model.source));
    const root = document.getRoot();

    const parentOf = new Map();
    for (const node of root.listNodes()) {
      for (const child of node.listChildren()) parentOf.set(child, node);
    }

    const untagged = [];
    for (const node of root.listNodes()) {
      if (!node.getMesh()) continue;
      const part = model.partOf(node, parentOf.get(node));
      if (part) node.setExtras({ ...node.getExtras(), part });
      else untagged.push(node.getName());
    }
    if (untagged.length) throw new Error(`${model.id}: untagged meshes ${untagged.join(', ')}`);

    for (const texture of root.listTextures()) texture.dispose();

    await document.transform(
      dedup(),
      // UVs look unused once textures are gone, but runtime materials sample them.
      prune({ keepExtras: true, keepAttributes: true }),
      weld(),
      reorder({ encoder: MeshoptEncoder }),
      quantize(),
    );
    document
      .createExtension(EXTMeshoptCompression)
      .setRequired(true)
      .setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });

    const target = path.join(publicDir, 'models', `${model.id}.glb`);
    await io.write(target, document);
    console.log(`model    ${path.relative(publicDir, target)}`);
  }
}

async function optimizeTextures() {
  const texturesDir = path.join(publicDir, 'textures');
  await rm(texturesDir, { recursive: true, force: true });

  for (const [materialId, set] of Object.entries(TEXTURES)) {
    const outDir = path.join(texturesDir, materialId);
    await mkdir(outDir, { recursive: true });

    for (const map of ['color', 'normal', 'roughness', 'metalness', 'ao']) {
      if (!set[map]) continue;
      const input = path.join(sourceDir, 'textures', set.dir, set[map]);
      await sharp(input)
        .resize(1024, 1024)
        .webp({ quality: map === 'normal' ? 92 : 82 })
        .toFile(path.join(outDir, `${map}.webp`));
    }

    await sharp(path.join(sourceDir, 'textures', set.dir, set.color))
      .resize(160, 160)
      .webp({ quality: 80 })
      .toFile(path.join(outDir, 'swatch.webp'));

    console.log(`textures ${materialId}`);
  }
}

await optimizeModels();
await optimizeTextures();
