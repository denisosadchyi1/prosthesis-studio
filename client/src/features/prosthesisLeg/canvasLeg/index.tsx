import { Suspense } from "react";
import { useSnapshot } from "valtio";
import { Canvas } from "@react-three/fiber";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import ColorPicker from "../../../common/components/ColorPicker/ColorPicker";
import Leg from "./Leg";
import MaterialsPicker from "common/components/MaterialsPicker/MaterialsPicker";
import state from "../store";
import { MaterialPickerWrapper } from "pages/TestPage/styled";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  return (
    <>
      <Canvas
        id="canvasLeg"
        shadows
        camera={{ position: [10, 140, 130], fov: 125 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full max-w-full !h-screen max-h-screen transition-all ease-in z-100"
      >
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        {/* <Suspense fallback={<SpinningLoader />}> */}
        <Center position={[0, 45, 0]}>
          <Leg />
          <OrbitControls
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            enableZoom={false}
            enablePan={false}
          />
        </Center>
        {/* </Suspense> */}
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
