import { Input } from "antd";
import { GalleryCard } from "./GalleryCard";

const images = [
  {
    name: "Prothesis Hand",
    img: "/yubonic_hand.jpg",
    path: "arm",
  },
  {
    name: "Prothesis Leg",
    img: "/leg_prothesis_image.jpeg",
    path: "leg",
  },
  {
    name: "Prothesis Arm",
    img: "/arm_prothesis_image.jpeg",
    path: "arm",
  },
];

export const Gallery = () => {
  return (
    <div className="w-80 flex flex-col max-h-full overflow-y-auto p-2">
      <div className="py-2">
        <Input className="w-full" />
      </div>
      <div>
        {images.map((item) => (
          <GalleryCard path={item.path} src={item.img} title={item.name} />
        ))}
      </div>
    </div>
  );
};
