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
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { useCreateModelMutation } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  const [save] = useCreateModelMutation();
  const { userId } = useAuth();

  const downloadCanvasToImage = () => {
    const canvas = document.querySelector("canvas");
    const dataURL = canvas.toDataURL("image/jpeg", 0.75);
    console.log(dataURL, "dataURL");

    save({
      modelId: snap.id,
      icon: dataURL,
      userId,
      name: "My Model1",
      model: {
        prothesisMaterials: snap.prothesisMaterials,
        colors: snap.colors,
      },
    });
  };

  return (
    <div className="w-[1453.16px] h-[860px] bg-gray-900">
      <Canvas
        id="canvasLeg"
        shadows
        camera={{ position: [10, 140, 130], fov: 125 }}
        gl={{ preserveDrawingBuffer: true }}
        color="#111827"
        className="w-full h-full max-h-screen transition-all ease-in z-100 bg-gray-900"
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
      <div className="absolute top-0 right-0">
        <button onClick={downloadCanvasToImage} className="p-5 text-lg">
          <ArrowDownTrayIcon className="h-10 w-10 text-white" />
        </button>
      </div>
    </div>
  );
};

export default CanvasModel;
