// @ts-nocheck
import { useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { useSnapshot } from "valtio";
import state from "../store";

const ProthesisArm = (props) => {
  const ref = useRef();
  const snap = useSnapshot(state);
  const { nodes } = useGLTF("/compression_prothesis_arm.glb");

  return (
    <group
      {...props}
      dispose={null}
      ref={ref}
      key={snap}
      onPointerMissed={() => (state.current = null)}
      onPointerDown={(e) => {
        e.stopPropagation();
        state.isOpenMaterialEditor = true;
        state.isOpenColorPicker = true;
      }}
    >
      {/* <group> */}
      <group rotation={[-Math.PI / 2, 0, 0]} key={snap.currentObject}>
        <mesh
          key={snap.currentObject}
          geometry={nodes.Object_2.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object2";
          }}
          material-color={snap.colors["object2"]}
          onClick={(e) => {
            state.currentObject = "object2";
          }}
        >
          <meshStandardMaterial
            // {...useTexture(data ? data.prothesisMaterials.object2 : snap.prothesisMaterials["object2"])}
            {...useTexture(snap.prothesisMaterials["object2"])}
            color={snap.colors["object2"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_3.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object3";
          }}
          onClick={(e) => (state.currentObject = "object3")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object3"])}
            color={snap.colors["object3"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_4.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object4";
          }}
          onClick={(e) => (state.currentObject = "object4")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object4"])}
            color={snap.colors["object4"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_5.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object5";
          }}
          onClick={(e) => (state.currentObject = "object5")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object5"])}
            color={snap.colors["object5"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_6.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object6";
          }}
          onClick={(e) => (state.currentObject = "object6")}
          color={snap.colors["object6"]}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object6"])}
            color={snap.colors["object6"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_7.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object7";
          }}
          onClick={(e) => (state.currentObject = "object7")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object7"])}
            color={snap.colors["object7"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_8.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object8";
          }}
          onClick={(e) => (state.currentObject = "object8")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object8"])}
            color={snap.colors["object8"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_9.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object9";
          }}
          onClick={(e) => (state.currentObject = "object9")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object9"])}
            color={snap.colors["object9"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_10.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object10";
          }}
          onClick={(e) => (state.currentObject = "object10")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object10"])}
            color={snap.colors["object10"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_11.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object11";
          }}
          onClick={(e) => (state.currentObject = "object11")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object11"])}
            color={snap.colors["object11"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_12.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object12";
          }}
          onClick={(e) => (state.currentObject = "object12")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object12"])}
            color={snap.colors["object12"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_13.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object13";
          }}
          onClick={(e) => (state.currentObject = "object13")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object13"])}
            color={snap.colors["object13"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_14.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object14";
          }}
          onClick={(e) => (state.currentObject = "object14")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object14"])}
            color={snap.colors["object14"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_15.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object15";
          }}
          onClick={(e) => (state.currentObject = "object15")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object15"])}
            color={snap.colors["object15"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_16.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object16";
          }}
          onClick={(e) => (state.currentObject = "object16")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object16"])}
            color={snap.colors["object6"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_17.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object17";
          }}
          onClick={(e) => (state.currentObject = "object17")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object17"])}
            color={snap.colors["object17"]}
          />
        </mesh>
        <mesh
          geometry={nodes.Object_18.geometry}
          onPointerDown={(e) => {
            state.currentObject = "object18";
          }}
          onClick={(e) => (state.currentObject = "object18")}
        >
          <meshStandardMaterial
            key={snap.currentObject}
            {...useTexture(snap.prothesisMaterials["object18"])}
            color={snap.colors["object18"]}
          />
        </mesh>
      </group>
    </group>
  );
};

export default ProthesisArm;
