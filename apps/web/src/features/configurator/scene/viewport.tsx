import { OrbitControls, useProgress } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { Suspense, useEffect, type RefObject } from 'react';
import type { Vector3 } from 'three';
import { MODELS, type ProsthesisDefinition } from '../catalog/models';
import { useConfigurator } from '../store';
import { captureFrame, type CaptureApi } from './capture';
import { MODEL_ROOT_NAME, ProsthesisModel } from './prosthesis-model';
import { Stage } from './stage';

type Controls = { target: Vector3; update: () => void };

/** Re-frames the camera whenever the model changes; the Canvas camera prop only applies on mount. */
function CameraRig({ definition }: { definition: ProsthesisDefinition }) {
  const camera = useThree((state) => state.camera);
  const controls = useThree((state) => state.controls) as unknown as Controls | null;
  const invalidate = useThree((state) => state.invalidate);

  useEffect(() => {
    camera.position.set(...definition.cameraPosition);
    controls?.target.set(0, definition.height * 0.48, 0);
    controls?.update();
    invalidate();
  }, [camera, controls, definition, invalidate]);

  return null;
}

function CaptureBridge({ apiRef }: { apiRef: RefObject<CaptureApi | null> }) {
  const gl = useThree((state) => state.gl);
  const scene = useThree((state) => state.scene);
  const camera = useThree((state) => state.camera);

  useEffect(() => {
    apiRef.current = {
      thumbnail: () =>
        captureFrame(gl, scene, camera, {
          square: 512,
          type: 'image/webp',
          quality: 0.85,
          fit: scene.getObjectByName(MODEL_ROOT_NAME),
        }),
      screenshot: () => captureFrame(gl, scene, camera, { type: 'image/png' }),
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef, gl, scene, camera]);

  return null;
}

function ConnectedModel({ definition }: { definition: ProsthesisDefinition }) {
  const parts = useConfigurator((state) => state.parts);
  const selectedPart = useConfigurator((state) => state.selectedPart);
  const hoveredPart = useConfigurator((state) => state.hoveredPart);
  const selectPart = useConfigurator((state) => state.selectPart);
  const hoverPart = useConfigurator((state) => state.hoverPart);

  return (
    <ProsthesisModel
      definition={definition}
      parts={parts}
      selectedPart={selectedPart}
      hoveredPart={hoveredPart}
      onSelect={selectPart}
      onHover={hoverPart}
    />
  );
}

export function Viewport({ captureRef }: { captureRef: RefObject<CaptureApi | null> }) {
  const modelId = useConfigurator((state) => state.modelId);
  const selectPart = useConfigurator((state) => state.selectPart);
  const definition = MODELS[modelId];

  return (
    <Canvas
      // Render only when something changes (orbiting, edits, loaded textures): an idle studio costs no GPU.
      frameloop="demand"
      dpr={[1, 2]}
      camera={{ position: definition.cameraPosition, fov: 35, near: 0.05, far: 50 }}
      gl={{ antialias: true, alpha: true }}
      onPointerMissed={() => selectPart(null)}
      role="img"
      aria-label={`3D view of the ${definition.name.toLowerCase()}`}
    >
      <Suspense fallback={null}>
        <ConnectedModel definition={definition} />
        <Stage shadowKey={modelId} />
      </Suspense>
      <OrbitControls
        makeDefault
        enablePan={false}
        enableDamping
        minDistance={1.8}
        maxDistance={7}
        minPolarAngle={0.2}
        maxPolarAngle={Math.PI / 2 + 0.05}
      />
      <CameraRig definition={definition} />
      <CaptureBridge apiRef={captureRef} />
    </Canvas>
  );
}

export function ViewportLoader() {
  const { active, progress } = useProgress();
  if (!active) return null;

  return (
    <div className="pointer-events-none absolute inset-0 grid place-items-center">
      <div className="flex flex-col items-center gap-3 text-sm text-muted">
        <div className="h-1 w-40 overflow-hidden rounded-full bg-white/10">
          <div className="h-full bg-brand transition-[width]" style={{ width: `${progress}%` }} />
        </div>
        Loading model… {Math.round(progress)}%
      </div>
    </div>
  );
}
