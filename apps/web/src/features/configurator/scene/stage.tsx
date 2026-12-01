import { ContactShadows, Environment, Lightformer } from '@react-three/drei';

/**
 * Product-shot lighting built from light formers, so there is no HDR file to download.
 * Metals pick up the soft boxes as reflections; the teal strip echoes the brand color.
 */
export function Stage({ shadowKey }: { shadowKey: string }) {
  return (
    <>
      <directionalLight position={[3, 6, 4]} intensity={1.1} />
      <Environment resolution={256} frames={1}>
        {/* Mid-grey surroundings keep polished metals from mirroring a black void. */}
        <color attach="background" args={['#3a404a']} />
        <group rotation={[-Math.PI / 3, 0, 1]}>
          <Lightformer
            form="circle"
            intensity={4}
            rotation-x={Math.PI / 2}
            position={[0, 5, -9]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, 1, -1]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={Math.PI / 2}
            position={[-5, -1, -1]}
            scale={2}
          />
          <Lightformer
            form="circle"
            intensity={2}
            rotation-y={-Math.PI / 2}
            position={[10, 1, 0]}
            scale={8}
          />
        </group>
        <Lightformer
          form="rect"
          intensity={1.5}
          position={[0, 8, 2]}
          rotation-x={Math.PI / 2}
          scale={[10, 6, 1]}
        />
        <Lightformer
          form="rect"
          color="#5eead4"
          intensity={0.5}
          position={[-6, 2, 3]}
          rotation-y={Math.PI / 2.5}
          scale={[1, 6, 1]}
        />
      </Environment>
      <ContactShadows
        key={shadowKey}
        position={[0, 0.001, 0]}
        opacity={0.55}
        scale={5}
        blur={2.4}
        far={2.5}
        resolution={512}
        frames={1}
      />
    </>
  );
}
