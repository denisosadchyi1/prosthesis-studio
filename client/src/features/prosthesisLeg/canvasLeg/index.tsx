import { Suspense } from "react";
import { useSnapshot } from "valtio";
import { Canvas } from "@react-three/fiber";
import { Environment, Center, OrbitControls } from "@react-three/drei";
import ColorPicker from "../../../common/components/ColorPicker/ColorPicker";
import Leg from "./Leg";
import MaterialsPicker from "common/components/MaterialsPicker/MaterialsPicker";
import state from "../store";
import SpinningLoader from "common/components/SpinningLoader/SpinningLoader";
import { ArrowDownTrayIcon } from "@heroicons/react/24/outline";
import { useCreateModelMutation } from "app/api/model.api";
import { useAuth } from "common/hooks/auth.hook";
import { CreateModelBtn } from "common/components/CreateModelBtn";
import { toast } from "react-toastify";
import { useParams } from "react-router-dom";
import { MaterialPickerWrapper } from "common/components/MaterialsPicker/styled";

const CanvasModel = () => {
  const snap = useSnapshot(state);
  const [save] = useCreateModelMutation();
  const { userId } = useAuth();
  const params = useParams();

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
