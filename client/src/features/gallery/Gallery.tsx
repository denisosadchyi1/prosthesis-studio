import { Input } from "antd";
import { GalleryCard } from "./GalleryCard";

const images = [
  {
    name: "Prothesis Hand",
    img: "/images/yubnoic_hand.jpeg",
    path: "arm",
  },
  {
    name: "Prothesis Leg",
    img: "/images/leg_prothesis_image.jpeg",
    path: "leg",
  },
  {
    name: "Prothesis Arm",
    img: "/images/arm_prothesis_image.jpeg",
    path: "arm",
  },
];

export const Gallery = () => {
  return (
    <div className="w-80 flex flex-col overflow-y-auto p-2">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div className="grid grid-cols-1 gap-3 border-l border-gray-900 sm:mx-0">
        {images.map((item) => (
          <GalleryCard path={item.path} src={item.img} title={item.name} />
        ))}
      </div>
    </div>
  );
};
