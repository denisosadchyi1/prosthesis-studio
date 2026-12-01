import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import type { ProsthesisModelId } from '@prosthesis/shared';
import { Suspense, useMemo } from 'react';
import { MODELS, defaultParts } from '../catalog/models';
import { ProsthesisModel } from './prosthesis-model';
import { Stage } from './stage';

/** Non-interactive, slowly rotating model for the landing page. */
export default function Showcase({ modelId }: { modelId: ProsthesisModelId }) {
  const definition = MODELS[modelId];
  const parts = useMemo(() => defaultParts(modelId), [modelId]);

  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: definition.cameraPosition, fov: 35 }}
      gl={{ antialias: true, alpha: true }}
      role="img"
      aria-label={`Rotating preview of the ${definition.name.toLowerCase()}`}
    >
      <Suspense fallback={null}>
        <ProsthesisModel definition={definition} parts={parts} />
        <Stage shadowKey={modelId} />
      </Suspense>
      <OrbitControls
        autoRotate
        autoRotateSpeed={1.2}
        enableZoom={false}
        enablePan={false}
        enableRotate={false}
        target={[0, definition.height * 0.48, 0]}
      />
    </Canvas>
  );
}
