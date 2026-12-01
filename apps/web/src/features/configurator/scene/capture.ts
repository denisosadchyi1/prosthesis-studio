import {
  Box3,
  MathUtils,
  PerspectiveCamera,
  Vector3,
  type Camera,
  type Material,
  type Mesh,
  type Object3D,
  type Scene,
  type WebGLRenderer,
} from 'three';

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

type CaptureOptions = {
  square?: number;
  type: string;
  quality?: number;
  /** Re-frames the camera on this object (keeping the viewing angle) for the captured frame only. */
  fit?: Object3D;
};

/**
 * Moves a perspective camera along its current view direction until `object` fills a square
 * crop of the frame with a small margin. Returns a function that restores the camera.
 */
function frameObject(camera: PerspectiveCamera, object: Object3D, margin = 1.12): () => void {
  const position = camera.position.clone();
  const quaternion = camera.quaternion.clone();

  const box = new Box3().setFromObject(object);
  const size = box.getSize(new Vector3());
  const center = box.getCenter(new Vector3());
  // A square crop of a portrait canvas is limited by the horizontal field of view.
  const halfFov = Math.atan(
    Math.tan(MathUtils.degToRad(camera.fov) / 2) * Math.min(1, camera.aspect),
  );
  const extent = (Math.max(size.y, Math.hypot(size.x, size.z)) / 2) * margin;
  const direction = camera.getWorldDirection(new Vector3());

  camera.position.copy(center).addScaledVector(direction, -extent / Math.tan(halfFov));
  camera.lookAt(center);
  camera.updateMatrixWorld();

  return () => {
    camera.position.copy(position);
    camera.quaternion.copy(quaternion);
    camera.updateMatrixWorld();
  };
}

/**
 * Renders one clean frame (selection glow switched off) and reads it back. Reading right after
 * `gl.render` in the same task works without `preserveDrawingBuffer`, which keeps the
 * regular render loop fast.
 */
export function captureFrame(
  gl: WebGLRenderer,
  scene: Scene,
  camera: Camera,
  { square, type, quality, fit }: CaptureOptions,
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

  const restoreCamera =
    fit && camera instanceof PerspectiveCamera ? frameObject(camera, fit) : undefined;
  gl.render(scene, camera);
  restoreCamera?.();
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
