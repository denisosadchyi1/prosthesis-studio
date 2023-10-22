// @ts-check
import { useSnapshot } from "valtio";
import { Canvas } from "@react-three/fiber";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import * as THREE from "three";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import ColorPicker from "../../../common/components/ColorPicker/ColorPicker";
import Arm from "./Arm";
import MaterialsPicker from "common/components/MaterialsPicker/MaterialsPicker";
import state from "../store";
import { Suspense, useRef } from "react";
import { MaterialPickerWrapper } from "pages/TestPage/styled";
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

    // const link = document.createElement("a");

    // link.href = dataURL;
    // link.download = "canvas.png";
    // document.body.appendChild(link);
    // link.click();
    // document.body.removeChild(link);
  };

  return (
    <>
      <Canvas
        shadows
        camera={{ position: [10, 100, 100], fov: 110 }}
        gl={{ preserveDrawingBuffer: true }}
        className="w-full max-w-full !h-auto transition-all ease-in my-20"
      >
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        {/* <Suspense fallback={null}> */}
        <Center position={[0, 30, 0]}>
          <Arm />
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
    </>
  );
};

export default CanvasModel;
