import React from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Decal, useGLTF, useTexture } from "@react-three/drei";
import { SketchPicker } from "react-color";
import { useSnapshot } from "valtio";

import state from "../../../features/prothesisArm/store";
import { materials } from "common/constants/materials";

const MaterialsPicker = (listOfMaterial: string[]) => {
  const snap = useSnapshot(state);

  const leatherTextureProps = {
    // map: "/textures/leather/Leather_008_Base_Color.jpg",
    // normalMap: "../",
    normalMap: "/textures/leather/Leather_008_Normal.jpg",
    roughnessMap: "/textures/leather/Leather_008_Roughness.jpg",
    aoMap: "/textures/leather/Leather_008_Ambient_Occlusion.jpg",
  };

  const fabricTextureProps = {
    // map: "/textures/fabric/Fabric_Knitted_006_basecolor.jpg",
    normalMap: "/textures/fabric/Fabric_Knitted_006_normal.jpg",
    roughnessMap: "/textures/fabric/Fabric_Knitted_006_roughness.jpg",
    aoMap: "/textures/fabric/Fabric_Knitted_006_ambientOcclusion.jpg",
  };

  const metal1TextureProps = {
    // map: "/textures/metal1/Metal032_2K-JPG_Color.jpg",
    normalMap: "/textures/metal1/Metal032_2K-JPG_NormalGL.jpg",
    roughnessMap: "/textures/metal1/Metal032_2K-JPG_Roughness.jpg",
    aoMap: "/textures/metal1/Metal032_2K-JPG_Metalness.jpg",
  };

  const metal2TextureProps = {
    // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
    normalMap: "/textures/metal2/MetalPlates006_2K-JPG_NormalGL.jpg",
    roughnessMap: "/textures/metal2/MetalPlates006_2K-JPG_Roughness.jpg",
    aoMap: "/textures/metal2/MetalPlates006_2K-JPG_Metalness.jpg",
  };

  const woodTextureProps = {
    // map: "/textures/wood/Wood048_2K-JPG_Color.jpg",
    normalMap: "/textures/wood/Wood048_2K-JPG_NormalGL.jpg",
    roughnessMap: "/textures/wood/Wood048_2K-JPG_Roughness.jpg",
    aoMap: "/textures/wood/Wood048_2K-JPG_Displacement.jpg",
  };

  const marbleTextureProps = {
    // map: "/textures/marble/Marble009_2K-JPG_Color.jpg",
    normalMap: "/textures/marble/Marble009_2K-JPG_NormalGL.jpg",
    roughnessMap: "/textures/marble/Marble009_2K-JPG_Roughness.jpg",
    aoMap: "/textures/marble/Marble009_2K-JPG_Displacement.jpg",
  };

  const plasticTextureProps = {
    // map: "/textures/plastic/Plastic017A_2K-JPG_Color.jpg",
    normalMap: "/textures/plastic/Plastic017A_2K-JPG_NormalGL.jpg",
    roughnessMap: "/textures/plastic/Plastic017A_2K-JPG_Roughness.jpg",
    aoMap: "/textures/plastic/Plastic017A_2K-JPG_Displacement.jpg",
  };

  const getMaterial = (material: string) => {
    switch (material) {
      case "leather":
        return leatherTextureProps;
      case "fabric":
        return fabricTextureProps;
      case "metal1":
        return metal1TextureProps;
      case "metal2":
        return metal2TextureProps;
      case "wood":
        return woodTextureProps;
      case "marble":
        return marbleTextureProps;
      case "plastic":
        return plasticTextureProps;
      default:
        return leatherTextureProps;
    }
  };

  const setProthesisMaterial = () => {};

  const handleSetMaterial = (name: any) => {
    console.log(name, "_____________name");
    state.prothesisMaterials[snap.currentObject] = snap.materials[name];
  };

  const handleSetTestMaterial = (material) => {
    // state.testMaterial = material;
    // state.materials[snap.currentObject] = material;
    state.prothesisMaterials[snap.currentObject] = getMaterial(material);
    // state.materials[snap.currentObject] = getMaterial(material);
  };

  const handleClose = () => {
    state.isOpenMaterialEditor = false;
  };

  // console.log(listOfMaterial, "listOfMaterial");

  const currentListOfMaterials =
    listOfMaterial.length > 0 ? listOfMaterial : materials;

  return (
    <div className="absolute left-full ml-3 w-72 bg-slate-600">
      <div className="relative">
        <div className="flex items-end">
          <button
            className="bg-orange-400 ml-auto flex items-center px-2 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-orange-300"
            onClick={handleClose}
          >
            <span className="mr-1">Close</span>
            <XMarkIcon className="h-5 w-5 text-red-900 font-bold" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-6 p-2">
          {currentListOfMaterials.map((item) => (
            <div className="my-2 w-full">
              <button
                className="bg-slate-300 hover:bg-slate-500 text-white font-bold py-2 px-4 rounded text-sm w-full"
                onClick={() => handleSetTestMaterial(item.name)}
              >
                <span className="w-full text-xs font-bold text-slate-950">
                  {item.name}
                </span>
                <img src={item.img} alt={item.name} />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaterialsPicker;
