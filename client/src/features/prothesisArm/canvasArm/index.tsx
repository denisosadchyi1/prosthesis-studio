// @ts-check
import { useSnapshot } from "valtio";
import { Canvas } from "@react-three/fiber";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import ColorPicker from "../../../common/components/ColorPicker/ColorPicker";
import Arm from "./Arm";
import MaterialsPicker from "common/components/MaterialsPicker/MaterialsPicker";
import state from "../store";
import { Suspense } from "react";
import { MaterialPickerWrapper } from "pages/TestPage/styled";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  return (
    <>
      <Canvas
        shadows
        camera={{ position: [10, 100, 100], fov: 110 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full max-w-full !h-auto transition-all ease-in"
      >
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        <Suspense fallback={null}>
          <Center position={[0, 20, 0]}>
            <Arm />
            <OrbitControls
              minPolarAngle={Math.PI / 2}
              maxPolarAngle={Math.PI / 2}
              enableZoom={false}
              enablePan={false}
            />
          </Center>
        </Suspense>
      </Canvas>
      {snap.isOpenMaterialEditor && (
        <MaterialPickerWrapper>
          <MaterialsPicker state={state} snap={snap} />
        </MaterialPickerWrapper>
      )}
      {snap.isOpenColorPicker && <ColorPicker state={state} snap={snap} />}
    </>
  );
};

export default CanvasModel;
