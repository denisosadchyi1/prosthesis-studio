import type { Camera, Material, Mesh, Scene, WebGLRenderer } from 'three';

type GlowingMaterial = Material & { emissiveIntensity: number };

function isGlowing(material: Material | undefined): material is GlowingMaterial {
  return typeof (material as GlowingMaterial | undefined)?.emissiveIntensity === 'number';
}

export interface CaptureApi {
  /** Square WebP used as the design card image. */
  thumbnail: () => Promise<Blob>;
  /** Full-resolution PNG for downloading. */
  screenshot: () => Promise<Blob>;
}

type CaptureOptions = { square?: number; type: string; quality?: number };

/**
 * Renders one clean frame (selection glow switched off) and reads it back. Reading right after
 * `gl.render` in the same task works without `preserveDrawingBuffer`, which keeps the
 * regular render loop fast.
 */
export function captureFrame(
  gl: WebGLRenderer,
  scene: Scene,
  camera: Camera,
  { square, type, quality }: CaptureOptions,
): Promise<Blob> {
  const glowing = new Map<GlowingMaterial, number>();
  scene.traverse((object) => {
    const { material } = object as Mesh;
    for (const candidate of Array.isArray(material) ? material : [material]) {
      if (!isGlowing(candidate) || glowing.has(candidate)) continue;
      glowing.set(candidate, candidate.emissiveIntensity);
      candidate.emissiveIntensity = 0;
    }
  });

  gl.render(scene, camera);
  const source = gl.domElement;
  const output = document.createElement('canvas');
  const ctx = output.getContext('2d');
  if (!ctx) return Promise.reject(new Error('2D canvas is not available'));

  if (square) {
    const side = Math.min(source.width, source.height);
    output.width = output.height = square;
    ctx.drawImage(
      source,
      (source.width - side) / 2,
      (source.height - side) / 2,
      side,
      side,
      0,
      0,
      square,
      square,
    );
  } else {
    output.width = source.width;
    output.height = source.height;
    ctx.drawImage(source, 0, 0);
  }

  for (const [material, intensity] of glowing) material.emissiveIntensity = intensity;

  return new Promise((resolve, reject) =>
    output.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error('Could not capture the view'))),
      type,
      quality,
    ),
  );
}

export function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 0);
}
