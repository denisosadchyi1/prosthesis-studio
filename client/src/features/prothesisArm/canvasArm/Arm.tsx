// @ts-nocheck
import { useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { useSnapshot } from "valtio";
import state from "../store";
import prosthesisLegState from "../../prosthesisLeg/store";
import { textures } from "../../../common/components/MaterialsPicker/MaterialsPicker";

const ProthesisArm = (props) => {
  const ref = useRef();
  const snap = useSnapshot(state);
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
          material-color={snap.colors["object2"]}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object2";
          }}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(snap.prothesisMaterials["object2"])}
            color={snap.colors["object2"]}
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
            {...useTexture(snap.prothesisMaterials["object3"])}
            color={snap.colors["object3"]}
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
            {...useTexture(snap.prothesisMaterials["object4"])}
            color={snap.colors["object4"]}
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
            {...useTexture(snap.prothesisMaterials["object5"])}
            color={snap.colors["object5"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_6.geometry}
          onClick={(e) => {
            e.stopPropagation();
            state.currentObject = "object6";
          }}
          color={snap.colors["object6"]}
        >
          <meshStandardMaterial
            needsUpdate={true}
            {...useTexture(snap.prothesisMaterials["object6"])}
            color={snap.colors["object6"]}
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
            {...useTexture(snap.prothesisMaterials["object7"])}
            color={snap.colors["object7"]}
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
            {...useTexture(snap.prothesisMaterials["object8"])}
            color={snap.colors["object8"]}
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
            {...useTexture(snap.prothesisMaterials["object9"])}
            color={snap.colors["object9"]}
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
            {...useTexture(snap.prothesisMaterials["object10"])}
            color={snap.colors["object10"]}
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
            {...useTexture(snap.prothesisMaterials["object11"])}
            color={snap.colors["object11"]}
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
            {...useTexture(snap.prothesisMaterials["object12"])}
            color={snap.colors["object12"]}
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
            {...useTexture(snap.prothesisMaterials["object13"])}
            color={snap.colors["object13"]}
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
            {...useTexture(snap.prothesisMaterials["object14"])}
            color={snap.colors["object14"]}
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
            {...useTexture(snap.prothesisMaterials["object15"])}
            color={snap.colors["object15"]}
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
            {...useTexture(snap.prothesisMaterials["object16"])}
            color={snap.colors["object6"]}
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
            {...useTexture(snap.prothesisMaterials["object17"])}
            color={snap.colors["object17"]}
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
            {...useTexture(snap.prothesisMaterials["object18"])}
            color={snap.colors["object18"]}
          />
        </mesh>
      </group>
    </group>
  );
};

export default ProthesisArm;
