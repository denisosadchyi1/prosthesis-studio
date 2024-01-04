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
import { useCreateModelMutation } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import { CreateModelBtn } from "common/components/CreateModelBtn";
import { MaterialPickerWrapper } from "common/components/MaterialsPicker/styled";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  const [save] = useCreateModelMutation();
  const { userId } = useAuth();
  const params = useParams();

  console.log(params, "para,s");

  const downloadCanvasToImage = async (name: string) => {
    const canvas = document.querySelector("canvas");
    const dataURL = canvas.toDataURL("image/jpeg", 0.75);
    console.log(dataURL, "dataURL");
    try {
      await save({
        modelId: snap.id,
        icon: dataURL,
        userId,
        name,
        model: {
          prothesisMaterials: snap.prothesisMaterials,
          colors: snap.colors,
        },
      });

      toast.success(`Model was created! Name of model ${name}`);
    } catch (err) {
      toast.error(err.data.message);
    }
  };

  const isMyModelsPage = !params.customModelId;

  return (
    <div className="w-[1453.16px] h-[860px] bg-gray-900">
      <Canvas
        shadows
        camera={{ position: [10, 100, 100], fov: 117 }}
        gl={{ preserveDrawingBuffer: true }}
        color="#111827"
        className="w-full max-w-full h-full transition-all ease-in my-20 bg-gray-900"
      >
        <ambientLight intensity={0.5} />
        <Environment preset="city" />
        <Center position={[0, 50, 0]}>
          <Arm />
          <OrbitControls
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            enableZoom={false}
            enablePan={false}
          />
        </Center>
      </Canvas>
      {snap.isOpenMaterialEditor && isMyModelsPage && (
        <MaterialPickerWrapper>
          <MaterialsPicker state={state} snap={snap} />
        </MaterialPickerWrapper>
      )}
      {snap.isOpenColorPicker && isMyModelsPage && (
        <ColorPicker state={state} snap={snap} />
      )}
      {isMyModelsPage && (
        <CreateModelBtn handleCreate={downloadCanvasToImage} />
      )}
    </div>
  );
};

export default CanvasModel;
