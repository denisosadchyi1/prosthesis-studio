// @ts-nocheck
import { useEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { useGLTF, useTexture } from "@react-three/drei";
import { useSnapshot } from "valtio";
import state from "../store";
import { useGetModelByIdQuery } from "../../../app/api/model.api";
import prosthesisLegState from "../../prosthesisLeg/store";
import { textures } from "../../../common/components/MaterialsPicker/MaterialsPicker";

const ProthesisArm = (props) => {
  const ref = useRef();
  const snap = useSnapshot(state);
  const params = useParams();
  console.log(params.userId, "params");
  const {
    data = { prothesisMaterials: snap.prothesisMaterials, colors: snap.colors },
    // data = { prothesisMaterials: snap.prothesisMaterials, colors: snap.colors },
  } = useGetModelByIdQuery(params, {
    skip: !params.userId,
  });

  const { nodes } = useGLTF("/models/compression_prothesis_arm.glb");

  textures.forEach((item) => {
    // eslint-disable-next-line
    useTexture(item);
  });

  return (
    <group
      {...props}
      dispose={null}
      ref={ref}
      onPointerMissed={() => (state.current = null)}
      onPointerOver={() => (prosthesisLegState.isLeg = false)}
      onPointerDown={(e) => {
        e.stopPropagation();
        state.isOpenMaterialEditor = true;
        state.isOpenColorPicker = true;
      }}
    >
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <mesh
          geometry={nodes.Object_2.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object2";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object2"])}
            color={data.colors["object2"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_3.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object3";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object3"])}
            color={data.colors["object3"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_4.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object4";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object4"])}
            color={data.colors["object4"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_5.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object5";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object5"])}
            color={data.colors["object5"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_6.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object6";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object6"])}
            color={data.colors["object6"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_7.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object7";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object7"])}
            color={data.colors["object7"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_8.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object8";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object8"])}
            color={data.colors["object8"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_9.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object9";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object9"])}
            color={data.colors["object9"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_10.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object10";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object10"])}
            color={data.colors["object10"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_11.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object11";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object11"])}
            color={data.colors["object11"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_12.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object12";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object12"])}
            color={data.colors["object12"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_13.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object13";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object13"])}
            color={data.colors["object13"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_14.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object14";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object14"])}
            color={data.colors["object14"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_15.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object15";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object15"])}
            color={data.colors["object15"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_16.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object16";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object16"])}
            color={data.colors["object6"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_17.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object17";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object17"])}
            color={data.colors["object17"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_18.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object18";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(data.prothesisMaterials["object18"])}
            color={data.colors["object18"]}
          />
        </mesh>
      </group>
    </group>
  );
};

export default ProthesisArm;
