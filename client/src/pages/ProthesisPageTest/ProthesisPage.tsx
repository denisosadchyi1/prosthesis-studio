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
import { proxy, useSnapshot } from "valtio";

import { CanvasWrapper, PickerWrapper } from "./styled";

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
  },
});

function Prothesis() {
  const ref = useRef();
  const snap = useSnapshot(state);
  // Drei's useGLTF hook sets up draco automatically, that's how it differs from useLoader(GLTFLoader, url)
  // { nodes, materials } are extras that come from useLoader, these do not exist in threejs/GLTFLoader
  // nodes is a named collection of meshes, materials a named collection of materials
  const { nodes, materials } = useGLTF("prothesis.glb");
  console.log(materials, "material");
  // Animate model
  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    ref.current.rotation.z = -0.2 - (1 + Math.sin(t / 1.5)) / 20;
    ref.current.rotation.x = Math.cos(t / 4) / 8;
    ref.current.rotation.y = Math.sin(t / 4) / 8;
    ref.current.position.y = (1 + Math.sin(t / 1.5)) / 10;
  });

  // Cursor showing current color
  const [hovered, set] = useState(null);
  useEffect(() => {
    const cursor = `<svg width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0)"><path fill="rgba(255, 255, 255, 0.5)" d="M29.5 54C43.031 54 54 43.031 54 29.5S43.031 5 29.5 5 5 15.969 5 29.5 15.969 54 29.5 54z" stroke="#000"/><g filter="url(#filter0_d)"><path d="M29.5 47C39.165 47 47 39.165 47 29.5S39.165 12 29.5 12 12 19.835 12 29.5 19.835 47 29.5 47z" fill="${snap.items[hovered]}"/></g><path d="M2 2l11 2.947L4.947 13 2 2z" fill="#000"/><text fill="#000" style="white-space:pre" font-family="Inter var, sans-serif" font-size="10" letter-spacing="-.01em"><tspan x="35" y="63">${hovered}</tspan></text></g><defs><clipPath id="clip0"><path fill="#fff" d="M0 0h64v64H0z"/></clipPath><filter id="filter0_d" x="6" y="8" width="47" height="47" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feColorMatrix in="SourceAlpha" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"/><feOffset dy="2"/><feGaussianBlur stdDeviation="3"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.15 0"/><feBlend in2="BackgroundImageFix" result="effect1_dropShadow"/><feBlend in="SourceGraphic" in2="effect1_dropShadow" result="shape"/></filter></defs></svg>`;
    const auto = `<svg width="64" height="64" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill="rgba(255, 255, 255, 0.5)" d="M29.5 54C43.031 54 54 43.031 54 29.5S43.031 5 29.5 5 5 15.969 5 29.5 15.969 54 29.5 54z" stroke="#000"/><path d="M2 2l11 2.947L4.947 13 2 2z" fill="#000"/></svg>`;
    document.body.style.cursor = `url('data:image/svg+xml;base64,${btoa(
      hovered ? cursor : auto
    )}'), auto`;
  }, [hovered]); //eslint-disable-line

  // Using the GLTFJSX output here to wire in app-state and hook up events

  return (
    <group
      ref={ref}
      dispose={null}
      onPointerOver={(e) => {
        e.stopPropagation();
        set(e.object.material.name);
      }}
      onPointerOut={(e) => e.intersections.length === 0 && set(null)}
      onPointerMissed={() => (state.current = null)}
      onPointerDown={(e) => {
        e.stopPropagation();
        state.current = e.object.material.name;
      }}
    >
      <group
        position={[0.828, 10.166, 0.346]}
        rotation={[-Math.PI / 2, 0, 0]}
        scale={100}
      >
        <group position={[-0.035, 0, -0.075]}>
          <mesh
            geometry={nodes.Circle001_Plastic_03_0.geometry}
            material={materials.Plastic_03}
            material-color={snap.items.Plastic_03}
          />
          <mesh
            geometry={nodes.Circle001_Metall_0.geometry}
            material={materials.Metall}
            material-color={snap.items.Metall}
          />
          <mesh
            geometry={nodes.Circle001_Black_0.geometry}
            material={materials.Black}
            material-color={snap.items.Black}
          />
        </group>
        <group position={[-0.035, 0, -0.1]}>
          <mesh
            geometry={nodes.Circle_Plastic_03_0.geometry}
            material={materials.Plastic_03}
            material-color={snap.items.Plastic_03}
          />
          <mesh
            geometry={nodes.Circle_Metall_0.geometry}
            material={materials.Metall}
            material-color={snap.items.Metall}
          />
          <mesh
            geometry={nodes.Circle_Black_0.geometry}
            material={materials.Black}
            material-color={snap.items.Black}
          />
        </group>
        <group position={[-0.021, 0, -0.101]}>
          <mesh
            geometry={nodes.strapes_Strape_2_0.geometry}
            material={materials.Strape_2}
            material-color={snap.items.Strape_2}
          />
          <mesh
            geometry={nodes.strapes_Strape_0.geometry}
            material={materials.Strape}
            material-color={snap.items.Strape}
          />
          <mesh
            geometry={nodes.hand001_Hand_0.geometry}
            material={materials.Hand}
            material-color={snap.items.Hand}
            position={[0, -0.013, 0.148]}
          />
        </group>
        <group position={[-0.009, 0, -0.008]}>
          <group position={[0.009, 0, 0.012]}>
            <group
              position={[0.049, -0.03, 0.045]}
              rotation={[-0.273, 0.582, -3.035]}
            >
              <mesh
                geometry={nodes.forearm004_Metall_0.geometry}
                material={materials.Metall}
                material-color={snap.items.Metall}
              />
              <mesh
                geometry={nodes.forearm004_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <group
              position={[0.048, -0.027, 0.059]}
              rotation={[-0.026, 0.585, 3.093]}
            >
              <group position={[-0.002, 0, 0.028]} rotation={[0, 0.067, 0]}>
                <mesh
                  geometry={nodes.thumb_b001_silicone_0.geometry}
                  material={materials.silicone}
                  material-color={snap.items.silicone}
                />
                <mesh
                  geometry={nodes.thumb_b001_plastic_01_0.geometry}
                  material={materials.plastic_01}
                  material-color={snap.items.plastic_01}
                />
              </group>
              <mesh
                geometry={nodes.thumb_a001_plastic_01_0.geometry}
                material={materials.plastic_01}
                material-color={snap.items.plastic_01}
              />
              <mesh
                geometry={nodes.thumb_a001_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <group position={[-0.01, 0.03, 0.095]} rotation={[0, -0.003, 0]}>
              <group position={[-0.003, 0, 0.027]} rotation={[0, 0.03, 0]}>
                <mesh
                  geometry={nodes.pinky_b001_silicone_0.geometry}
                  material={materials.silicone}
                  material-color={snap.items.silicone}
                />
                <mesh
                  geometry={nodes.pinky_b001_plastic_01_0.geometry}
                  material={materials.plastic_01}
                  material-color={snap.items.plastic_01}
                />
              </group>
              <mesh
                geometry={nodes.pinky_a001_plastic_01_0.geometry}
                material={materials.plastic_01}
                material-color={snap.items.plastic_01}
              />
              <mesh
                geometry={nodes.pinky_a001_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <group position={[-0.014, 0.011, 0.098]} rotation={[0, 0.163, 0]}>
              <group
                position={[-0.003, 0, 0.034]}
                rotation={[0, 0.06, 0]}
                scale={0.945}
              >
                <mesh
                  geometry={nodes.ring_b001_silicone_0.geometry}
                  material={materials.silicone}
                  material-color={snap.items.silicone}
                />
                <mesh
                  geometry={nodes.ring_b001_plastic_01_0.geometry}
                  material={materials.plastic_01}
                  material-color={snap.items.plastic_01}
                />
              </group>
              <mesh
                geometry={nodes.ring_a001_plastic_01_0.geometry}
                material={materials.plastic_01}
                material-color={snap.items.plastic_01}
              />
              <mesh
                geometry={nodes.ring_a001_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <group position={[-0.015, -0.008, 0.099]} rotation={[0, 0.146, 0]}>
              <group position={[-0.003, 0, 0.035]} rotation={[0, 0.093, 0]}>
                <mesh
                  geometry={nodes.middle_b001_silicone_0.geometry}
                  material={materials.silicone}
                  material-color={snap.items.silicone}
                />
                <mesh
                  geometry={nodes.middle_b001_plastic_01_0.geometry}
                  material={materials.plastic_01}
                  material-color={snap.items.plastic_01}
                />
              </group>
              <mesh
                geometry={nodes.middle_a001_plastic_01_0.geometry}
                material={materials.plastic_01}
                material-color={snap.items.plastic_01}
              />
              <mesh
                geometry={nodes.middle_a001_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <group position={[-0.014, -0.028, 0.098]} rotation={[0, 0.19, 0]}>
              <group position={[-0.002, 0, 0.03]} scale={0.945}>
                <mesh
                  geometry={nodes.index_b001_silicone_0.geometry}
                  material={materials.silicone}
                  material-color={snap.items.silicone}
                />
                <mesh
                  geometry={nodes.index_b001_plastic_01_0.geometry}
                  material={materials.plastic_01}
                  material-color={snap.items.plastic_01}
                />
              </group>
              <mesh
                geometry={nodes.index_a001_plastic_01_0.geometry}
                material={materials.plastic_01}
                material-color={snap.items.plastic_01}
              />
              <mesh
                geometry={nodes.index_a001_Black_0.geometry}
                material={materials.Black}
                material-color={snap.items.Black}
              />
            </group>
            <mesh
              geometry={nodes.palm001_plastic_01_0.geometry}
              material={materials.plastic_01}
              material-color={snap.items.plastic_01}
            />
            <mesh
              geometry={nodes.palm001_Metall_0.geometry}
              material={materials.Metall}
              material-color={snap.items.Metall}
            />
            <mesh
              geometry={nodes.palm001_Black_0.geometry}
              material={materials.Black}
              material-color={snap.items.Black}
            />
            <mesh
              geometry={nodes.palm001_Plastic_03_0.geometry}
              material={materials.Plastic_03}
              material-color={snap.items.Plastic_03}
            />
            <mesh
              geometry={nodes.socket001_Plastic_socket_0.geometry}
              material={materials.Plastic_socket}
              material-color={snap.items.Plastic_socket}
              position={[-0.021, -0.013, 0.043]}
            />
          </group>
          <mesh
            geometry={nodes.wrist001_Plastic_03_0.geometry}
            material={materials.Plastic_03}
            material-color={snap.items.Plastic_03}
          />
          <mesh
            geometry={nodes.wrist001_Metall_0.geometry}
            material={materials.Metall}
            material-color={snap.items.Metall}
          />
          <mesh
            geometry={nodes.wrist001_Black_0.geometry}
            material={materials.Black}
            material-color={snap.items.Black}
          />
        </group>
        <mesh
          geometry={nodes.Foraarm001_Plastic_03_0.geometry}
          material={materials.Plastic_03}
          material-color={snap.items.Plastic_03}
        />
        <mesh
          geometry={nodes.wires001_Black_0.geometry}
          material={materials.Black}
          material-color={snap.items.Black}
          position={[0.004, -0.03, 0.082]}
        />
      </group>
    </group>
  );
}

function Picker() {
  const snap = useSnapshot(state);
  console.log(snap.current, "test");
  return (
    <div style={{ display: snap.current ? "block" : "none" }}>
      <HexColorPicker
        className="picker"
        color={snap.items[snap.current]}
        onChange={(color) => (state.items[snap.current] = color)}
      />
      <h1>{snap.current}</h1>
    </div>
  );
}

export default function ProthesisPage() {
  useGLTF.preload("/models/leg_prosthesis.glb");
  // useGLTF.preload("shoe-draco.glb");
  return (
    <>
      <CanvasWrapper>
        <Canvas
          concurrent="true"
          // pixelratio={[0, 0.5]}
          // camera={{ position: [0, 0, 0] }}
          pixelratio={[1, 1.5]}
          camera={{ fov: 15, position: [100, 100, 300] }}
          // camera={{ position: [0, 3, 0], fov: 10 }}
          style={{ height: "1500px", width: "1300px" }}
          id="canvas"
        >
          <ambientLight intensity={0.3} />
          <spotLight
            intensity={0.3}
            angle={0.1}
            penumbra={1}
            position={[5, 25, 20]}
          />
          <Suspense fallback={`Loading....`}>
            <Prothesis />
            <Environment files="/models/royal_esplanade_1k.hdr" />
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
          />
        </Canvas>
      </CanvasWrapper>
      <PickerWrapper>
        <Picker />
      </PickerWrapper>
    </>
  );
}
