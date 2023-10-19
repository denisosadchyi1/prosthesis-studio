// import Input from "common/components/Input";
import { Input } from "antd";
import React from "react";
import { GalleryCard } from "./GalleryCard";
// import img from "../../../public/arm_prothesis_image.jpeg";

const images = [
  {
    name: "Prothesis Leg",
    img: "../../../leg_prothesis_image.jpeg",
    path: "leg",
  },
  {
    name: "Prothesis Arm",
    img: "../../../arm_prothesis_image.jpeg",
    path: "arm",
  },
  //   { name: "Prothesis Leg", img: "../../../leg_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  //   { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
];

export const Gallery = () => {
  return (
    <div className="w-80 flex flex-col max-h-full overflow-y-auto p-2">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div>
        {images.map(
          (item) => (
            <GalleryCard path={item.path} src={item.img} title={item.name} />
          )
          // return (
          //   <div className="flex flex-col items-center border-[3px] my-2 rounded-[3px]">
          //     <img src={item.img} alt={item.name} />
          //     <span className="font-semibold text-lg text-white">
          //       {item.name}
          //     </span>
          //   </div>
          // );
        )}
      </div>
    </div>
  );
};
