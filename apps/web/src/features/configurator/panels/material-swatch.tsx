import type { CSSProperties } from 'react';
import { textureUrl, type MaterialPreset } from '../catalog/materials';
import { cn } from '@/shared/lib/cn';

const SHINE = 'radial-gradient(circle at 32% 28%, rgb(255 255 255 / 0.55), transparent 42%)';
const SHADE = 'radial-gradient(circle at 50% 50%, transparent 45%, rgb(0 0 0 / 0.45) 100%)';
const CARBON =
  'repeating-linear-gradient(45deg, rgb(255 255 255 / 0.18) 0 3px, transparent 3px 6px), repeating-linear-gradient(-45deg, rgb(0 0 0 / 0.35) 0 3px, transparent 3px 6px)';

/**
 * A sphere-like chip drawn with CSS. Albedo-mapped materials multiply the texture by the color
 * (what the renderer does); the rest borrow only the texture's luminance as surface detail.
 */
function swatchStyle(preset: MaterialPreset): CSSProperties {
  const layers = [SHINE, SHADE];
  const blends = ['screen', 'multiply'];

  if (preset.procedural === 'carbon') {
    layers.push(CARBON);
    blends.push('normal');
  } else if (preset.maps) {
    layers.push(`url(${textureUrl(preset.id, 'swatch')})`);
    blends.push(preset.maps.color ? 'multiply' : 'luminosity');
  }

  return {
    backgroundColor: preset.defaultColor,
    backgroundImage: layers.join(', '),
    backgroundBlendMode: blends.join(', '),
    backgroundSize: 'cover',
  };
}

export function MaterialSwatch({
  preset,
  className,
}: {
  preset: MaterialPreset;
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn('block rounded-full ring-1 ring-white/10', className)}
      style={swatchStyle(preset)}
    />
  );
}
