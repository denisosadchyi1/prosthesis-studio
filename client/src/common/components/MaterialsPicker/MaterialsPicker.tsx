import React from "react";
import { XMarkIcon } from "@heroicons/react/24/solid";
import { Decal, useGLTF, useTexture } from "@react-three/drei";
import { SketchPicker } from "react-color";
import { useSnapshot } from "valtio";

import prothesisArmState from "../../../features/prothesisArm/store";
import prothesisLegState from "../../../features/prosthesisLeg/store";
import { materials } from "common/constants/materials";

type Props = {
  listOfMaterial?: string[];
  snap: any;
  state: any;
};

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
  normalMap: "/textures/metal2/MetalPlates006_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal2/MetalPlates006_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal2/MetalPlates006_2K-JPG_Metalness.jpg",
};

const metal3TextureProps = {
  // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
  normalMap: "/textures/metal4/Metal036_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal4/Metal036_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal4/Metal036_2K-JPG_Displacement.jpg",
};

const metal4TextureProps = {
  // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
  normalMap: "/textures/metal5/Metal042A_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal5/Metal042A_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal5/Metal042A_2K-JPG_Displacement.jpg",
};

const metal5TextureProps = {
  // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
  normalMap: "/textures/metal6/Metal035_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal6/Metal035_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal6/Metal035_2K-JPG_Displacement.jpg",
};

const metal6TextureProps = {
  // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
  normalMap: "/textures/metal7/Metal027_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal7/Metal027_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal7/Metal027_2K-JPG_Displacement.jpg",
};
const metal7TextureProps = {
  // map: "/textures/metal2/MetalPlates006_2K-JPG_Color.jpg",
  normalMap: "/textures/metal8/SheetMetal001_2K-JPG_NormalGL.jpg",
  roughnessMap: "/textures/metal8/SheetMetal001_2K-JPG_Roughness.jpg",
  aoMap: "/textures/metal8/SheetMetal001_2K-JPG_Displacement.jpg",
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

export const textures = [
  leatherTextureProps,
  fabricTextureProps,
  metal1TextureProps,
  metal2TextureProps,
  metal3TextureProps,
  metal4TextureProps,
  metal5TextureProps,
  metal6TextureProps,
  metal7TextureProps,
  woodTextureProps,
  marbleTextureProps,
  plasticTextureProps,
];

const MaterialsPicker = ({ listOfMaterial, snap, state }: Props) => {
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
      case "metal3":
        return metal3TextureProps;
      case "metal4":
        return metal4TextureProps;
      case "metal5":
        return metal5TextureProps;
      case "metal6":
        return metal6TextureProps;
      case "metal7":
        return metal7TextureProps;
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

  const handleSetTestMaterial = (material) => {
    state.prothesisMaterials[snap.currentObject] = getMaterial(material);
  };

  const handleClose = () => {
    state.isOpenMaterialEditor = false;
  };

  const currentListOfMaterials =
    listOfMaterial && listOfMaterial.length > 0 ? listOfMaterial : materials;

  return (
    <div className="absolute w-[300px] bg-gray-900 py-2 sm:py-2">
      <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
        <div className="flex items-end w-full bg-gray-700">
          <button
            type="button"
            className="flex items-center rounded-md ml-auto bg-white/10 px-2.5 py-1.5 text-sm font-semibold text-white shadow-sm hover:bg-white/20"
            onClick={handleClose}
          >
            <span className="mr-1">Close</span>
            <XMarkIcon className="h-5 w-5 text-red-900 font-bold" />
          </button>
        </div>
        <div className="mx-auto grid max-w-2xl grid-cols-1 gap-2 sm:grid-cols-2 lg:mx-0 lg:max-w-none lg:grid-cols-1 lg:gap-4 overflow-y-auto max-h-[700px]">
          {/* <div className="grid grid-cols-2 gap-6 p-2"> */}
          {currentListOfMaterials.map((item) => (
            <div className="bg-gray-800 px-2 py-0 col-span-1 hover:bg-slate-700">
              <button
                // className="bg-gray-70 rounded-2xl px-8 py-10"
                // className="hover:bg-slate-700"
                onClick={() => handleSetTestMaterial(item.name)}
              >
                <span className="text-gray-300 font-semibold hover:text-gray-300">
                  {item.name}
                </span>
                <img
                  src={item.img}
                  alt={item.name}
                  className="mx-auto h-32 w-32 rounded-full md:h-32 md:w-32"
                />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MaterialsPicker;
