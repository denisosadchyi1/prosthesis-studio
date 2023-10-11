// import Input from "common/components/Input";
import { Input } from "antd";
import React from "react";
// import img from "../../../public/arm_prothesis_image.jpeg";

const images = [
  { name: "Prothesis Leg", img: "../../../leg_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Leg", img: "../../../leg_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
  { name: "Prothesis Arm", img: "../../../arm_prothesis_image.jpeg" },
];

export const Gallery = () => {
  return (
    <div className="w-80 flex flex-col max-h-full overflow-y-auto p-2 fixed">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div>
        {images.map((item) => {
          return (
            <div className="flex flex-col items-center border-[3px] border-sky-500 my-2 rounded-[3px]">
              <img src={item.img} alt={item.name} />
              <span className="font-semibold text-lg">{item.name}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
