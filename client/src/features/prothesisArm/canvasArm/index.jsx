import { Canvas } from "@react-three/fiber";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import ColorPicker from "../../../common/components/ColorPicker/ColorPicker";
import { useSnapshot } from "valtio";

import Arm from "./Arm";
// import Backdrop from "./Backdrop";
import CameraRig from "./CameraRig";
import { MaterialPickerWrapper, PickerWrapper } from "pages/TestPage/styled";
import MaterialsPicker from "common/components/MaterialsPicker/MaterialsPicker";
import state from "../store";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  // console.log(snap.isOpenMaterialEditor, "snap.isOpenMaterialEditor");
  return (
    <>
      <Canvas
        shadows
        camera={{ position: [0, 120, 100], fov: 105 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full max-w-full h-full transition-all ease-in"
      >
        <ambientLight intensity={0.5} />
        <Environment preset="city" />

        {/* <CameraRig> */}
        {/* <Backdrop /> */}
        <Center>
          <Arm />
          <OrbitControls
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            enableZoom={false}
            enablePan={false}
          />
        </Center>
        {/* </CameraRig> */}
      </Canvas>
      {snap.isOpenMaterialEditor && (
        <MaterialPickerWrapper>
          <MaterialsPicker />
        </MaterialPickerWrapper>
      )}
      {snap.isOpenColorPicker && <ColorPicker />}
      {/* <PickerWrapper> */}
      {/* </PickerWrapper> */}
    </>
  );
};

export default CanvasModel;
