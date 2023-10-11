// @ts-nocheck
import React, { useEffect, useState, Suspense, useRef } from "react";
import { Canvas, useFrame } from "react-three-fiber";
import {
  ContactShadows,
  Environment,
  useGLTF,
  OrbitControls,
} from "@react-three/drei";
import { HexColorPicker } from "react-colorful";
import { proxy, useProxy } from "valtio";

import { CanvasWrapper, PickerWrapper } from "./styled";

// const state = proxy({
//   current: null,
//   items: {
//     laces: "#ffffff",
//     mesh: "#ffffff",
//     caps: "#ffffff",
//     inner: "#ffffff",
//     sole: "#ffffff",
//     stripes: "#ffffff",
//     band: "#ffffff",
//     patch: "#ffffff",
//   },
// });

// const state = proxy({
//   current: null,
//   items: {
//     Material: "#ffffff",
//   },
// });

const state = proxy({
  current: null,
  items: {
    Black: "#ffffff",
    Hand: "#ffffff",
    Metall: "#ffffff",
    Plastic_03: "#ffffff",
    Plastic_socket: "#ffffff",
    Strape: "#ffffff",
    Strape_2: "#ffffff",
    plastic_01: "#ffffff",
    silicone: "#ffffff",
    Material: "#ffffff",
  },
});

const materialState = proxy({
  current: null,
  items: {
    Black: "#ffffff",
    Hand: "#ffffff",
    Metall: "#ffffff",
    Plastic_03: "#ffffff",
    Plastic_socket: "#ffffff",
    Strape: "#ffffff",
    Strape_2: "#ffffff",
    plastic_01: "#ffffff",
    silicone: "#ffffff",
    Material: "#ffffff",
  },
});

function Shoe() {
  const ref = useRef();
  const snap = useProxy(state);
  const snapMaterial = useProxy(state);
  // Drei's useGLTF hook sets up draco automatically, that's how it differs from useLoader(GLTFLoader, url)
  // { nodes, materials } are extras that come from useLoader, these do not exist in threejs/GLTFLoader
  // nodes is a named collection of meshes, materials a named collection of materials
  // const { nodes: shoeNodes, materials: shoeMaterials } =
  //   useGLTF("prothesis.glb");
  // const { nodes: shoeNodes, materials: shoeMaterials } =
  //   useGLTF("shoe-draco.glb");
  // const { nodes: shoeNodes, materials: shoeMaterials } =
  //   useGLTF("shoe-draco.glb");
  // const { nodes, materials } = useGLTF("leg_prosthesis.glb");
  // const { nodes, materials } = useGLTF("leg_prosthesis.glb");
  // console.log(nodes, materials, "material");
  // console.log(nodes);
  // Animate model
  // useFrame((state) => {
  //   const t = state.clock.getElapsedTime();
  //   ref.current.rotation.z = -0.2 - (1 + Math.sin(t / 1.5)) / 20;
  //   ref.current.rotation.x = Math.cos(t / 4) / 8;
  //   ref.current.rotation.y = Math.sin(t / 4) / 8;
  //   ref.current.position.y = (1 + Math.sin(t / 1.5)) / 10;
  // });

  // Cursor showing current color
  const [hovered, set] = useState(null);
  // useEffect(() => {
  //   const cursor = `<svg width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0)"><path fill="rgba(255, 255, 255, 0.5)" d="M29.5 54C43.031 54 54 43.031 54 29.5S43.031 5 29.5 5 5 15.969 5 29.5 15.969 54 29.5 54z" stroke="#000"/><g filter="url(#filter0_d)"><path d="M29.5 47C39.165 47 47 39.165 47 29.5S39.165 12 29.5 12 12 19.835 12 29.5 19.835 47 29.5 47z" fill="${snap.items[hovered]}"/></g><path d="M2 2l11 2.947L4.947 13 2 2z" fill="#000"/><text fill="#000" style="white-space:pre" font-family="Inter var, sans-serif" font-size="10" letter-spacing="-.01em"><tspan x="35" y="63">${hovered}</tspan></text></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath><filter id="filter0_d" x="6" y="8" width="47" height="47" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="2"/><feGaussianBlur stdDeviation="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/><feBlend in2="BackgroundImageFix" result="effect1_dropShadow"/><feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/></filter></defs></svg>`;
  //   const auto = `<svg width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="rgba(255, 255, 255, 0.5)" d="M29.5 54C43.031 54 54 43.031 54 29.5S43.031 5 29.5 5 5 15.969 5 29.5 15.969 54 29.5 54z" stroke="#000"/><path d="M2 2l11 2.947L4.947 13 2 2z" fill="#000"/></svg>`;
  //   document.body.style.cursor = `url('data:image/svg+xml;base64,${btoa(
  //     hovered ? cursor : auto
  //   )}'), auto`;
  // }, [hovered]); //eslint-disable-line

  // Using the GLTFJSX output here to wire in app-state and hook up events

  // console.log(nodes, "nodes");

  return (
    <group>test</group>
    // <group
    //   ref={ref}
    //   dispose={null}
    //   onPointerOver={(e) => {
    //     e.stopPropagation();
    //     console.log(e);
    //     set(e.object.material.name);
    //   }}
    //   onPointerOut={(e) => e.intersections.length === 0 && set(null)}
    //   onPointerMissed={() => (state.current = null)}
    //   onPointerDown={(e) => {
    //     e.stopPropagation();
    //     console.log(e);
    //     state.current = e.object.material.name;
    //   }}
    // >
    //   <group
    //     tation={[-Math.PI / 2, 0, 0]}
    //     rotation={[-Math.PI / 2, 0, 0]}
    //     // scale={5}
    //     position={[0.828, -230.166, 0.346]}
    //   >
    //     <group rotation={[Math.PI / 2, 0, 0]}>
    //       <mesh
    //         geometry={nodes.defaultMaterial.geometry}
    //         material={materials.Metall}
    //         position={[12.694, 181.039, 4.67]}
    //         rotation={[0, -Math.PI / 2, 0]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_1.geometry}
    //         material={materials.Black}
    //         position={[24.407, 0, -0.414]}
    //         rotation={[-Math.PI / 2, 0, 0]}
    //         material-color={snap.items.Black}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_2.geometry}
    //         material={materials.Metall}
    //         position={[24.407, 0, -0.414]}
    //         rotation={[-Math.PI / 2, 0, 0]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_3.geometry}
    //         material={materials.Plastic_socket}
    //         position={[11.29, 298.101, -0.674]}
    //         rotation={[-Math.PI / 2, 0, 0]}
    //         material-color={snap.items.Plastic_socket}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_4.geometry}
    //         material={materials.plastic_01}
    //         position={[23.703, 242.425, 15.53]}
    //         rotation={[-Math.PI / 2, 0, 0]}
    //         material-color={snap.items.plastic_01}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_5.geometry}
    //         material={materials.silicone}
    //         position={[23.703, 247.373, 15.53]}
    //         rotation={[-Math.PI / 2, 0, 0]}
    //         material-color={snap.items.silicone}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_6.geometry}
    //         material={materials.Metall}
    //         position={[24.407, 84.251, 27.373]}
    //         rotation={[0.674, -0.003, 0.003]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_7.geometry}
    //         material={materials.Metall}
    //         position={[24.407, 78.36, 19.419]}
    //         rotation={[-1.641, 0, 0]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_8.geometry}
    //         material={materials.Metall}
    //         position={[23.703, 109.228, 33.521]}
    //         rotation={[-1.641, 0, 0]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_9.geometry}
    //         material={materials.Metall}
    //         position={[24.407, 78.36, 19.419]}
    //         rotation={[-1.641, 0, 0]}
    //         material-color={snap.items.Metall}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_10.geometry}
    //         material={materials.Material}
    //         // material={shoeMaterials.Plastic_03}
    //         position={[0, 346.203, 0.531]}
    //         rotation={[0, -Math.PI / 2, 0]}
    //         material-color={snap.items.Material}
    //         // material-color={snap.items.Plastic_03}
    //       />
    //       <mesh
    //         geometry={nodes.defaultMaterial_11.geometry}
    //         material={materials.Material}
    //         position={[0, 346.203, 0.531]}
    //         rotation={[0, -Math.PI / 2, 0]}
    //         material-color={snap.items.Material}
    //       />
    //     </group>
    //   </group>
    // </group>
  );
}

function Picker() {
  const snap = useProxy(state);
  console.log(snap.current, "test");
  return (
    <div style={{ display: snap.current ? "block" : "none" }}>
      <HexColorPicker
        className="picker"
        color={snap.items[snap.current]}
        onChange={(color) => (state.items[snap.current] = color)}
      />
      {/* <div className="mt-7">
        <HexColorPicker
          className="picker"
          color={snap.items[snap.current]}
          onChange={(color) => (materialState.items[snapMaterial.current] = color)}
        />
      </div> */}
      <h1>{snap.current}</h1>
    </div>
  );
}

export default function TestPage() {
  useGLTF.preload("leg_prosthesis.glb");
  // useGLTF.preload("shoe-draco.glb");
  return (
    <div className="absolute z-10">
      <CanvasWrapper>
        <Canvas
          concurrent="true"
          // pixelratio={[0, 0.5]}
          // camera={{ position: [0, 0, 0] }}
          pixelratio={[1, 1.5]}
          camera={{ fov: 125, position: [100, 10, 250] }}
          // camera={{ position: [0, 3, 0], fov: 10 }}
          style={{ height: "1500px", width: "1300px" }}
          id="canvas"
        >
          <Shoe />
          {/* <ambientLight intensity={0.3} />
          <spotLight
            intensity={0.3}
            angle={0.1}
            penumbra={1}
            position={[5, 25, 20]}
          />
          <Suspense fallback={`Loading....`}>
            <Shoe />
            <Environment files="royal_esplanade_1k.hdr" />
            <ContactShadows
              rotation-x={Math.PI / 2}
              position={[0, -0.8, 0]}
              opacity={0.25}
              width={10}
              height={10}
              blur={2}
              far={1}
            />
          </Suspense>
          <OrbitControls
            minPolarAngle={Math.PI / 2}
            maxPolarAngle={Math.PI / 2}
            enableZoom={false}
            enablePan={false}
          /> */}
        </Canvas>
      </CanvasWrapper>
      {/* <PickerWrapper>
        <Picker />
      </PickerWrapper> */}
    </div>
  );
}
