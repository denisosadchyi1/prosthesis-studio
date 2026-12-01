import { CanvasTexture, RepeatWrapping, SRGBColorSpace } from 'three';

let cached: CanvasTexture | undefined;

/**
 * 2x2 twill weave drawn on a canvas. Each tow gets a highlight band across its width,
 * which under a clear coat reads as the characteristic carbon shimmer. Used as albedo
 * (multiplied by the chosen color) and as a bump map.
 */
export function carbonWeaveTexture(): CanvasTexture {
  if (cached) return cached;

  const size = 256;
  const tows = 8;
  const cell = size / tows;
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('2D canvas is not available');

  for (let y = 0; y < tows; y++) {
    for (let x = 0; x < tows; x++) {
      const horizontal = Math.floor((x - y + tows * 2) / 2) % 2 === 0;
      const x0 = x * cell;
      const y0 = y * cell;
      const gradient = horizontal
        ? ctx.createLinearGradient(0, y0, 0, y0 + cell)
        : ctx.createLinearGradient(x0, 0, x0 + cell, 0);
      gradient.addColorStop(0, '#3a3a3a');
      gradient.addColorStop(0.45, '#bdbdbd');
      gradient.addColorStop(0.55, '#bdbdbd');
      gradient.addColorStop(1, '#3a3a3a');
      ctx.fillStyle = gradient;
      ctx.fillRect(x0, y0, cell, cell);
    }
  }

  cached = new CanvasTexture(canvas);
  cached.wrapS = cached.wrapT = RepeatWrapping;
  cached.colorSpace = SRGBColorSpace;
  cached.anisotropy = 8;
  return cached;
}
