// @ts-nocheck
import { useRef } from "react";
import { useGLTF, useTexture } from "@react-three/drei";
import { useSnapshot } from "valtio";
import state from "../store";
import { textures } from "../../../common/components/MaterialsPicker/MaterialsPicker";

const Leg = (props) => {
  const ref = useRef();
  const snap = useSnapshot(state);
  const { nodes } = useGLTF("/models/leg_prosthesis.glb");

  // const laodTextures = async () => {
  //   textures.forEach((item) => {
  //     // eslint-disable-next-line
  //     useTexture(item);
  //   });
  //   await setTimeout(() => {
  //     state.isLoading = false;
  //   }, [1000]);
  // };

  // laodTextures();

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
      onPointerOver={() => (state.isLeg = true)}
      onPointerDown={(e) => {
        e.stopPropagation();
        state.isOpenMaterialEditor = true;
        state.isOpenColorPicker = true;
      }}
    >
      <group rotation={[-Math.PI / 2, 0, 0]}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <mesh
            geometry={nodes.defaultMaterial.geometry}
            position={[12.694, 181.039, 4.67]}
            rotation={[0, -Math.PI / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object0";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object0)}
              color={snap.colors.object0}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_1.geometry}
            position={[24.407, 0, -0.414]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object1";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object1)}
              color={snap.colors.object1}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_2.geometry}
            position={[24.407, 0, -0.414]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object2";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object2)}
              color={snap.colors.object2}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_3.geometry}
            position={[11.29, 298.101, -0.674]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object3";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object3)}
              color={snap.colors.object3}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_4.geometry}
            position={[23.703, 242.425, 15.53]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object4";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object4)}
              color={snap.colors.object4}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_5.geometry}
            position={[23.703, 247.373, 15.53]}
            rotation={[-Math.PI / 2, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object5";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object5)}
              color={snap.colors.object5}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_6.geometry}
            position={[24.407, 84.251, 27.373]}
            rotation={[0.674, -0.003, 0.003]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object6";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object6)}
              color={snap.colors.object6}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_7.geometry}
            position={[24.407, 78.36, 19.419]}
            rotation={[-1.641, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object7";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object7)}
              color={snap.colors.object7}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_8.geometry}
            position={[23.703, 109.228, 33.521]}
            rotation={[-1.641, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object8";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object8)}
              color={snap.colors.object8}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_9.geometry}
            position={[24.407, 78.36, 19.419]}
            rotation={[-1.641, 0, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object9";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object9)}
              color={snap.colors.object9}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_10.geometry}
            position={[0, 346.203, 0.531]}
            rotation={[0, -Math.PI / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object10";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object10)}
              color={snap.colors.object10}
            />
          </mesh>
          <mesh
            geometry={nodes.defaultMaterial_11.geometry}
            position={[0, 346.203, 0.531]}
            rotation={[0, -Math.PI / 2, 0]}
            onClick={(e) => {
              e.stopPropagation();
              state.currentObject = "object11";
            }}
          >
            <meshStandardMaterial
              // needsUpdate={true}
              {...useTexture(snap.prothesisMaterials.object11)}
              color={snap.colors.object11}
            />
          </mesh>
        </group>
      </group>
    </group>
  );
};

export default Leg;
